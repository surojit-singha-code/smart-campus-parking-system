import React, { useState, useEffect } from 'react';
import { Users, IndianRupee, ParkingSquare, AlertCircle, BarChart3 } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import AdminSidebar from '../../components/layout/AdminSidebar';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import api from '../../api';

const AdminDashboard = ({ navigate }) => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalStaff: 0,
        slotsCount: 0,
        activeSessions: 0,
        totalBookings: 0,
        totalRevenue: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/dashboard/admin');
                setStats(res.data);
            } catch (error) {
                console.error('Failed to fetch admin stats', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const recentAlerts = [
        { type: "warning", msg: "Slot Zone B is reaching full capacity (95%)", time: "10 mins ago" },
        { type: "error", msg: "Payment gateway timeout for User #9982", time: "45 mins ago" },
    ];
    return (
        <PageWrapper sidebar={<AdminSidebar active="admin-dashboard" navigate={navigate} />} navTitle="System Overview">
            <div className="fade-in">
                <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>Hello, {user.name}</h1>
                <p style={{ color: C.textSecondary, marginBottom: 24 }}>Here's what's happening with the parking system today.</p>

                {/* STATS */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
                    <StatCard icon={<IndianRupee size={22} />} iconColor="#10B981" label="Total Revenue" value={`₹${stats.totalRevenue}`} />
                    <StatCard icon={<ParkingSquare size={22} />} iconColor="#3B82F6" label="Total Slots" value={stats.slotsCount} sub={`${stats.activeSessions} currently occupied`} />
                    <StatCard icon={<Users size={22} />} iconColor="#8B5CF6" label="Total Users" value={stats.totalUsers} />
                    <StatCard icon={<Users size={22} />} iconColor="#F59E0B" label="Active Staff" value={stats.totalStaff} />
                </div>

                {/* ALERTS */}
                {recentAlerts.length > 0 && (
                    <div style={{ marginBottom: 24 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                            <AlertCircle size={18} style={{ color: "#FBBF24" }} /> System Alerts
                        </h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            {recentAlerts.map((a, i) => (
                                <div key={i} style={{ background: a.type === "warning" ? "rgba(245,158,11,0.1)" : "rgba(239,68,68,0.1)", border: `1px solid ${a.type === "warning" ? "rgba(245,158,11,0.2)" : "rgba(239,68,68,0.2)"}`, borderRadius: 8, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.type === "warning" ? "#F59E0B" : "#EF4444" }} />
                                        <span style={{ color: C.textPrimary, fontSize: 14 }}>{a.msg}</span>
                                    </div>
                                    <span style={{ color: C.textMuted, fontSize: 12 }}>{a.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* CHARTS / DASHBOARD MODULES */}
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
                    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                            <h3 style={{ fontWeight: 600, fontSize: 16 }}>Revenue Overview</h3>
                            <button onClick={() => navigate("admin-revenue")} style={{ background: "transparent", border: "none", color: "#60A5FA", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>View Report</button>
                        </div>
                        {/* Placeholder for Recharts implementation */}
                        <div style={{ height: 250, background: "rgba(31,41,55,0.4)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", border: "1px dashed #374151" }}>
                            <div style={{ textAlign: "center", color: C.textMuted }}>
                                <BarChart3 size={32} style={{ margin: "0 auto 8px", opacity: 0.5 }} />
                                <p style={{ fontSize: 13 }}>Revenue Chart visualization goes here</p>
                                <p style={{ fontSize: 11 }}>Using Recharts library</p>
                            </div>
                        </div>
                    </div>

                    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24 }}>
                        <h3 style={{ fontWeight: 600, fontSize: 16, marginBottom: 20 }}>Recent Activity</h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            {[
                                { u: "User #124", action: "booked Slot A-05", time: "2 min ago" },
                                { u: "Staff Ravi", action: "checked-in MH12AB12", time: "15 min ago" },
                                { u: "Admin", action: "updated pricing for 2W", time: "1 hr ago" },
                                { u: "Staff Priya", action: "ended shift", time: "2 hrs ago" },
                            ].map((act, i) => (
                                <div key={i} style={{ display: "flex", gap: 12 }}>
                                    <div style={{ position: "relative" }}>
                                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4F46E5", border: "2px solid #111827", zIndex: 2, position: "relative", marginTop: 4 }} />
                                        {i !== 3 && <div style={{ position: "absolute", top: 10, left: 4, width: 2, height: 28, background: C.border }} />}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 13, color: C.textPrimary }}><span style={{ fontWeight: 600 }}>{act.u}</span> {act.action}</p>
                                        <p style={{ fontSize: 11, color: C.textMuted }}>{act.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
};

export default AdminDashboard;
