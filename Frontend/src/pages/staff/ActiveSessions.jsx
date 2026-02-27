import React, { useState } from 'react';
import { Search, Car, Clock } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import StaffSidebar from '../../components/layout/StaffSidebar';
import Badge from '../../components/common/Badge';

const ActiveSessions = ({ navigate }) => {
    const [search, setSearch] = useState("");
    const sessions = [
        { id: "A-05", vehicle: "MH12AB1234", checkIn: "10:30 AM", user: "Priya M.", dur: "2h 15m", status: "ACTIVE" },
        { id: "B-02", vehicle: "KA01XY9876", checkIn: "09:15 AM", user: "Rahul S.", dur: "3h 30m", over: true, status: "ACTIVE" },
        { id: "C-10", vehicle: "DL04AB4567", checkIn: "11:45 AM", user: "Guest", dur: "1h 0m", status: "ACTIVE" },
    ];
    const filtered = sessions.filter(s => s.id.toLowerCase().includes(search.toLowerCase()) || s.vehicle.toLowerCase().includes(search.toLowerCase()));

    return (
        <PageWrapper sidebar={<StaffSidebar active="staff-sessions" navigate={navigate} />} navTitle="Active Sessions">
            <div className="fade-in">
                <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Parked Vehicles</h1>
                <p style={{ color: C.textSecondary, marginBottom: 24 }}>Monitor all currently active parking sessions</p>

                {/* SEARCH BAR */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, marginBottom: 24, display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ position: "relative", flex: 1 }}>
                        <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                        <input placeholder="Search slot or vehicle no..." value={search} onChange={e => setSearch(e.target.value)}
                            style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "10px 14px 10px 40px", color: C.textPrimary, fontSize: 14 }} />
                    </div>
                    <span style={{ background: "rgba(37,99,235,0.1)", color: "#93C5FD", borderRadius: 999, padding: "6px 14px", fontSize: 13, fontWeight: 600 }}>{filtered.length} Active</span>
                </div>

                {/* SESSIONS GRID */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
                    {filtered.map((s, i) => (
                        <div key={i} className="card-hover" style={{ background: C.card, border: `1px solid ${s.over ? "rgba(239,68,68,0.4)" : C.border}`, borderRadius: 16, padding: 20, position: "relative", overflow: "hidden" }}>
                            {s.over && <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 3, background: "#EF4444" }} />}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                                <div>
                                    <h3 style={{ fontSize: 22, fontWeight: 700, color: s.over ? "#FCA5A5" : C.textPrimary, marginBottom: 4 }}>{s.id}</h3>
                                    <Badge status={s.status} />
                                </div>
                                <div style={{ background: "rgba(31,41,55,0.5)", padding: "10px 14px", borderRadius: 12, textAlign: "right" }}>
                                    <p style={{ fontSize: 11, color: C.textMuted, textTransform: "uppercase", fontWeight: 600, marginBottom: 2 }}>Duration</p>
                                    <p style={{ fontSize: 18, fontWeight: 700, color: s.over ? "#EF4444" : "#10B981" }}>{s.dur}</p>
                                </div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Car size={16} style={{ color: C.textMuted }} /><span style={{ color: C.textPrimary, fontWeight: 500 }}>{s.vehicle}</span></div>
                                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Clock size={16} style={{ color: C.textMuted }} /><span style={{ color: C.textSecondary, fontSize: 14 }}>Checked in: {s.checkIn}</span></div>
                            </div>
                            <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <span style={{ fontSize: 13, color: C.textSecondary }}>User: {s.user}</span>
                                <button onClick={() => navigate("staff-checkout")} style={{ background: "none", border: "none", color: "#60A5FA", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Check-out →</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </PageWrapper>
    );
};

export default ActiveSessions;
