import React, { useState, useEffect } from 'react';
import { ParkingSquare, CalendarCheck, CheckCircle, Clock, IndianRupee, Eye, Trash2 } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import UserSidebar from '../../components/layout/UserSidebar';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import api from '../../api';

const UserDashboard = ({ navigate }) => {
    const [stats, setStats] = useState({ activeBookings: 0, completedBookings: 0 });
    const [recentBookings, setRecentBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, bookingsRes] = await Promise.all([
                    api.get('/dashboard/user'),
                    api.get('/bookings/myBookings')
                ]);
                setStats(statsRes.data);
                setRecentBookings(bookingsRes.data.slice(0, 3)); // Show top 3
            } catch (error) {
                console.error('Failed to fetch user dashboard data', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return (
        <PageWrapper sidebar={<UserSidebar active="dashboard" navigate={navigate} />} navTitle="Dashboard">
            <div className="fade-in">
                {/* WELCOME BANNER */}
                <div style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.2), rgba(124,58,237,0.2))", border: "1px solid rgba(79,70,229,0.2)", borderRadius: 16, padding: 24, marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Good morning, {user.name?.split(' ')[0] || 'User'}! 👋</h2>
                        <p style={{ color: C.textSecondary }}>Welcome to ParkSmart</p>
                    </div>
                    <ParkingSquare size={56} style={{ color: "#818CF8", opacity: 0.7 }} />
                </div>
                {/* STATS */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
                    <StatCard icon={<CalendarCheck size={22} />} iconColor={C.primary} label="Total Bookings" value={stats.activeBookings + stats.completedBookings} />
                    <StatCard icon={<CheckCircle size={22} />} iconColor="#059669" label="Completed" value={stats.completedBookings} />
                    <StatCard icon={<Clock size={22} />} iconColor="#D97706" label="Active Booking" value={stats.activeBookings} />
                    <StatCard icon={<IndianRupee size={22} />} iconColor="#7C3AED" label="Total Spent" value="N/A" sub="Calculated at checkout" />
                </div>
                {/* ACTIVE BOOKING */}
                <div style={{ background: C.card, border: "1px solid rgba(79,70,229,0.3)", borderLeft: "4px solid #4F46E5", borderRadius: 16, padding: 24, marginBottom: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                        <span style={{ fontWeight: 700, fontSize: 16 }}>Your Active Booking</span>
                        <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E", display: "inline-block" }} />
                    </div>
                    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                        <span style={{ background: "rgba(79,70,229,0.2)", color: "#818CF8", padding: "8px 16px", borderRadius: 8, fontWeight: 700, fontSize: 20 }}>A-05</span>
                        <div>
                            <p style={{ color: C.textSecondary, fontSize: 13 }}>Vehicle: <span style={{ color: C.textPrimary }}>MH12AB1234</span></p>
                            <p style={{ color: C.textSecondary, fontSize: 13 }}>Booked at: <span style={{ color: C.textPrimary }}>10:30 AM today</span></p>
                        </div>
                        <Badge status="BOOKED" />
                        <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
                            <button onClick={() => navigate("booking-detail")} style={{ background: "rgba(79,70,229,0.1)", border: "1px solid rgba(79,70,229,0.3)", borderRadius: 8, padding: "8px 16px", color: "#818CF8", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>View Details</button>
                            <button style={{ background: "transparent", border: "1px solid rgba(220,38,38,0.4)", borderRadius: 8, padding: "8px 16px", color: "#F87171", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Cancel Booking</button>
                        </div>
                    </div>
                </div>
                {/* RECENT BOOKINGS */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16 }}>
                    <div style={{ padding: "20px 24px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontWeight: 600, fontSize: 16 }}>Recent Bookings</span>
                        <span style={{ color: "#818CF8", fontSize: 13, cursor: "pointer" }} onClick={() => navigate("bookings")}>View All →</span>
                    </div>
                    <table>
                        <thead><tr style={{ borderBottom: `1px solid ${C.border}` }}>
                            {["Slot", "Vehicle", "Date", "Status", "Actions"].map(h => (
                                <th key={h} style={{ padding: "10px 24px", fontSize: 11, color: C.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                            ))}
                        </tr></thead>
                        <tbody>
                            {recentBookings.length === 0 ? (
                                <tr><td colSpan="5" style={{ padding: "20px", textAlign: "center", color: C.textMuted }}>No recent bookings</td></tr>
                            ) : recentBookings.map(b => (
                                <tr key={b._id} style={{ borderBottom: `1px solid ${C.border}`, transition: "all 0.2s" }}>
                                    <td style={{ padding: "14px 24px", color: C.textPrimary, fontWeight: 600 }}>{b.slot.number}</td>
                                    <td style={{ padding: "14px 24px", color: C.textSecondary, fontSize: 13 }}>{b.vehicleNumber}</td>
                                    <td style={{ padding: "14px 24px", color: C.textSecondary, fontSize: 13 }}>{new Date(b.startTime).toLocaleDateString()}</td>
                                    <td style={{ padding: "14px 24px" }}><Badge status={b.status.toUpperCase()} /></td>
                                    <td style={{ padding: "14px 24px" }}><button onClick={() => navigate("booking-detail")} style={{ background: "none", border: "none", color: "#818CF8", cursor: "pointer" }}><Eye size={16} /></button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </PageWrapper>
    );
};

export default UserDashboard;
