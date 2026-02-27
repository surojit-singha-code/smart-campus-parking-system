import React, { useState } from 'react';

// Pages - Public
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import UnauthorizedPage from './pages/public/UnauthorizedPage';
import NotFoundPage from './pages/public/NotFoundPage';

// Pages - User
import UserDashboard from './pages/user/UserDashboard';
import ViewSlots from './pages/user/ViewSlots';
import BookSlot from './pages/user/BookSlot';
import MyBookings from './pages/user/MyBookings';
import BookingDetail from './pages/user/BookingDetail';

// Pages - Staff
import StaffDashboard from './pages/staff/StaffDashboard';
import CheckIn from './pages/staff/CheckIn';
import CheckOut from './pages/staff/CheckOut';
import ActiveSessions from './pages/staff/ActiveSessions';

// Pages - Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageSlots from './pages/admin/ManageSlots';
import AllBookings from './pages/admin/AllBookings';
import AllSessions from './pages/admin/AllSessions';
import PricingManagement from './pages/admin/PricingManagement';
import UserManagement from './pages/admin/UserManagement';
import RevenueReports from './pages/admin/RevenueReports';

const App = () => {
    const [page, setPage] = useState("landing");
    const navigate = (to) => { setPage(to); window.scrollTo(0, 0); };

    const routes = {
        // Public
        landing: <LandingPage navigate={navigate} />,
        login: <LoginPage navigate={navigate} />,
        register: <RegisterPage navigate={navigate} />,
        // User
        dashboard: <UserDashboard navigate={navigate} />,
        slots: <ViewSlots navigate={navigate} />,
        "book-slot": <BookSlot navigate={navigate} />,
        bookings: <MyBookings navigate={navigate} />,
        "booking-detail": <BookingDetail navigate={navigate} />,
        // Staff
        "staff-dashboard": <StaffDashboard navigate={navigate} />,
        "staff-checkin": <CheckIn navigate={navigate} />,
        "staff-checkout": <CheckOut navigate={navigate} />,
        "staff-sessions": <ActiveSessions navigate={navigate} />,
        // Admin
        "admin-dashboard": <AdminDashboard navigate={navigate} />,
        "admin-slots": <ManageSlots navigate={navigate} />,
        "admin-bookings": <AllBookings navigate={navigate} />,
        "admin-sessions": <AllSessions navigate={navigate} />,
        "admin-pricing": <PricingManagement navigate={navigate} />,
        "admin-users": <UserManagement navigate={navigate} />,
        "admin-revenue": <RevenueReports navigate={navigate} />,
        // Errors
        unauthorized: <UnauthorizedPage navigate={navigate} />,
        "not-found": <NotFoundPage navigate={navigate} />,
    };

    return (
        <>

            {routes[page] || <NotFoundPage navigate={navigate} />}
        </>
    );
};

export default App;
