import React, { useState, useEffect } from 'react';
import { UserCheck, Car, CalendarCheck, Clock, ShieldCheck, LogIn, LogOut } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import StaffSidebar from '../../components/layout/StaffSidebar';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import api from '../../api';

const StaffDashboard = ({ navigate }) => {
    const [stats, setStats] = useState({ activeSessions: 0, todaySessions: 0, availableSlots: 0 });
    const [activeSessions, setActiveSessions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, sessionsRes] = await Promise.all([
                    api.get('/dashboard/staff'),
                    api.get('/sessions/active')
                ]);
                setStats(statsRes.data);
                setActiveSessions(sessionsRes.data.slice(0, 5));
            } catch (error) {
                console.error('Failed to fetch staff dashboard data', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return (
        <PageWrapper sidebar={<StaffSidebar active="staff-dashboard" navigate={navigate} />} navTitle="Staff Dashboard">
            <div className="fade-in">
                {/* BANNER */}
                <div style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(124,58,237,0.2))", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 16, padding: 24, marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Shift Active: {user.name}</h2>
                        <p style={{ color: C.textSecondary, display: "flex", alignItems: "center", gap: 6 }}><Clock size={14} /> Logged in and ready</p>
                    </div>
                    <UserCheck size={48} style={{ color: "#93C5FD", opacity: 0.7 }} />
                </div>
                {/* STATS */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
                    <StatCard icon={<Car size={22} />} iconColor="#3B82F6" label="Active Vehicles" value={stats.activeSessions} sub="Currently parked" />
                    <StatCard icon={<LogIn size={22} />} iconColor="#10B981" label="Today's Check-ins" value={stats.todaySessions} />
                    <StatCard icon={<LogOut size={22} />} iconColor="#F59E0B" label="Today's Check-outs" value={stats.todaySessions} />
                    <StatCard icon={<ShieldCheck size={22} />} iconColor="#8B5CF6" label="Available Slots" value={stats.availableSlots} />
                </div>
                {/* QUICK ACTIONS */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, marginBottom: 24 }}>
                    <h3 style={{ fontWeight: 600, marginBottom: 16 }}>Quick Actions</h3>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                        <button onClick={() => navigate("staff-checkin")} style={{ padding: 20, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, cursor: "pointer", transition: "all 0.2s" }} className="card-hover">
                            <div style={{ background: "#10B981", color: "#fff", padding: 10, borderRadius: 10 }}><LogIn size={24} /></div>
                            <div style={{ textAlign: "left" }}><p style={{ fontWeight: 700, fontSize: 16, color: "#10B981" }}>Scan & Check-in</p><p style={{ fontSize: 13, color: "rgba(16,185,129,0.7)" }}>Process new arrivals</p></div>
                        </button>
                        <button onClick={() => navigate("staff-checkout")} style={{ padding: 20, background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, cursor: "pointer", transition: "all 0.2s" }} className="card-hover">
                            <div style={{ background: "#F59E0B", color: "#fff", padding: 10, borderRadius: 10 }}><LogOut size={24} /></div>
                            <div style={{ textAlign: "left" }}><p style={{ fontWeight: 700, fontSize: 16, color: "#F59E0B" }}>Process Check-out</p><p style={{ fontSize: 13, color: "rgba(245,158,11,0.7)" }}>Calculate bill & exit</p></div>
                        </button>
                    </div>
                </div>
                {/* RECENT ACTIVITY */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16 }}>
                    <div style={{ padding: "20px 24px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontWeight: 600, fontSize: 16 }}>Recent Bookings (Pending Arrival)</span>
                        <span style={{ color: "#818CF8", fontSize: 13, cursor: "pointer" }} onClick={() => navigate("staff-sessions")}>View All Sessions →</span>
                    </div>
                    <table>
                        <thead><tr style={{ borderBottom: `1px solid ${C.border}` }}>
                            {["Booking ID", "Vehicle", "Slot", "Time", "User", "Status", "Action"].map(h => (
                                <th key={h} style={{ padding: "10px 24px", fontSize: 11, color: C.textMuted, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                            ))}
                        </tr></thead>
                        <tbody>
                            {activeSessions.length === 0 ? (
                                <tr><td colSpan="7" style={{ padding: "20px", textAlign: "center", color: C.textMuted }}>No active sessions</td></tr>
                            ) : activeSessions.map(b => (
                                <tr key={b._id} style={{ borderBottom: `1px solid ${C.border}` }}>
                                    <td style={{ padding: "14px 24px", color: C.textPrimary, fontWeight: 600 }}>{b._id.slice(-6)}</td>
                                    <td style={{ padding: "14px 24px", color: C.textSecondary, fontSize: 13 }}>{b.vehicleNumber}</td>
                                    <td style={{ padding: "14px 24px", color: C.textPrimary, fontWeight: 600 }}>{b.slot?.number || 'N/A'}</td>
                                    <td style={{ padding: "14px 24px", color: C.textSecondary, fontSize: 13 }}>{new Date(b.checkInTime).toLocaleTimeString()}</td>
                                    <td style={{ padding: "14px 24px", color: C.textSecondary, fontSize: 13 }}>Staff Walk-in</td>
                                    <td style={{ padding: "14px 24px" }}><Badge status="ACTIVE" /></td>
                                    <td style={{ padding: "14px 24px" }}><button onClick={() => navigate("staff-checkout")} style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 6, padding: "6px 12px", color: "#F59E0B", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Check-out</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </PageWrapper>
    );
};

export default StaffDashboard;
