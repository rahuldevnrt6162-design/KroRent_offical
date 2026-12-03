import React from 'react';

// Public Pages
import { HomePage } from '../pages/public/HomePage';
import { SplashPage } from '../pages/public/SplashPage';
import { OnboardingPage } from '../pages/public/OnboardingPage';
import { StoryboardShowcase } from '../pages/public/StoryboardShowcase';
import { ServicesPage } from '../pages/public/ServicesPage';
import { ListingDetailsPage } from '../pages/public/ListingDetailsPage';
import { AboutPage } from '../pages/public/AboutPage';
import { ContactPage } from '../pages/public/ContactPage';

// Consumer & Partner Auth Pages
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { OtpVerifyPage } from '../pages/auth/OtpVerifyPage';
import { CompleteProfilePage } from '../pages/auth/CompleteProfilePage';
import { ChooseModePage } from '../pages/auth/ChooseModePage';

// Customer Pages
import { CustomerDashboardPage } from '../pages/customer/CustomerDashboardPage';
import { CustomerBookingFlowPage } from '../pages/customer/CustomerBookingFlowPage';
import { CustomerBookingsPage } from '../pages/customer/CustomerBookingsPage';
import { CustomerTrackingPage } from '../pages/customer/CustomerTrackingPage';
import { CustomerPaymentsPage } from '../pages/customer/CustomerPaymentsPage';
import { CustomerFavouritesPage } from '../pages/customer/CustomerFavouritesPage';
import { CustomerProfilePage } from '../pages/customer/CustomerProfilePage';
import { CustomerSettingsPage } from '../pages/customer/CustomerSettingsPage';

// Provider Pages
import { ProviderDashboardPage } from '../pages/provider/ProviderDashboardPage';
import { SelectCategoryPage } from '../pages/provider/SelectCategoryPage';
import { CreateListingPage } from '../pages/provider/CreateListingPage';
import { ProviderListingsPage } from '../pages/provider/ProviderListingsPage';
import { ProviderBookingsPage } from '../pages/provider/ProviderBookingsPage';
import { ProviderAvailabilityPage } from '../pages/provider/ProviderAvailabilityPage';
import { ProviderPayoutsPage } from '../pages/provider/ProviderPayoutsPage';
import { ProviderProfilePage } from '../pages/provider/ProviderProfilePage';

// Admin Pages (With Separate Login)
import { AdminLoginPage } from '../pages/admin/AdminLoginPage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { AdminUsersPage } from '../pages/admin/AdminUsersPage';
import { AdminKycPage } from '../pages/admin/AdminKycPage';
import { AdminListingsPage } from '../pages/admin/AdminListingsPage';
import { AdminBookingsPage } from '../pages/admin/AdminBookingsPage';
import { AdminCategoriesPage } from '../pages/admin/AdminCategoriesPage';
import { AdminCouponsPage } from '../pages/admin/AdminCouponsPage';
import { AdminTicketsPage } from '../pages/admin/AdminTicketsPage';
import { AdminSettingsPage } from '../pages/admin/AdminSettingsPage';

export const ComponentMap = {
  // Public
  Home: HomePage,
  Splash: SplashPage,
  Onboarding: OnboardingPage,
  Storyboard: StoryboardShowcase,
  Services: ServicesPage,
  ListingDetails: ListingDetailsPage,
  About: AboutPage,
  Contact: ContactPage,

  // Auth
  Login: LoginPage,
  Register: RegisterPage,
  OtpVerify: OtpVerifyPage,
  CompleteProfile: CompleteProfilePage,
  ChooseMode: ChooseModePage,

  // Customer
  CustomerDashboard: CustomerDashboardPage,
  CustomerExplore: ServicesPage,
  CustomerBook: CustomerBookingFlowPage,
  CustomerBookings: CustomerBookingsPage,
  CustomerTracking: CustomerTrackingPage,
  CustomerPayments: CustomerPaymentsPage,
  CustomerFavourites: CustomerFavouritesPage,
  CustomerProfile: CustomerProfilePage,
  CustomerSettings: CustomerSettingsPage,

  // Provider
  ProviderDashboard: ProviderDashboardPage,
  SelectCategory: SelectCategoryPage,
  CreateListing: CreateListingPage,
  ProviderListings: ProviderListingsPage,
  ProviderBookings: ProviderBookingsPage,
  ProviderAvailability: ProviderAvailabilityPage,
  ProviderPayouts: ProviderPayoutsPage,
  ProviderProfile: ProviderProfilePage,

  // Admin
  AdminLogin: AdminLoginPage,
  AdminDashboard: AdminDashboardPage,
  AdminUsers: AdminUsersPage,
  AdminKyc: AdminKycPage,
  AdminListings: AdminListingsPage,
  AdminCategories: AdminCategoriesPage,
  AdminCoupons: AdminCouponsPage,
  AdminTickets: AdminTicketsPage,
  AdminSettings: AdminSettingsPage,
};

export default ComponentMap;
