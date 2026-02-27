import React, { useState } from 'react';
import { Search, ParkingSquare, CheckCircle, Clock, Car } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import UserSidebar from '../../components/layout/UserSidebar';
import Badge from '../../components/common/Badge';

const ViewSlots = ({ navigate }) => {
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const slots = [
        ...Array.from({ length: 10 }, (_, i) => ({ id: `A-${String(i + 1).padStart(2, "0")}`, status: "AVAILABLE" })),
        ...Array.from({ length: 5 }, (_, i) => ({ id: `B-${String(i + 1).padStart(2, "0")}`, status: "BOOKED" })),
        ...Array.from({ length: 3 }, (_, i) => ({ id: `C-${String(i + 1).padStart(2, "0")}`, status: "OCCUPIED" })),
        ...Array.from({ length: 6 }, (_, i) => ({ id: `D-${String(i + 6).padStart(2, "0")}`, status: "AVAILABLE" })),
    ];
    const statusColor = { AVAILABLE: "#22C55E", BOOKED: "#FBBF24", OCCUPIED: "#EF4444" };
    const slotBorder = { AVAILABLE: "rgba(34,197,94,0.4)", BOOKED: "rgba(251,191,36,0.3)", OCCUPIED: "rgba(239,68,68,0.3)" };
    const filtered = slots.filter(s => (filter === "All" || s.status === filter) && s.id.toLowerCase().includes(search.toLowerCase()));
    const avail = slots.filter(s => s.status === "AVAILABLE").length;
    const booked = slots.filter(s => s.status === "BOOKED").length;
    const occupied = slots.filter(s => s.status === "OCCUPIED").length;
    return (
        <PageWrapper sidebar={<UserSidebar active="slots" navigate={navigate} />} navTitle="Parking Slots">
            <div className="fade-in">
                <div style={{ marginBottom: 20 }}>
                    <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Parking Slots</h1>
                    <p style={{ color: C.textSecondary }}>Browse and book available parking slots</p>
                </div>
                {/* FILTER BAR */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, marginBottom: 16, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                    <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                        <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                        <input placeholder="Search slot number..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "9px 12px 9px 36px", color: C.textPrimary, fontSize: 13 }} />
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                        {["All", "Available", "Booked", "Occupied"].map(f => (
                            <button key={f} onClick={() => setFilter(f)} style={{ padding: "7px 16px", borderRadius: 999, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 500, background: filter === f ? "#4F46E5" : "#1F2937", color: filter === f ? "#fff" : C.textSecondary, transition: "all 0.2s" }}>{f}</button>
                        ))}
                    </div>
                    <span style={{ background: "#1F2937", color: C.textSecondary, borderRadius: 999, padding: "5px 12px", fontSize: 12 }}>24 Slots</span>
                </div>
                {/* AVAILABILITY SUMMARY */}
                <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                    {[{ icon: <CheckCircle size={14} />, label: `Available: ${avail}`, bg: "rgba(5,150,105,0.15)", color: "#6EE7B7" }, { icon: <Clock size={14} />, label: `Booked: ${booked}`, bg: "rgba(217,119,6,0.15)", color: "#FCD34D" }, { icon: <Car size={14} />, label: `Occupied: ${occupied}`, bg: "rgba(220,38,38,0.15)", color: "#FCA5A5" }].map((s, i) => (
                        <div key={i} style={{ background: s.bg, borderRadius: 8, padding: "8px 16px", display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, color: s.color }}>{s.icon}{s.label}</div>
                    ))}
                </div>
                {/* SLOTS GRID */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 12 }}>
                    {filtered.map(slot => (
                        <div key={slot.id} className="card-hover" style={{ background: C.card, border: `1px solid ${slotBorder[slot.status]}`, borderRadius: 12, padding: 16 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                                <span style={{ fontWeight: 700, fontSize: 16 }}>{slot.id}</span>
                                <Badge status={slot.status} />
                            </div>
                            <div style={{ textAlign: "center", margin: "12px 0" }}>
                                <ParkingSquare size={36} style={{ color: statusColor[slot.status], margin: "0 auto" }} />
                            </div>
                            <p style={{ textAlign: "center", fontSize: 12, color: C.textMuted, marginBottom: 10 }}>
                                {slot.status === "AVAILABLE" ? "Available to book" : slot.status === "BOOKED" ? "Currently booked" : "Currently occupied"}
                            </p>
                            {slot.status === "AVAILABLE"
                                ? <button onClick={() => navigate("book-slot")} style={{ width: "100%", background: "#4F46E5", border: "none", borderRadius: 8, padding: "8px", color: "#fff", fontWeight: 500, fontSize: 12, cursor: "pointer", transition: "all 0.2s" }}>Book This Slot</button>
                                : <button disabled style={{ width: "100%", background: "#1F2937", border: "none", borderRadius: 8, padding: "8px", color: C.textMuted, fontSize: 12, cursor: "not-allowed" }}>Not Available</button>}
                        </div>
                    ))}
                </div>
                {/* PAGINATION */}
                <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
                    {["←", "1", "2", "3", "→"].map((p, i) => (
                        <button key={i} style={{ width: 36, height: 36, borderRadius: 8, border: "none", cursor: "pointer", background: p === "1" ? "#4F46E5" : "#1F2937", color: p === "1" ? "#fff" : C.textSecondary, fontWeight: 500, fontSize: 13 }}>{p}</button>
                    ))}
                </div>
            </div>
        </PageWrapper>
    );
};

export default ViewSlots;
