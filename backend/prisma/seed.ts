import { PrismaClient, Role, UserStatus, KycStatus, CategoryType, PricingType, ListingStatus, BookingStatus, PaymentStatus, PaymentMethod } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding KroRent database...');

  // Hash passwords
  const passwordHash = await bcrypt.hash('Password@123', 10);
  const adminPasswordHash = await bcrypt.hash('Admin@123', 10);

  // 1. Create Admin
  const admin = await prisma.user.upsert({
    where: { phone: '+919999900001' },
    update: {},
    create: {
      email: 'admin@krorent.com',
      phone: '+919999900001',
      password: adminPasswordHash,
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
      isVerified: true,
      profile: {
        create: {
          firstName: 'KroRent',
          lastName: 'SuperAdmin',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
          bio: 'KroRent Platform System Administrator',
        },
      },
    },
  });

  // 2. Create Providers
  // Provider: Rahul Kumar (Ranchi, Jharkhand - matches Screen 17, 21, 22, 23)
  const provider1User = await prisma.user.upsert({
    where: { phone: '+919876543210' },
    update: {},
    create: {
      email: 'rahul.provider@krorent.com',
      phone: '+919876543210',
      password: passwordHash,
      role: Role.PROVIDER,
      status: UserStatus.ACTIVE,
      isVerified: true,
      profile: {
        create: {
          firstName: 'Rahul',
          lastName: 'Kumar',
          city: 'Ranchi',
          state: 'Jharkhand',
          pincode: '834001',
          bio: 'Verified KroRent partner in Ranchi with fleet of commercial tempos, bikes, and utility vehicles.',
        },
      },
      providerProfile: {
        create: {
          businessName: 'Rahul Travels & Logistics',
          businessDescription: 'Verified commercial Tempo Travellers, bikes, trucks, and moving equipment in Ranchi.',
          yearsExperience: 7,
          isAvailable: true,
          kycStatus: KycStatus.APPROVED,
          ratingAverage: 4.8,
          ratingCount: 120,
          totalEarnings: 28450.0,
        },
      },
    },
    include: { providerProfile: true },
  });

  // Provider: Amit Kumar (Matches Screen 12 View Details: Amit Kumar, 4.9 rating, 200+ trips)
  const provider2User = await prisma.user.upsert({
    where: { phone: '+919876543220' },
    update: {},
    create: {
      email: 'amit.kumar@krorent.com',
      phone: '+919876543220',
      password: passwordHash,
      role: Role.PROVIDER,
      status: UserStatus.ACTIVE,
      isVerified: true,
      profile: {
        create: {
          firstName: 'Amit',
          lastName: 'Kumar',
          city: 'Ranchi',
          state: 'Jharkhand',
          pincode: '834001',
          bio: 'Top-rated travel & vehicle rental host in Ranchi. 200+ successful trips with 4.9 star rating.',
        },
      },
      providerProfile: {
        create: {
          businessName: 'Amit Express Rentals',
          businessDescription: 'Verified tempos, AC buses, luxury mini-vans and licensed commercial drivers.',
          yearsExperience: 8,
          isAvailable: true,
          kycStatus: KycStatus.APPROVED,
          ratingAverage: 4.9,
          ratingCount: 210,
          totalEarnings: 94000.0,
        },
      },
    },
    include: { providerProfile: true },
  });

  // Provider 3: Rajesh Sharma (Delhi)
  const provider3User = await prisma.user.upsert({
    where: { phone: '+919876543212' },
    update: {},
    create: {
      email: 'rajesh.motors@krorent.com',
      phone: '+919876543212',
      password: passwordHash,
      role: Role.PROVIDER,
      status: UserStatus.ACTIVE,
      isVerified: true,
      profile: {
        create: {
          firstName: 'Rajesh',
          lastName: 'Sharma',
          city: 'Delhi',
          state: 'Delhi',
          pincode: '110001',
          bio: 'Fleet owner with 8+ years experience in self-drive cars and luxury vehicles.',
        },
      },
      providerProfile: {
        create: {
          businessName: 'Sharma Elite Fleet & Rentals',
          businessDescription: 'Premium vehicles and clean bikes for short and long-term rentals with full insurance.',
          yearsExperience: 8,
          isAvailable: true,
          kycStatus: KycStatus.APPROVED,
          ratingAverage: 4.8,
          ratingCount: 35,
          totalEarnings: 145000.0,
        },
      },
    },
    include: { providerProfile: true },
  });

  // 3. Create Customers (including Rahul Kumar and Sanjay Verma from the storyboard)
  const customer = await prisma.user.upsert({
    where: { phone: '+919999900002' },
    update: {},
    create: {
      email: 'customer@krorent.com',
      phone: '+919999900002',
      password: passwordHash,
      role: Role.CUSTOMER,
      status: UserStatus.ACTIVE,
      isVerified: true,
      profile: {
        create: {
          firstName: 'Rahul',
          lastName: 'Kumar',
          city: 'Ranchi',
          state: 'Jharkhand',
          pincode: '834001',
          bio: 'KroRent customer looking for vehicles, daily pros and rentals in Ranchi.',
        },
      },
      addresses: {
        create: {
          label: 'Home',
          street: 'Main Road, Near Overbridge, Ranchi',
          city: 'Ranchi',
          state: 'Jharkhand',
          pincode: '834001',
          isDefault: true,
        },
      },
    },
  });

  const customer2 = await prisma.user.upsert({
    where: { phone: '+919999900003' },
    update: {},
    create: {
      email: 'sanjay.verma@krorent.com',
      phone: '+919999900003',
      password: passwordHash,
      role: Role.CUSTOMER,
      status: UserStatus.ACTIVE,
      isVerified: true,
      profile: {
        create: {
          firstName: 'Sanjay',
          lastName: 'Verma',
          city: 'Ranchi',
          state: 'Jharkhand',
          pincode: '834001',
          bio: 'Frequent bike and equipment renter in Ranchi.',
        },
      },
      addresses: {
        create: {
          label: 'Office',
          street: 'Circular Road, Lalpur, Ranchi',
          city: 'Ranchi',
          state: 'Jharkhand',
          pincode: '834001',
          isDefault: true,
        },
      },
    },
  });

  // 4. Create Categories
  const categoriesData = [
    {
      name: 'Vehicle Rentals',
      slug: 'vehicle-rentals',
      type: CategoryType.VEHICLE,
      description: 'Rent self-drive SUVs, sedans, luxury cars and commercial tempos with flexible packages.',
      icon: 'Car',
      bannerImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 1,
    },
    {
      name: 'Bike & Scooter Rentals',
      slug: 'bike-rentals',
      type: CategoryType.BIKE,
      description: 'Hourly and daily rentals for motorbikes, sports bikes, and commuter scooters.',
      icon: 'Bike',
      bannerImage: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 2,
    },
    {
      name: 'Home Items & Equipment',
      slug: 'equipment-rentals',
      type: CategoryType.HOME_EQUIPMENT,
      description: 'Furniture, appliances, sound systems, event equipment, generators and heavy tools.',
      icon: 'Home',
      bannerImage: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 3,
    },
    {
      name: 'Daily Workers & Skilled Pros',
      slug: 'workers-and-pros',
      type: CategoryType.DAILY_WORKER,
      description: 'Hire background-checked electricians, plumbers, painters, carpenters and helpers.',
      icon: 'Briefcase',
      bannerImage: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 4,
    },
    {
      name: 'Drivers & Caretakers',
      slug: 'drivers-and-caretakers',
      type: CategoryType.DRIVER_CARETAKER,
      description: 'Verified professional drivers for outstation/local trips, and full-time home caretakers.',
      icon: 'UserCheck',
      bannerImage: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 5,
    },
    {
      name: 'Hotels, Flats & Accommodation',
      slug: 'accommodation',
      type: CategoryType.ACCOMMODATION,
      description: 'Furnished studio flats, vacation homestays, serviced apartments and rooms.',
      icon: 'Building2',
      bannerImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 6,
    },
  ];

  const categoriesMap: { [key: string]: any } = {};
  for (const cat of categoriesData) {
    const createdCat = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categoriesMap[cat.slug] = createdCat;
  }

  // 5. Create Listings across categories
  const provider1Id = provider1User.providerProfile!.id;
  const provider2Id = provider2User.providerProfile!.id;
  const provider3Id = provider3User.providerProfile!.id;

  const listingsData = [
    // 0. Storyboard Listing 1: Tempo Traveller (Matches Screens 11, 12, 13, 14, 16, 20)
    {
      providerId: provider2Id, // Amit Kumar
      categoryId: categoriesMap['vehicle-rentals'].id,
      title: 'Tempo Traveller',
      slug: 'tempo-traveller-ranchi',
      description: 'Force Tempo Traveller 12-Seater with push-back captain seats, full air conditioning, clean diesel engine, and high roof comfort. Sanitized before every tour with licensed driver.',
      pricingType: PricingType.DAILY,
      basePrice: 1800.0,
      securityDeposit: 0.0,
      status: ListingStatus.ACTIVE,
      featured: true,
      serviceArea: 'Ranchi, Jharkhand & Outstation',
      city: 'Ranchi',
      address: 'Main Road, Overbridge, Ranchi, Jharkhand',
      attributes: {
        seats: '12 Seats',
        fuelType: 'Diesel',
        transmission: 'Manual',
        ac: 'AC',
        distance: '2 km from your location',
        brand: 'Force Motors',
        model: 'Tempo Traveller 3350',
      },
      ratingAverage: 4.8,
      ratingCount: 120,
      images: [
        { url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80', isPrimary: false },
      ],
    },
    // 0.1 Storyboard Listing 2: Truck (3 Ton) (Matches Screen 11)
    {
      providerId: provider1Id, // Rahul Kumar
      categoryId: categoriesMap['vehicle-rentals'].id,
      title: 'Truck (3 Ton)',
      slug: 'truck-3-ton-ranchi',
      description: 'Tata 407 / 3-Ton closed container truck suitable for household shifting, furniture relocation, and commercial freight throughout Ranchi and nearby districts.',
      pricingType: PricingType.DAILY,
      basePrice: 2200.0,
      securityDeposit: 0.0,
      status: ListingStatus.ACTIVE,
      featured: true,
      serviceArea: 'Ranchi & Industrial Area',
      city: 'Ranchi',
      address: 'Namkum Industrial Area, Ranchi',
      attributes: {
        capacity: '3 Ton',
        fuelType: 'Diesel',
        transmission: 'Manual',
        distance: '3 km from your location',
        brand: 'Tata Motors',
        model: '407 LPT',
      },
      ratingAverage: 4.7,
      ratingCount: 80,
      images: [
        { url: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80', isPrimary: true },
      ],
    },
    // 0.2 Storyboard Listing 3: Bike (Matches Screen 11 & Screen 21 & 22)
    {
      providerId: provider1Id, // Rahul Kumar
      categoryId: categoriesMap['bike-rentals'].id,
      title: 'Bike',
      slug: 'bike-commuter-ranchi',
      description: 'Smooth, fuel-efficient 125cc commuter motorcycle with electric start and comfortable riding stance. Free helmet included.',
      pricingType: PricingType.DAILY,
      basePrice: 500.0,
      securityDeposit: 500.0,
      status: ListingStatus.ACTIVE,
      featured: true,
      serviceArea: 'Ranchi City',
      city: 'Ranchi',
      address: 'Circular Road, Lalpur, Ranchi',
      attributes: {
        engine: '125 cc',
        fuelType: 'Petrol',
        mileage: '55 kmpl',
        distance: '4 km from your location',
        brand: 'Honda',
        model: 'Shine 125',
      },
      ratingAverage: 4.6,
      ratingCount: 65,
      images: [
        { url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80', isPrimary: true },
      ],
    },
    // 1. Vehicle Listing
    {
      providerId: provider3Id,
      categoryId: categoriesMap['vehicle-rentals'].id,
      title: 'Hyundai Creta SX (O) Turbo Petrol — Self Drive',
      slug: 'hyundai-creta-sx-o-turbo-petrol',
      description: 'Spacious 5-seater SUV equipped with panoramic sunroof, automatic transmission, ventilated seats, and GPS tracker. Cleaned and sanitized before every ride.',
      pricingType: PricingType.DAILY,
      basePrice: 2800.0,
      securityDeposit: 3000.0,
      status: ListingStatus.ACTIVE,
      featured: true,
      serviceArea: 'Delhi NCR, Gurgaon, Noida',
      city: 'Delhi',
      address: 'Connaught Place, Central Delhi',
      attributes: {
        brand: 'Hyundai',
        model: 'Creta 2023 SX(O)',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        seatingCapacity: 5,
        mileage: '16 kmpl',
        freeKmPerDay: 250,
      },
      ratingAverage: 4.9,
      ratingCount: 18,
      images: [
        { url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80', isPrimary: false },
      ],
    },
    // 2. Bike Listing
    {
      providerId: provider1Id,
      categoryId: categoriesMap['bike-rentals'].id,
      title: 'Royal Enfield Hunter 350 Dapper Ash',
      slug: 'royal-enfield-hunter-350-dapper-ash',
      description: 'Modern retro roadster motorcycle. Lightweight, punchy 350cc engine, perfect for city commuting and highway getaways. Includes 2 ISI helmets.',
      pricingType: PricingType.DAILY,
      basePrice: 950.0,
      securityDeposit: 1500.0,
      status: ListingStatus.ACTIVE,
      featured: true,
      serviceArea: 'Delhi NCR',
      city: 'Delhi',
      address: 'Karol Bagh, New Delhi',
      attributes: {
        brand: 'Royal Enfield',
        model: 'Hunter 350',
        engineCapacity: '349 cc',
        fuelType: 'Petrol',
        helmetsProvided: 2,
        unlimitedKm: false,
      },
      ratingAverage: 4.8,
      ratingCount: 22,
      images: [
        { url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80', isPrimary: false },
      ],
    },
    // 3. Home Items & Equipment Listing
    {
      providerId: provider2Id,
      categoryId: categoriesMap['equipment-rentals'].id,
      title: 'Bosch Professional Rotary Hammer Drill & Tool Kit',
      slug: 'bosch-professional-hammer-drill-kit',
      description: 'Heavy duty 800W Bosch hammer drill machine with 15 masonry bits, safety goggles, and sturdy carry case. Ideal for home renovations and installations.',
      pricingType: PricingType.DAILY,
      basePrice: 450.0,
      securityDeposit: 1000.0,
      status: ListingStatus.ACTIVE,
      featured: false,
      serviceArea: 'Bengaluru Central, Koramangala, Indiranagar',
      city: 'Bengaluru',
      address: 'Koramangala 4th Block',
      attributes: {
        brand: 'Bosch',
        power: '800 Watts',
        condition: 'Like New',
        includesAccessories: true,
        deliveryAvailable: true,
      },
      ratingAverage: 4.9,
      ratingCount: 14,
      images: [
        { url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80', isPrimary: false },
      ],
    },
    // 4. Daily Workers & Skilled Pro Listing
    {
      providerId: provider2Id,
      categoryId: categoriesMap['workers-and-pros'].id,
      title: 'Certified Master Electrician & Wiring Specialist',
      slug: 'certified-master-electrician-wiring-specialist',
      description: 'Government certified electrician for residential and commercial wiring, short circuit troubleshooting, inverter installation, and switchboard upgrades.',
      pricingType: PricingType.HOURLY,
      basePrice: 350.0,
      securityDeposit: 0.0,
      status: ListingStatus.ACTIVE,
      featured: true,
      serviceArea: 'Bengaluru Metropolitan Area',
      city: 'Bengaluru',
      address: 'HSR Layout Sector 2',
      attributes: {
        skills: ['Electrical Wiring', 'MCB Tripping Repair', 'Inverter Setup', 'Appliance Fitting'],
        experienceYears: 7,
        toolsProvided: true,
        emergencyService: true,
      },
      ratingAverage: 5.0,
      ratingCount: 31,
      images: [
        { url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80', isPrimary: true },
      ],
    },
    // 5. Driver & Caretaker Listing
    {
      providerId: provider3Id,
      categoryId: categoriesMap['drivers-and-caretakers'].id,
      title: 'Verified Chauffeur for Outstation & Local City Drives',
      slug: 'verified-chauffeur-outstation-local-drives',
      description: 'Police verified, non-smoker personal driver with 9 years experience on automatic and manual cars. Fluent in English, Hindi, and Konkani.',
      pricingType: PricingType.DAILY,
      basePrice: 1200.0,
      securityDeposit: 0.0,
      status: ListingStatus.ACTIVE,
      featured: true,
      serviceArea: 'Goa & North Karnataka',
      city: 'Goa',
      address: 'Panaji, Goa',
      attributes: {
        licenseType: 'Commercial LMV',
        languages: ['English', 'Hindi', 'Konkani'],
        outstationAllowed: true,
        nightShiftAvailable: true,
      },
      ratingAverage: 4.8,
      ratingCount: 19,
      images: [
        { url: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80', isPrimary: true },
      ],
    },
    // 6. Accommodation Listing
    {
      providerId: provider3Id,
      categoryId: categoriesMap['accommodation'].id,
      title: 'Luxury 1BHK Furnished Apartment near Candolim Beach',
      slug: 'luxury-1bhk-candolim-beach-apartment',
      description: 'Fully furnished beach-side apartment with high speed WiFi, modular kitchen, swimming pool access, balcony, 24/7 security and power backup.',
      pricingType: PricingType.DAILY,
      basePrice: 3200.0,
      securityDeposit: 2000.0,
      status: ListingStatus.ACTIVE,
      featured: true,
      serviceArea: 'Candolim, Calangute, North Goa',
      city: 'Goa',
      address: 'Candolim Beach Road, North Goa',
      attributes: {
        propertyType: '1 BHK Apartment',
        maxGuests: 4,
        amenities: ['Air Conditioning', 'High Speed Wi-Fi', 'Swimming Pool', 'Kitchenette', 'Parking'],
        petFriendly: true,
      },
      ratingAverage: 4.9,
      ratingCount: 26,
      images: [
        { url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80', isPrimary: false },
      ],
    },
  ];

  const createdListings: any[] = [];
  for (const item of listingsData) {
    const { images, ...listingData } = item;
    const existing = await prisma.listing.findUnique({ where: { slug: listingData.slug } });
    if (!existing) {
      const listing = await prisma.listing.create({
        data: {
          ...listingData,
          images: {
            create: images.map((img, idx) => ({
              url: img.url,
              isPrimary: img.isPrimary,
              sortOrder: idx,
            })),
          },
        },
      });
      createdListings.push(listing);
    } else {
      createdListings.push(existing);
    }
  }

  // 6. Create Coupons
  await prisma.coupon.upsert({
    where: { code: 'WELCOME500' },
    update: {},
    create: {
      code: 'WELCOME500',
      description: 'Flat Rs. 500 off on your first KroRent booking',
      discountType: 'FIXED',
      discountValue: 500.0,
      minBookingAmount: 1500.0,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
      usageLimit: 1000,
      isActive: true,
    },
  });

  await prisma.coupon.upsert({
    where: { code: 'KRORENT15' },
    update: {},
    create: {
      code: 'KRORENT15',
      description: '15% instant discount on services & vehicle rentals',
      discountType: 'PERCENTAGE',
      discountValue: 15.0,
      minBookingAmount: 1000.0,
      maxDiscount: 750.0,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      usageLimit: 500,
      isActive: true,
    },
  });

  // 7. Create Storyboard Specific Bookings (Matches Screens 13, 14, 16, 21, 22)
  const tempoListing = createdListings.find((l) => l.slug === 'tempo-traveller-ranchi') || createdListings[0];
  const bikeListing = createdListings.find((l) => l.slug === 'bike-commuter-ranchi') || createdListings[1];

  if (tempoListing) {
    // 1. Confirmed booking for Tempo Traveller (Screens 13, 14, 16, 21, 22)
    const tempoBooking = await prisma.booking.upsert({
      where: { bookingNumber: 'KR-2024-3900' },
      update: {},
      create: {
        bookingNumber: 'KR-2024-3900',
        customerId: customer.id, // Rahul Kumar
        listingId: tempoListing.id,
        startDate: new Date('2024-03-10T10:00:00Z'),
        endDate: new Date('2024-03-12T10:00:00Z'),
        totalDaysHours: 2,
        baseAmount: 3600.0,
        depositAmount: 0.0,
        discountAmount: 0.0,
        totalAmount: 3900.0, // Base 3600 + Driver/GPS Add-ons 300
        status: BookingStatus.ACCEPTED,
        serviceAddress: 'Ranchi, Jharkhand',
        notes: 'Add-ons: Driver (+₹500/day), GPS Navigation (+₹100/day). Pickup 10:00 AM.',
        history: {
          create: [
            { status: BookingStatus.PENDING, changedBy: customer.id, note: 'Booking Confirmed - Today, 9:00 AM' },
            { status: BookingStatus.ACCEPTED, changedBy: provider2User.id, note: 'Provider Assigned - Today, 10:00 AM' },
            { status: BookingStatus.IN_PROGRESS, changedBy: provider2User.id, note: 'Trip Ongoing - 10 Mar, 10:00 AM' },
          ],
        },
        payment: {
          create: {
            transactionId: 'TXN_KRO_3900_UPI',
            orderId: 'ORDER_KRO_3900',
            method: PaymentMethod.GATEWAY_UPI,
            status: PaymentStatus.COMPLETED,
            amount: 3900.0,
            currency: 'INR',
            paidAt: new Date('2024-03-10T09:30:00Z'),
          },
        },
      },
    });

    // 2. Pending booking for Tempo Traveller (Screen 21)
    await prisma.booking.upsert({
      where: { bookingNumber: 'KR-2024-3901' },
      update: {},
      create: {
        bookingNumber: 'KR-2024-3901',
        customerId: customer.id,
        listingId: tempoListing.id,
        startDate: new Date('2024-03-15T09:00:00Z'),
        endDate: new Date('2024-03-17T18:00:00Z'),
        totalDaysHours: 2,
        baseAmount: 3600.0,
        depositAmount: 0.0,
        discountAmount: 0.0,
        totalAmount: 3600.0,
        status: BookingStatus.PENDING,
        serviceAddress: 'Ranchi, Jharkhand',
        notes: 'Awaiting provider confirmation',
      },
    });

    // 3. Bike booking (Screen 21 & 22)
    if (bikeListing) {
      await prisma.booking.upsert({
        where: { bookingNumber: 'KR-2024-1000' },
        update: {},
        create: {
          bookingNumber: 'KR-2024-1000',
          customerId: customer2.id, // Sanjay Verma
          listingId: bikeListing.id,
          startDate: new Date('2024-03-08T08:00:00Z'),
          endDate: new Date('2024-03-09T20:00:00Z'),
          totalDaysHours: 2,
          baseAmount: 1000.0,
          depositAmount: 500.0,
          discountAmount: 0.0,
          totalAmount: 1000.0,
          status: BookingStatus.ACCEPTED,
          serviceAddress: 'Circular Road, Lalpur, Ranchi',
          notes: 'Customer Sanjay Verma, confirmed booking',
          payment: {
            create: {
              transactionId: 'TXN_KRO_1000_UPI',
              orderId: 'ORDER_KRO_1000',
              method: PaymentMethod.GATEWAY_UPI,
              status: PaymentStatus.COMPLETED,
              amount: 1000.0,
              currency: 'INR',
              paidAt: new Date('2024-03-08T08:15:00Z'),
            },
          },
        },
      });
    }

    // Create a notification for customer
    await prisma.notification.create({
      data: {
        userId: customer.id,
        title: 'Booking Confirmed!',
        message: `Your booking #${tempoBooking.bookingNumber} for ${tempoListing.title} has been confirmed.`,
        type: 'BOOKING',
        link: `/customer/track/${tempoBooking.id}`,
      },
    });
  }

  // 8. Create Support Ticket
  await prisma.supportTicket.upsert({
    where: { ticketNumber: 'TCK-2026-001' },
    update: {},
    create: {
      ticketNumber: 'TCK-2026-001',
      userId: customer.id,
      subject: 'Inquiry regarding extended insurance coverage',
      message: 'Hello, can I opt for zero-depreciation insurance on my upcoming vehicle rental?',
      status: 'OPEN',
      priority: 'MEDIUM',
    },
  });

  console.log('✅ Seeding complete!');
  console.log('Admin login: admin@krorent.com / Admin@123');
  console.log('Provider login: rajesh.motors@krorent.com / Password@123');
  console.log('Customer login: customer@krorent.com / Password@123');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

