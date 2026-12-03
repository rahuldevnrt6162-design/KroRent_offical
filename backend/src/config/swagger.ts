export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'KroRent — Full-Stack Marketplace REST API',
    version: '1.0.0',
    description:
      'Official REST API documentation for KroRent (Rent · Hire · Work · Earn). Multi-service platform supporting Vehicles, Bikes, Home Items & Equipment, Daily-Wage Workers, Drivers & Caretakers, and Accommodation.',
    contact: {
      name: 'KroRent Engineering Support',
      email: 'support@krorent.com',
    },
  },
  servers: [
    {
      url: 'http://localhost:5000',
      description: 'Local Express Development Server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter your Bearer token received from /api/v1/auth/login or /api/v1/auth/otp/verify',
      },
    },
    schemas: {
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'Error message description' },
          errors: { type: 'object' },
        },
      },
      UserRegistration: {
        type: 'object',
        required: ['phone', 'password', 'firstName', 'lastName'],
        properties: {
          phone: { type: 'string', example: '+919876543210' },
          email: { type: 'string', example: 'user@example.com' },
          password: { type: 'string', example: 'Password@123' },
          firstName: { type: 'string', example: 'Rahul' },
          lastName: { type: 'string', example: 'Kumar' },
          role: { type: 'string', enum: ['CUSTOMER', 'PROVIDER'], example: 'CUSTOMER' },
          businessName: { type: 'string', example: 'Sharma Motors' },
        },
      },
      UserLogin: {
        type: 'object',
        required: ['identifier', 'password'],
        properties: {
          identifier: { type: 'string', example: 'customer@krorent.com' },
          password: { type: 'string', example: 'Password@123' },
        },
      },
      BookingCreate: {
        type: 'object',
        required: ['listingId', 'startDate', 'endDate'],
        properties: {
          listingId: { type: 'string', example: 'listing-uuid' },
          startDate: { type: 'string', format: 'date-time', example: '2026-12-01T10:00:00Z' },
          endDate: { type: 'string', format: 'date-time', example: '2026-12-03T10:00:00Z' },
          totalDaysHours: { type: 'number', example: 2 },
          serviceAddress: { type: 'string', example: 'Flat 402, Bandra West, Mumbai' },
          notes: { type: 'string', example: 'Please arrange vehicle with full petrol tank.' },
          couponCode: { type: 'string', example: 'WELCOME500' },
        },
      },
      ListingCreate: {
        type: 'object',
        required: ['categoryId', 'title', 'description', 'basePrice', 'city', 'images'],
        properties: {
          categoryId: { type: 'string', example: 'cat-uuid' },
          title: { type: 'string', example: 'Hyundai Creta 2023 SX(O) Automatic' },
          description: { type: 'string', example: 'Fully sanitized self-drive SUV with panoramic sunroof.' },
          pricingType: { type: 'string', enum: ['HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY', 'FIXED'], example: 'DAILY' },
          basePrice: { type: 'number', example: 2800 },
          securityDeposit: { type: 'number', example: 3000 },
          city: { type: 'string', example: 'Delhi' },
          serviceArea: { type: 'string', example: 'Delhi NCR' },
          attributes: {
            type: 'object',
            example: { brand: 'Hyundai', fuelType: 'Petrol', transmission: 'Automatic' },
          },
          images: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                url: { type: 'string', example: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800' },
                isPrimary: { type: 'boolean', example: true },
              },
            },
          },
        },
      },
    },
  },
  tags: [
    { name: 'Auth', description: 'Registration, JWT login, mobile OTP verification & profile initialization' },
    { name: 'Categories', description: 'Marketplace verticals: Vehicles, Bikes, Equipment, Daily Workers, Stays' },
    { name: 'Listings', description: 'Search, catalog filtering, provider listing creation and moderation' },
    { name: 'Bookings', description: 'End-to-end booking lifecycle, availability checks, status tracking' },
    { name: 'Payments', description: 'Escrow order creation, signature verification & transaction history' },
    { name: 'Providers', description: 'Partner dashboard metrics, KYC submissions, payouts & availability' },
    { name: 'Reviews', description: 'Verified customer ratings (1-5 stars) and provider responses' },
    { name: 'Favourites', description: 'User wishlist & bookmark management' },
    { name: 'Notifications', description: 'Real-time booking and escrow status alerts' },
    { name: 'Users', description: 'Customer profile details and delivery address book' },
    { name: 'Admin', description: 'SuperAdmin management, KYC approval, listing moderation & promo coupons' },
    { name: 'Uploads', description: 'Multer image and KYC file upload endpoints' },
  ],
  paths: {
    '/health': {
      get: {
        summary: 'Server Health Check',
        description: 'Verify server status and timestamp',
        responses: {
          200: {
            description: 'Server is healthy and PostgreSQL connected',
          },
        },
      },
    },
    // AUTH
    '/api/v1/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Register new Customer or Provider account',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/UserRegistration' } } },
        },
        responses: { 201: { description: 'Registration successful with access token' }, 400: { description: 'Validation error or duplicate user' } },
      },
    },
    '/api/v1/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Sign in with phone or email and password',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/UserLogin' } } },
        },
        responses: { 200: { description: 'Login successful' }, 401: { description: 'Invalid credentials' } },
      },
    },
    '/api/v1/auth/otp/send': {
      post: {
        tags: ['Auth'],
        summary: 'Send 6-digit OTP to mobile number',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['phone'],
                properties: { phone: { type: 'string', example: '+919999900002' } },
              },
            },
          },
        },
        responses: { 200: { description: 'OTP sent' } },
      },
    },
    '/api/v1/auth/otp/verify': {
      post: {
        tags: ['Auth'],
        summary: 'Verify OTP code and authenticate',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['phone', 'otp'],
                properties: {
                  phone: { type: 'string', example: '+919999900002' },
                  otp: { type: 'string', example: '123456' },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'OTP verified successfully' } },
      },
    },
    '/api/v1/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Get current authenticated user profile',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Current user details' }, 401: { description: 'Unauthorized' } },
      },
    },
    '/api/v1/auth/complete-profile': {
      post: {
        tags: ['Auth'],
        summary: 'Update user profile and location',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  firstName: { type: 'string', example: 'Rahul' },
                  lastName: { type: 'string', example: 'Kumar' },
                  city: { type: 'string', example: 'Ranchi, Jharkhand' },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'Profile updated' } },
      },
    },
    // CATEGORIES
    '/api/v1/categories': {
      get: {
        tags: ['Categories'],
        summary: 'List all active categories with listing counts',
        responses: { 200: { description: 'List of marketplace verticals' } },
      },
      post: {
        tags: ['Categories'],
        summary: 'Create a new category (Admin only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'type'],
                properties: {
                  name: { type: 'string', example: 'Drone Rentals' },
                  type: { type: 'string', example: 'OTHER' },
                  description: { type: 'string', example: 'Professional photography and survey drones' },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'Category created' } },
      },
    },
    '/api/v1/categories/{slug}': {
      get: {
        tags: ['Categories'],
        summary: 'Get category details and active listings by slug',
        parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Category details' }, 404: { description: 'Not found' } },
      },
    },
    // LISTINGS
    '/api/v1/listings': {
      get: {
        tags: ['Listings'],
        summary: 'Search & filter marketplace listings',
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'category', in: 'query', schema: { type: 'string' } },
          { name: 'city', in: 'query', schema: { type: 'string' } },
          { name: 'minPrice', in: 'query', schema: { type: 'number' } },
          { name: 'maxPrice', in: 'query', schema: { type: 'number' } },
          { name: 'pricingType', in: 'query', schema: { type: 'string' } },
          { name: 'sort', in: 'query', schema: { type: 'string', example: 'createdAt_desc' } },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 12 } },
        ],
        responses: { 200: { description: 'Paginated listings' } },
      },
      post: {
        tags: ['Listings'],
        summary: 'Create a new service/rental listing (Provider only)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ListingCreate' } } },
        },
        responses: { 201: { description: 'Listing created' } },
      },
    },
    '/api/v1/listings/{id}': {
      get: {
        tags: ['Listings'],
        summary: 'Get single listing details, attributes, provider info, and reviews',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Listing details' }, 404: { description: 'Not found' } },
      },
      put: {
        tags: ['Listings'],
        summary: 'Update listing details (Provider / Admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Listing updated' } },
      },
      delete: {
        tags: ['Listings'],
        summary: 'Deactivate / archive listing',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Listing archived' } },
      },
    },
    '/api/v1/listings/provider/my-listings': {
      get: {
        tags: ['Listings'],
        summary: 'Get all listings created by the authenticated provider',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Provider listings' } },
      },
    },
    // BOOKINGS
    '/api/v1/bookings': {
      post: {
        tags: ['Bookings'],
        summary: 'Create a new booking reservation with conflict check',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/BookingCreate' } } },
        },
        responses: {
          201: { description: 'Booking created with PENDING status' },
          409: { description: 'Date conflict - listing already booked for selected dates' },
        },
      },
    },
    '/api/v1/bookings/my-bookings': {
      get: {
        tags: ['Bookings'],
        summary: 'Get personal booking history for authenticated customer',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'List of customer bookings' } },
      },
    },
    '/api/v1/bookings/provider/requests': {
      get: {
        tags: ['Bookings'],
        summary: 'Get incoming booking requests for authenticated provider',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'List of provider requests' } },
      },
    },
    '/api/v1/bookings/{id}': {
      get: {
        tags: ['Bookings'],
        summary: 'Get booking details, milestone history and tracking timeline',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Booking details' } },
      },
    },
    '/api/v1/bookings/{id}/status': {
      put: {
        tags: ['Bookings'],
        summary: 'Update booking status (Accept, Start, Complete, Cancel)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['status'],
                properties: {
                  status: {
                    type: 'string',
                    enum: ['PENDING', 'ACCEPTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'REJECTED'],
                    example: 'ACCEPTED',
                  },
                  note: { type: 'string', example: 'Confirmed by provider' },
                  cancellationReason: { type: 'string', example: 'Customer change of plans' },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'Booking status updated' } },
      },
    },
    // PAYMENTS
    '/api/v1/payments/create-order': {
      post: {
        tags: ['Payments'],
        summary: 'Create payment order & transaction reference',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['bookingId'],
                properties: {
                  bookingId: { type: 'string' },
                  method: {
                    type: 'string',
                    enum: ['GATEWAY_UPI', 'GATEWAY_CARD', 'GATEWAY_NETBANKING'],
                    default: 'GATEWAY_UPI',
                  },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'Order created' } },
      },
    },
    '/api/v1/payments/verify': {
      post: {
        tags: ['Payments'],
        summary: 'Verify payment signature, mark booking confirmed & credit provider escrow',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['transactionId'],
                properties: {
                  transactionId: { type: 'string' },
                  paymentSignature: { type: 'string', example: 'SIG_VERIFIED_TEST' },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'Payment verified and escrow locked' } },
      },
    },
    '/api/v1/payments/history': {
      get: {
        tags: ['Payments'],
        summary: 'Get customer payment transaction history and invoices',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Payment history' } },
      },
    },
    // PROVIDERS
    '/api/v1/providers/dashboard': {
      get: {
        tags: ['Providers'],
        summary: 'Get provider dashboard statistics, total earnings & active counts',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Provider metrics' } },
      },
    },
    '/api/v1/providers/payouts': {
      get: {
        tags: ['Providers'],
        summary: 'List provider payout settlement history',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Payout history' } },
      },
      post: {
        tags: ['Providers'],
        summary: 'Request withdrawal to Bank Account or UPI',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['amount'],
                properties: {
                  amount: { type: 'number', example: 5000 },
                  upiId: { type: 'string', example: 'provider@okhdfcbank' },
                  bankAccountNumber: { type: 'string', example: '918237461928' },
                  ifscCode: { type: 'string', example: 'HDFC0001234' },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'Payout requested' } },
      },
    },
    '/api/v1/providers/kyc': {
      post: {
        tags: ['Providers'],
        summary: 'Submit government ID document for partner verification',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['documentType', 'documentNumber', 'fileUrl'],
                properties: {
                  documentType: { type: 'string', enum: ['AADHAAR', 'PAN', 'DRIVING_LICENSE', 'BUSINESS_REG'] },
                  documentNumber: { type: 'string', example: '5829-1029-4820' },
                  fileUrl: { type: 'string', example: 'https://example.com/doc.jpg' },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'Document submitted for review' } },
      },
    },
    // REVIEWS
    '/api/v1/reviews': {
      post: {
        tags: ['Reviews'],
        summary: 'Submit rating (1-5) and feedback for a completed booking',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['bookingId', 'rating'],
                properties: {
                  bookingId: { type: 'string' },
                  rating: { type: 'integer', minimum: 1, maximum: 5, example: 5 },
                  comment: { type: 'string', example: 'Excellent condition and seamless handover!' },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'Review submitted' } },
      },
    },
    // ADMIN
    '/api/v1/admin/dashboard': {
      get: {
        tags: ['Admin'],
        summary: 'SuperAdmin platform overview metrics (Volume, users, providers, bookings)',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Platform stats' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/v1/admin/users': {
      get: {
        tags: ['Admin'],
        summary: 'Get all platform registered users',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'User directory' } },
      },
    },
    '/api/v1/admin/users/{id}/status': {
      put: {
        tags: ['Admin'],
        summary: 'Toggle user status between ACTIVE and SUSPENDED',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['status'],
                properties: { status: { type: 'string', enum: ['ACTIVE', 'SUSPENDED'] } },
              },
            },
          },
        },
        responses: { 200: { description: 'User status updated' } },
      },
    },
    '/api/v1/admin/providers/{id}/kyc': {
      put: {
        tags: ['Admin'],
        summary: 'Approve or Reject partner KYC verification',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['status'],
                properties: {
                  status: { type: 'string', enum: ['APPROVED', 'REJECTED'] },
                  rejectionReason: { type: 'string', example: 'Document unclear or expired' },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'KYC status updated' } },
      },
    },
    '/api/v1/admin/coupons': {
      get: {
        tags: ['Admin'],
        summary: 'List all promotional coupons',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Coupons list' } },
      },
      post: {
        tags: ['Admin'],
        summary: 'Create promotional coupon code',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['code', 'discountValue'],
                properties: {
                  code: { type: 'string', example: 'FESTIVE25' },
                  description: { type: 'string', example: '25% discount on all rentals' },
                  discountType: { type: 'string', enum: ['PERCENTAGE', 'FIXED'], default: 'PERCENTAGE' },
                  discountValue: { type: 'number', example: 25 },
                  minBookingAmount: { type: 'number', example: 1000 },
                  maxDiscount: { type: 'number', example: 1000 },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'Coupon created' } },
      },
    },
    // UPLOADS
    '/api/v1/uploads/single': {
      post: {
        tags: ['Uploads'],
        summary: 'Upload single image or document file',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  file: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'File uploaded' } },
      },
    },
  },
};

export default swaggerDocument;

