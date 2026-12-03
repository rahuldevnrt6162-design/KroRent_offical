export const generateOtp = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const sendMockOtp = async (phone: string, otp: string): Promise<boolean> => {
  console.log(`[OTP SERVICE] Sent verification code [${otp}] to mobile number: ${phone}`);
  return true;
};

