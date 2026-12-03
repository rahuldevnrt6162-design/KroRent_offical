import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { STATIC_ROUTES } from './StaticRoutes';
import { ComponentMap } from './ComponentMap';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path={STATIC_ROUTES.PUBLIC.HOME} element={<ComponentMap.Home />} />
      <Route path={STATIC_ROUTES.PUBLIC.SPLASH} element={<ComponentMap.Splash />} />
      <Route path={STATIC_ROUTES.PUBLIC.ONBOARDING} element={<ComponentMap.Onboarding />} />
      <Route path={STATIC_ROUTES.PUBLIC.STORYBOARD} element={<ComponentMap.Storyboard />} />
      <Route path={STATIC_ROUTES.PUBLIC.SERVICES} element={<ComponentMap.Services />} />
      <Route path={STATIC_ROUTES.PUBLIC.CATEGORY_DETAILS} element={<ComponentMap.Services />} />
      <Route path={STATIC_ROUTES.PUBLIC.LISTING_DETAILS} element={<ComponentMap.ListingDetails />} />
      <Route path={STATIC_ROUTES.PUBLIC.ABOUT} element={<ComponentMap.About />} />
      <Route path={STATIC_ROUTES.PUBLIC.CONTACT} element={<ComponentMap.Contact />} />

      {/* Guest Consumer/Partner Auth Routes */}
      <Route element={<PublicRoute />}>
        <Route path={STATIC_ROUTES.AUTH.LOGIN} element={<ComponentMap.Login />} />
        <Route path={STATIC_ROUTES.AUTH.REGISTER} element={<ComponentMap.Register />} />
        <Route path={STATIC_ROUTES.AUTH.VERIFY_OTP} element={<ComponentMap.OtpVerify />} />
      </Route>

      {/* Dedicated Separate Admin Login Route */}
      <Route path={STATIC_ROUTES.ADMIN.LOGIN} element={<ComponentMap.AdminLogin />} />

      {/* Authenticated Mode Switch / Profile Completion */}
      <Route element={<ProtectedRoute allowedRoles={['CUSTOMER', 'PROVIDER', 'ADMIN']} />}>
        <Route path={STATIC_ROUTES.AUTH.COMPLETE_PROFILE} element={<ComponentMap.CompleteProfile />} />
        <Route path={STATIC_ROUTES.AUTH.CHOOSE_MODE} element={<ComponentMap.ChooseMode />} />
      </Route>

      {/* Customer Routes (Protected) */}
      <Route element={<ProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN']} />}>
        <Route path={STATIC_ROUTES.CUSTOMER.DASHBOARD} element={<ComponentMap.CustomerDashboard />} />
        <Route path={STATIC_ROUTES.CUSTOMER.EXPLORE} element={<ComponentMap.CustomerExplore />} />
        <Route path={STATIC_ROUTES.CUSTOMER.BOOK} element={<ComponentMap.CustomerBook />} />
        <Route path={STATIC_ROUTES.CUSTOMER.BOOKINGS} element={<ComponentMap.CustomerBookings />} />
        <Route path={STATIC_ROUTES.CUSTOMER.TRACK_BOOKING} element={<ComponentMap.CustomerTracking />} />
        <Route path={STATIC_ROUTES.CUSTOMER.PAYMENTS} element={<ComponentMap.CustomerPayments />} />
        <Route path={STATIC_ROUTES.CUSTOMER.FAVOURITES} element={<ComponentMap.CustomerFavourites />} />
        <Route path={STATIC_ROUTES.CUSTOMER.PROFILE} element={<ComponentMap.CustomerProfile />} />
        <Route path={STATIC_ROUTES.CUSTOMER.SETTINGS} element={<ComponentMap.CustomerSettings />} />
      </Route>

      {/* Provider Routes (Protected) */}
      <Route element={<ProtectedRoute allowedRoles={['PROVIDER', 'ADMIN']} />}>
        <Route path={STATIC_ROUTES.PROVIDER.DASHBOARD} element={<ComponentMap.ProviderDashboard />} />
        <Route path={STATIC_ROUTES.PROVIDER.SELECT_CATEGORY} element={<ComponentMap.SelectCategory />} />
        <Route path={STATIC_ROUTES.PROVIDER.LISTINGS} element={<ComponentMap.ProviderListings />} />
        <Route path={STATIC_ROUTES.PROVIDER.CREATE_LISTING} element={<ComponentMap.CreateListing />} />
        <Route path={STATIC_ROUTES.PROVIDER.BOOKING_REQUESTS} element={<ComponentMap.ProviderBookings />} />
        <Route path={STATIC_ROUTES.PROVIDER.AVAILABILITY} element={<ComponentMap.ProviderAvailability />} />
        <Route path={STATIC_ROUTES.PROVIDER.PAYOUTS} element={<ComponentMap.ProviderPayouts />} />
        <Route path={STATIC_ROUTES.PROVIDER.PROFILE} element={<ComponentMap.ProviderProfile />} />
      </Route>

      {/* Admin Routes (Strictly Protected by Role ADMIN) */}
      <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
        <Route path={STATIC_ROUTES.ADMIN.DASHBOARD} element={<ComponentMap.AdminDashboard />} />
        <Route path={STATIC_ROUTES.ADMIN.USERS} element={<ComponentMap.AdminUsers />} />
        <Route path={STATIC_ROUTES.ADMIN.PROVIDERS} element={<ComponentMap.AdminUsers />} />
        <Route path={STATIC_ROUTES.ADMIN.KYC} element={<ComponentMap.AdminKyc />} />
        <Route path={STATIC_ROUTES.ADMIN.LISTINGS} element={<ComponentMap.AdminListings />} />
        <Route path={STATIC_ROUTES.ADMIN.CATEGORIES} element={<ComponentMap.AdminCategories />} />
        <Route path={STATIC_ROUTES.ADMIN.BOOKINGS} element={<ComponentMap.AdminBookings />} />
        <Route path={STATIC_ROUTES.ADMIN.COUPONS} element={<ComponentMap.AdminCoupons />} />
        <Route path={STATIC_ROUTES.ADMIN.TICKETS} element={<ComponentMap.AdminTickets />} />
        <Route path={STATIC_ROUTES.ADMIN.SETTINGS} element={<ComponentMap.AdminSettings />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
