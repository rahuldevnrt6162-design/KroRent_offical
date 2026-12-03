export const STATIC_ROUTES = {
  // Public Routes
  PUBLIC: {
    HOME: '/',
    SPLASH: '/welcome',
    ONBOARDING: '/onboarding',
    STORYBOARD: '/storyboard',
    SERVICES: '/services',
    CATEGORY_DETAILS: '/services/:slug',
    LISTING_DETAILS: '/listings/:id',
    ABOUT: '/about',
    CONTACT: '/contact',
  },

  // Auth Routes (Consumer & Provider)
  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register',
    VERIFY_OTP: '/verify-otp',
    COMPLETE_PROFILE: '/complete-profile',
    CHOOSE_MODE: '/choose-mode',
  },

  // Customer Routes
  CUSTOMER: {
    DASHBOARD: '/customer/dashboard',
    EXPLORE: '/customer/explore',
    BOOK: '/customer/book/:id',
    BOOKINGS: '/customer/bookings',
    BOOKING_DETAILS: '/customer/bookings/:id',
    TRACK_BOOKING: '/customer/track/:id',
    PAYMENTS: '/customer/payments',
    FAVOURITES: '/customer/favourites',
    REVIEWS: '/customer/reviews',
    PROFILE: '/customer/profile',
    SETTINGS: '/customer/settings',
  },

  // Provider Routes
  PROVIDER: {
    DASHBOARD: '/provider/dashboard',
    SELECT_CATEGORY: '/provider/select-category',
    LISTINGS: '/provider/listings',
    CREATE_LISTING: '/provider/listings/create',
    EDIT_LISTING: '/provider/listings/:id/edit',
    PREVIEW_LISTING: '/provider/listings/:id/preview',
    BOOKING_REQUESTS: '/provider/bookings',
    AVAILABILITY: '/provider/availability',
    EARNINGS: '/provider/earnings',
    PAYOUTS: '/provider/payouts',
    REVIEWS: '/provider/reviews',
    PROFILE: '/provider/profile',
  },

  // Admin Routes (Separated)
  ADMIN: {
    LOGIN: '/admin/login',
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/users',
    PROVIDERS: '/admin/providers',
    KYC: '/admin/kyc',
    LISTINGS: '/admin/listings',
    CATEGORIES: '/admin/categories',
    BOOKINGS: '/admin/bookings',
    PAYMENTS: '/admin/payments',
    REFUNDS: '/admin/refunds',
    PAYOUTS: '/admin/payouts',
    REVIEWS: '/admin/reviews',
    REPORTS: '/admin/reports',
    COUPONS: '/admin/coupons',
    NOTIFICATIONS: '/admin/notifications',
    TICKETS: '/admin/tickets',
    AUDIT_LOGS: '/admin/audit-logs',
    SETTINGS: '/admin/settings',
  },
};
