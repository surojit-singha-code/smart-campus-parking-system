import React from 'react';
import { Search, Car, IndianRupee, Clock, CheckCircle, ParkingSquare } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import AdminSidebar from '../../components/layout/AdminSidebar';
import StatCard from '../../components/common/StatCard';

const AllSessions = ({ navigate }) => {
    const sessions = [
        { id: "#S001", user: "Priya Sharma", slot: "A-05", vehicle: "MH12AB1234", checkin: "10:30 AM", checkout: "02:50 PM", duration: "4h 20m", bill: "₹250", paid: true, staff: "Ravi S." },
        { id: "#S002", user: "Rahul Verma", slot: "B-07", vehicle: "DL01AB5678", checkin: "09:15 AM", checkout: "12:30 PM", duration: "3h 15m", bill: "₹200", paid: true, staff: "Ravi S." },
        { id: "#S003", user: "Sneha Patel", slot: "C-02", vehicle: "KA01XY9999", checkin: "11:00 AM", checkout: "—", duration: "Active", bill: "₹—", paid: false, staff: "—" },
        { id: "#S004", user: "Amit Kumar", slot: "D-11", vehicle: "MH01CD4321", checkin: "08:00 AM", checkout: "10:30 AM", duration: "2h 30m", bill: "₹150", paid: true, staff: "Neha K." },
    ];
    return (
        <PageWrapper sidebar={<AdminSidebar active="admin-sessions" navigate={navigate} />} navTitle="All Sessions">
            <div className="fade-in">
                <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20 }}>All Parking Sessions</h1>
                {/* SUMMARY */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 20 }}>
                    <StatCard icon={<Car size={20} />} iconColor={C.primary} label="Total Sessions Today" value="24" />
                    <StatCard icon={<IndianRupee size={20} />} iconColor="#22C55E" label="Total Revenue Today" value="₹1,250" />
                    <StatCard icon={<Clock size={20} />} iconColor="#D97706" label="Average Duration" value="2h 45m" />
                </div>
                {/* FILTER BAR */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, marginBottom: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <div style={{ position: "relative", flex: 1 }}>
                        <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                        <input placeholder="Search by vehicle or user..." style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "9px 12px 9px 34px", color: C.textPrimary, fontSize: 13 }} />
                    </div>
                    <select style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "9px 12px", color: C.textSecondary, fontSize: 13 }}>
                        <option>All</option><option>Paid</option><option>Unpaid</option>
                    </select>
                    <input type="date" style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "7px 10px", color: C.textSecondary, fontSize: 12 }} />
                    <input type="date" style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "7px 10px", color: C.textSecondary, fontSize: 12 }} />
                </div>
                {/* TABLE */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, overflowX: "auto" }}>
                    <table style={{ minWidth: 900 }}>
                        <thead><tr style={{ borderBottom: `1px solid ${C.border}`, background: "rgba(31,41,55,0.5)" }}>
                            {["#", "User", "Slot", "Vehicle", "Check-in", "Check-out", "Duration", "Bill", "Paid", "Staff"].map(h => (
                                <th key={h} style={{ padding: "12px 14px", fontSize: 11, color: C.textMuted, fontWeight: 600, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                            ))}
                        </tr></thead>
                        <tbody>
                            {sessions.map((s) => (
                                <tr key={s.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                                    <td style={{ padding: "12px 14px", color: C.textMuted, fontSize: 12 }}>{s.id}</td>
                                    <td style={{ padding: "12px 14px", fontSize: 13 }}>{s.user}</td>
                                    <td style={{ padding: "12px 14px" }}><span style={{ display: "flex", alignItems: "center", gap: 4 }}><ParkingSquare size={12} style={{ color: "#818CF8" }} /><span style={{ fontWeight: 500, fontSize: 13 }}>{s.slot}</span></span></td>
                                    <td style={{ padding: "12px 14px", color: C.textSecondary, fontSize: 12 }}>{s.vehicle}</td>
                                    <td style={{ padding: "12px 14px", color: C.textSecondary, fontSize: 12 }}>{s.checkin}</td>
                                    <td style={{ padding: "12px 14px", color: C.textSecondary, fontSize: 12 }}>{s.checkout}</td>
                                    <td style={{ padding: "12px 14px", color: C.textSecondary, fontSize: 12 }}>{s.duration}</td>
                                    <td style={{ padding: "12px 14px" }}><span style={{ display: "flex", alignItems: "center", gap: 2, color: "#22C55E", fontWeight: 600, fontSize: 13 }}><IndianRupee size={12} />{s.bill.replace("₹", "")}</span></td>
                                    <td style={{ padding: "12px 14px" }}>{s.paid ? <CheckCircle size={16} style={{ color: "#22C55E" }} /> : <Clock size={16} style={{ color: "#FBBF24" }} />}</td>
                                    <td style={{ padding: "12px 14px", color: C.textMuted, fontSize: 12 }}>{s.staff}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </PageWrapper>
    );
};

export default AllSessions;
