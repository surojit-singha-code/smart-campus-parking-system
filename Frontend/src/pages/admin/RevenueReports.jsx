import React from 'react';
import { BarChart3, Download } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import AdminSidebar from '../../components/layout/AdminSidebar';

const RevenueReports = ({ navigate }) => {
    // We use placeholder logic for Recharts components since we removed direct imports to avoid complexity in this file,
    // but usually you would import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
    // Here we just render a placeholder for the chart visually.
    const sessions = [
        { id: "#S001", user: "Priya Sharma", slot: "A-05", duration: "4h 20m", hours: 5, rate: "₹50", total: "₹250" },
        { id: "#S002", user: "Rahul Verma", slot: "B-07", duration: "3h 15m", hours: 4, rate: "₹50", total: "₹200" },
        { id: "#S003", user: "Amit Kumar", slot: "D-11", duration: "2h 30m", hours: 3, rate: "₹50", total: "₹150" },
        { id: "#S004", user: "Meera Joshi", slot: "A-09", duration: "1h 10m", hours: 2, rate: "₹50", total: "₹100" },
    ];
    return (
        <PageWrapper sidebar={<AdminSidebar active="admin-revenue" navigate={navigate} />} navTitle="Revenue Reports">
            <div className="fade-in">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <BarChart3 size={22} style={{ color: "#818CF8" }} /><h1 style={{ fontSize: 26, fontWeight: 700 }}>Revenue Reports</h1>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <input type="date" style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "8px 10px", color: C.textSecondary, fontSize: 13 }} />
                        <span style={{ color: C.textMuted }}>→</span>
                        <input type="date" style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "8px 10px", color: C.textSecondary, fontSize: 13 }} />
                        <button className="gradient-btn" style={{ padding: "8px 16px", borderRadius: 8, color: "#fff", fontWeight: 600, fontSize: 13, border: "none", cursor: "pointer" }}>Apply</button>
                    </div>
                </div>
                {/* SUMMARY CARDS */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
                    {[
                        { label: "Today's Revenue", value: "₹1,250", color: "#34D399", sub: "↑ +12%" },
                        { label: "This Week", value: "₹8,500", color: "#818CF8", sub: "↑ +8%" },
                        { label: "This Month", value: "₹32,000", color: "#FBBF24", sub: "↑ +15%" },
                        { label: "Total All Time", value: "₹1,45,000", color: "#22C55E", sub: "All time" },
                    ].map((c, i) => (
                        <div key={i} className="card-hover" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
                            <p style={{ fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>{c.label}</p>
                            <p style={{ fontSize: 28, fontWeight: 700, color: c.color }}>{c.value}</p>
                            <p style={{ fontSize: 12, color: "#22C55E", marginTop: 4 }}>{c.sub}</p>
                        </div>
                    ))}
                </div>
                {/* BAR CHART */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 24, marginBottom: 24 }}>
                    <p style={{ fontWeight: 600, marginBottom: 20 }}>Daily Revenue (Last 30 Days)</p>
                    <div style={{ width: "100%", height: 240, background: "rgba(31,41,55,0.4)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", border: "1px dashed #374151" }}>
                        <div style={{ textAlign: "center", color: C.textMuted }}>
                            <BarChart3 size={32} style={{ margin: "0 auto 8px", opacity: 0.5 }} />
                            <p style={{ fontSize: 13 }}>Revenue Chart visualization goes here</p>
                            <p style={{ fontSize: 11 }}>Using Recharts library</p>
                        </div>
                    </div>
                </div>
                {/* SESSIONS TABLE */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20 }}>
                    <div style={{ padding: "20px 24px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontWeight: 600 }}>Completed Sessions</span>
                        <button style={{ background: "#1F2937", border: `1px solid ${C.border}`, borderRadius: 8, padding: "7px 14px", color: C.textSecondary, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}><Download size={13} /> Export CSV</button>
                    </div>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ borderBottom: `1px solid ${C.border}`, background: "rgba(31,41,55,0.5)" }}>
                                {["Session #", "User", "Slot", "Duration", "Hours", "Rate", "Total"].map(h => (
                                    <th key={h} style={{ padding: "10px 18px", textAlign: "left", fontSize: 11, color: C.textMuted, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {sessions.map((s) => (
                                <tr key={s.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                                    <td style={{ padding: "12px 18px", color: C.textMuted, fontSize: 12 }}>{s.id}</td>
                                    <td style={{ padding: "12px 18px", fontSize: 13 }}>{s.user}</td>
                                    <td style={{ padding: "12px 18px", fontSize: 13 }}>{s.slot}</td>
                                    <td style={{ padding: "12px 18px", color: C.textSecondary, fontSize: 13 }}>{s.duration}</td>
                                    <td style={{ padding: "12px 18px", color: C.textSecondary, fontSize: 13 }}>{s.hours}h</td>
                                    <td style={{ padding: "12px 18px", color: C.textSecondary, fontSize: 13 }}>{s.rate}</td>
                                    <td style={{ padding: "12px 18px", color: "#22C55E", fontWeight: 600, fontSize: 13 }}>{s.total}</td>
                                </tr>
                            ))}
                            {/* SUM ROW */}
                            <tr style={{ background: "rgba(31,41,55,0.5)" }}>
                                <td colSpan={6} style={{ padding: "12px 18px", fontWeight: 700, fontSize: 14 }}>Total Revenue</td>
                                <td style={{ padding: "12px 18px", color: "#22C55E", fontWeight: 800, fontSize: 16 }}>₹32,000</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </PageWrapper>
    );
};

export default RevenueReports;
