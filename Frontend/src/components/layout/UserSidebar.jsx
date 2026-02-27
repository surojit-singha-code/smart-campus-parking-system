import React from 'react';
import { LayoutDashboard, ParkingSquare, CalendarCheck, User, LogOut } from 'lucide-react';
import { C } from '../../theme';

const UserSidebar = ({ active, navigate }) => {
    const items = [
        { icon: <LayoutDashboard size={18} />, label: "Dashboard", page: "dashboard" },
        { icon: <ParkingSquare size={18} />, label: "View Slots", page: "slots" },
        { icon: <CalendarCheck size={18} />, label: "My Bookings", page: "bookings" },
        { icon: <User size={18} />, label: "Profile", page: "profile" },
    ];
    return (
        <div style={{ width: 256, minHeight: "100vh", background: C.card, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", position: "fixed", left: 0, top: 0, zIndex: 10 }}>
            <div style={{ padding: "20px 16px", borderBottom: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <ParkingSquare size={24} style={{ color: C.primary }} />
                    <span style={{ fontSize: 18, fontWeight: 700 }} className="gradient-text">ParkSmart</span>
                </div>
            </div>
            <nav style={{ padding: "12px 8px", flex: 1 }}>
                {items.map(item => (
                    <button key={item.page} onClick={() => navigate(item.page)}
                        style={{
                            width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 4, textAlign: "left", transition: "all 0.2s",
                            background: active === item.page ? "rgba(79,70,229,0.1)" : "transparent",
                            color: active === item.page ? "#818CF8" : C.textSecondary,
                            borderLeft: active === item.page ? "2px solid #4F46E5" : "2px solid transparent",
                        }}>
                        {item.icon}<span style={{ fontSize: 14, fontWeight: 500 }}>{item.label}</span>
                    </button>
                ))}
            </nav>
            <div style={{ padding: "16px", borderTop: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#4F46E5,#7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700 }}>PS</div>
                <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: C.textPrimary }}>Priya Sharma</p>
                    <p style={{ fontSize: 11, color: C.textMuted }}>Student</p>
                </div>
                <button onClick={() => navigate("login")} style={{ background: "none", border: "none", color: C.textMuted, cursor: "pointer" }}><LogOut size={16} /></button>
            </div>
        </div>
    );
};

export default UserSidebar;
