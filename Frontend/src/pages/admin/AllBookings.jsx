import React, { useState, useEffect } from 'react';
import { Search, CalendarCheck, Clock, CheckCircle, XCircle, ParkingSquare, Car, Eye } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import AdminSidebar from '../../components/layout/AdminSidebar';
import Badge from '../../components/common/Badge';
import StatCard from '../../components/common/StatCard';
import api from '../../api';

const AllBookings = ({ navigate }) => {
    const [tab, setTab] = useState("All");
    const [search, setSearch] = useState("");
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await api.get('/bookings');
                setBookings(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchBookings();
    }, []);

    const tabs = ["All", "Active", "Completed", "Cancelled"];
    const filtered = bookings.filter(b => (tab === "All" || b.status.toUpperCase() === tab.toUpperCase() || (tab === "Active" && b.status === "Active")) && (b.user.name.toLowerCase().includes(search.toLowerCase()) || b.slot.number.toLowerCase().includes(search.toLowerCase()) || b.vehicleNumber.toLowerCase().includes(search.toLowerCase())));
    return (
        <PageWrapper sidebar={<AdminSidebar active="admin-bookings" navigate={navigate} />} navTitle="All Bookings">
            <div className="fade-in">
                <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20 }}>All Bookings</h1>
                {/* QUICK STATS */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
                    <StatCard icon={<CalendarCheck size={18} />} iconColor={C.primary} label="Total" value={bookings.length} />
                    <StatCard icon={<Clock size={18} />} iconColor="#D97706" label="Active" value={bookings.filter(b => b.status === "ACTIVE").length} />
                    <StatCard icon={<CheckCircle size={18} />} iconColor="#22C55E" label="Completed" value={bookings.filter(b => b.status === "COMPLETED").length} />
                    <StatCard icon={<XCircle size={18} />} iconColor="#EF4444" label="Cancelled" value={bookings.filter(b => b.status === "CANCELLED").length} />
                </div>
                {/* FILTER BAR */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, marginBottom: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                        <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                        <input placeholder="Search by user, slot, vehicle..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "9px 12px 9px 34px", color: C.textPrimary, fontSize: 13 }} />
                    </div>
                    <div style={{ display: "flex", gap: 4 }}>
                        {tabs.map(t => <button key={t} onClick={() => setTab(t)} style={{ padding: "7px 16px", borderRadius: 8, border: "none", cursor: "pointer", background: tab === t ? "#4F46E5" : "#1F2937", color: tab === t ? "#fff" : C.textSecondary, fontSize: 13, fontWeight: 500 }}>{t}</button>)}
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <input type="date" style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "7px 10px", color: C.textSecondary, fontSize: 12 }} />
                        <span style={{ color: C.textMuted, fontSize: 12 }}>→</span>
                        <input type="date" style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "7px 10px", color: C.textSecondary, fontSize: 12 }} />
                    </div>
                </div>
                {/* TABLE */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20 }}>
                    <table>
                        <thead><tr style={{ borderBottom: `1px solid ${C.border}`, background: "rgba(31,41,55,0.5)" }}>
                            {["#", "User", "Slot", "Vehicle", "Booked At", "Status", "Actions"].map(h => (
                                <th key={h} style={{ padding: "12px 18px", fontSize: 11, color: C.textMuted, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                            ))}
                        </tr></thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan="7" style={{ padding: "20px", textAlign: "center", color: C.textMuted }}>No bookings found</td></tr>
                            ) : filtered.map((b, i) => (
                                <tr key={b._id} style={{ borderBottom: `1px solid ${C.border}`, cursor: "pointer" }} onClick={() => navigate("booking-detail")}>
                                    <td style={{ padding: "14px 18px", color: C.textMuted, fontSize: 12 }}>{b._id.slice(-6)}</td>
                                    <td style={{ padding: "14px 18px" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(79,70,229,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#818CF8" }}>{b.user?.name ? b.user.name.split(" ").map(n => n[0]).join("") : "?"}</div>
                                            <div><p style={{ fontWeight: 500, fontSize: 13 }}>{b.user?.name}</p><p style={{ color: C.textMuted, fontSize: 11 }}>{b.user?.email}</p></div>
                                        </div>
                                    </td>
                                    <td style={{ padding: "14px 18px" }}><span style={{ display: "flex", alignItems: "center", gap: 4 }}><ParkingSquare size={13} style={{ color: "#818CF8" }} /><span style={{ fontWeight: 500 }}>{b.slot?.number}</span></span></td>
                                    <td style={{ padding: "14px 18px" }}><span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: C.textSecondary }}><Car size={12} />{b.vehicleNumber}</span></td>
                                    <td style={{ padding: "14px 18px", color: C.textSecondary, fontSize: 12 }}>{new Date(b.startTime).toLocaleString()}</td>
                                    <td style={{ padding: "14px 18px" }}><Badge status={b.status.toUpperCase()} /></td>
                                    <td style={{ padding: "14px 18px" }}><button style={{ background: "none", border: "none", color: "#818CF8", cursor: "pointer" }}><Eye size={15} /></button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {/* PAGINATION */}
                    <div style={{ padding: "14px 20px", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ color: C.textMuted, fontSize: 13 }}>Showing 1-5 of 124 bookings</span>
                        <div style={{ display: "flex", gap: 6 }}>
                            {["←", "1", "2", "3", "...", "13", "→"].map((p, i) => (
                                <button key={i} style={{ width: 32, height: 32, borderRadius: 6, border: "none", cursor: "pointer", background: p === "1" ? "#4F46E5" : "#1F2937", color: p === "1" ? "#fff" : C.textSecondary, fontSize: 13 }}>{p}</button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
};

export default AllBookings;
