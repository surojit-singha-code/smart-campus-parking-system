import React from 'react';
import { LayoutDashboard, BarChart3, ParkingSquare, CalendarCheck, Car, IndianRupee, Users, LogOut } from 'lucide-react';
import { C } from '../../theme';

const AdminSidebar = ({ active, navigate }) => {
    const overview = [
        { icon: <LayoutDashboard size={18} />, label: "Dashboard", page: "admin-dashboard" },
        { icon: <BarChart3 size={18} />, label: "Revenue Reports", page: "admin-revenue" },
    ];
    const management = [
        { icon: <ParkingSquare size={18} />, label: "Manage Slots", page: "admin-slots" },
        { icon: <CalendarCheck size={18} />, label: "All Bookings", page: "admin-bookings" },
        { icon: <Car size={18} />, label: "All Sessions", page: "admin-sessions" },
        { icon: <IndianRupee size={18} />, label: "Pricing", page: "admin-pricing" },
    ];
    const users = [
        { icon: <Users size={18} />, label: "User Management", page: "admin-users" },
    ];
    const NavItem = ({ item }) => (
        <button onClick={() => navigate(item.page)}
            style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2, textAlign: "left", transition: "all 0.2s",
                background: active === item.page ? "rgba(79,70,229,0.1)" : "transparent",
                color: active === item.page ? "#818CF8" : C.textSecondary,
                borderLeft: active === item.page ? "2px solid #4F46E5" : "2px solid transparent",
            }}>
            {item.icon}<span style={{ fontSize: 14, fontWeight: 500 }}>{item.label}</span>
        </button>
    );
    const SectionLabel = ({ label }) => (
        <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: C.textMuted, padding: "12px 12px 4px", fontWeight: 600 }}>{label}</p>
    );
    return (
        <div style={{ width: 272, minHeight: "100vh", background: "#030712", borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", position: "fixed", left: 0, top: 0, zIndex: 10 }}>
            <div style={{ padding: "20px 16px", borderBottom: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <ParkingSquare size={24} style={{ color: C.primary }} />
                    <span style={{ fontSize: 18, fontWeight: 700 }} className="gradient-text">ParkSmart</span>
                </div>
                <span style={{ background: "rgba(220,38,38,0.1)", color: "#F87171", border: "1px solid rgba(220,38,38,0.2)", borderRadius: 999, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>Admin Panel</span>
            </div>
            <nav style={{ padding: "8px", flex: 1, overflowY: "auto" }}>
                <SectionLabel label="Overview" />
                {overview.map(i => <NavItem key={i.page} item={i} />)}
                <SectionLabel label="Management" />
                {management.map(i => <NavItem key={i.page} item={i} />)}
                <SectionLabel label="Users" />
                {users.map(i => <NavItem key={i.page} item={i} />)}
            </nav>
            <div style={{ padding: "16px", borderTop: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#DC2626,#7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700 }}>SA</div>
                <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: C.textPrimary }}>Super Admin</p>
                    <p style={{ fontSize: 11, color: C.textMuted }}>Administrator</p>
                </div>
                <button onClick={() => navigate("login")} style={{ background: "none", border: "none", color: C.textMuted, cursor: "pointer" }}><LogOut size={16} /></button>
            </div>
        </div>
    );
};

export default AdminSidebar;
