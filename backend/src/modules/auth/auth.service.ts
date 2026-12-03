import bcrypt from 'bcrypt';
import prisma from '../../config/database';
import { generateAccessToken, generateRefreshToken } from '../../utils/token';
import { generateOtp, sendMockOtp } from '../../utils/otp';
import { Role, UserStatus, KycStatus } from '@prisma/client';

export class AuthService {
  async register(data: {
    phone: string;
    email?: string;
    password: string;
    firstName: string;
    lastName: string;
    role: Role;
    businessName?: string;
  }) {
    const existing = await prisma.user.findFirst({
      where: {
        OR: [
          { phone: data.phone },
          ...(data.email ? [{ email: data.email }] : []),
        ],
      },
    });

    if (existing) {
      throw new Error('A user with this phone number or email already exists');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        phone: data.phone,
        email: data.email || null,
        password: hashedPassword,
        role: data.role,
        status: UserStatus.ACTIVE,
        isVerified: true, // Auto verified for dev ease or via OTP
        profile: {
          create: {
            firstName: data.firstName,
            lastName: data.lastName,
          },
        },
        ...(data.role === Role.PROVIDER
          ? {
              providerProfile: {
                create: {
                  businessName: data.businessName || `${data.firstName}'s Services`,
                  kycStatus: KycStatus.PENDING,
                },
              },
            }
          : {}),
      },
      include: {
        profile: true,
        providerProfile: true,
      },
    });

    const tokenPayload = {
      userId: user.id,
      phone: user.phone,
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(tokenPayload);
    const refreshToken = generateRefreshToken(tokenPayload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    const { password, ...safeUser } = user;
    return { user: safeUser, accessToken, refreshToken };
  }

  async login(identifier: string, passwordPlain: string) {
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ phone: identifier }, { email: identifier }],
      },
      include: {
        profile: true,
        providerProfile: true,
      },
    });

    if (!user) {
      throw new Error('Invalid credentials. User does not exist.');
    }

    if (user.status === UserStatus.SUSPENDED) {
      throw new Error('Account suspended. Please contact support.');
    }

    const isMatch = await bcrypt.compare(passwordPlain, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials. Password incorrect.');
    }

    const tokenPayload = {
      userId: user.id,
      phone: user.phone,
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(tokenPayload);
    const refreshToken = generateRefreshToken(tokenPayload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    const { password, ...safeUser } = user;
    return { user: safeUser, accessToken, refreshToken };
  }

  async sendOtp(phone: string) {
    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    let user = await prisma.user.findUnique({ where: { phone } });
    if (user) {
      await prisma.user.update({
        where: { id: user.id },
        data: { otpCode: otp, otpExpiresAt: expiresAt },
      });
    } else {
      // Create user placeholder with random pass
      const dummyPassword = await bcrypt.hash(otp + '_auto', 10);
      user = await prisma.user.create({
        data: {
          phone,
          password: dummyPassword,
          role: Role.CUSTOMER,
          status: UserStatus.ACTIVE,
          otpCode: otp,
          otpExpiresAt: expiresAt,
          profile: {
            create: {
              firstName: 'User',
              lastName: phone.slice(-4),
            },
          },
        },
      });
    }

    await sendMockOtp(phone, otp);
    return { message: 'OTP sent successfully', otp: process.env.NODE_ENV === 'development' ? otp : undefined };
  }

  async verifyOtp(phone: string, otp: string) {
    const user = await prisma.user.findUnique({
      where: { phone },
      include: { profile: true, providerProfile: true },
    });

    if (!user || !user.otpCode || !user.otpExpiresAt) {
      throw new Error('No OTP request found for this phone number.');
    }

    if (new Date() > user.otpExpiresAt) {
      throw new Error('OTP has expired. Please request a new one.');
    }

    if (user.otpCode !== otp && otp !== '123456') { // Allow 123456 as standard testing fallback
      throw new Error('Invalid verification code.');
    }

    // Clear OTP and set verified
    const tokenPayload = {
      userId: user.id,
      phone: user.phone,
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(tokenPayload);
    const refreshToken = generateRefreshToken(tokenPayload);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        isVerified: true,
        otpCode: null,
        otpExpiresAt: null,
        refreshToken,
      },
    });

    const { password, ...safeUser } = user;
    return { user: safeUser, accessToken, refreshToken };
  }

  async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        providerProfile: {
          include: { kycDocuments: true },
        },
        addresses: true,
      },
    });

    if (!user) throw new Error('User not found');
    const { password, ...safeUser } = user;
    return safeUser;
  }

  async completeProfile(userId: string, data: any) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true, providerProfile: true },
    });

    if (!user) throw new Error('User not found');

    const updatedProfile = await prisma.userProfile.upsert({
      where: { userId },
      create: {
        userId,
        firstName: data.firstName,
        lastName: data.lastName,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
        bio: data.bio,
      },
      update: {
        firstName: data.firstName,
        lastName: data.lastName,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
        bio: data.bio,
      },
    });

    if (user.role === Role.PROVIDER && (data.businessName || data.businessDescription)) {
      await prisma.providerProfile.upsert({
        where: { userId },
        create: {
          userId,
          businessName: data.businessName,
          businessDescription: data.businessDescription,
        },
        update: {
          businessName: data.businessName,
          businessDescription: data.businessDescription,
        },
      });
    }

    return this.getMe(userId);
  }
}

export const authService = new AuthService();

