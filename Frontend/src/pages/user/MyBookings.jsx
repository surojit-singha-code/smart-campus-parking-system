import React, { useState } from 'react';
import { CalendarCheck, ParkingSquare, Car, Calendar, IndianRupee, Eye, Trash2, AlertCircle } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import UserSidebar from '../../components/layout/UserSidebar';
import Badge from '../../components/common/Badge';
import GradientButton from '../../components/common/GradientButton';
import Modal from '../../components/common/Modal';

const MyBookings = ({ navigate }) => {
    const [tab, setTab] = useState("All");
    const [cancelModal, setCancelModal] = useState(false);
    const bookings = [
        { id: "#1234", slot: "A-05", vehicle: "MH12AB1234", date: "15 Jan 2025", status: "ACTIVE" },
        { id: "#1233", slot: "B-03", vehicle: "MH12AB1234", date: "10 Jan 2025", status: "COMPLETED", bill: "₹150" },
        { id: "#1232", slot: "A-07", vehicle: "MH12AB1234", date: "05 Jan 2025", status: "COMPLETED", bill: "₹100" },
        { id: "#1231", slot: "C-02", vehicle: "MH12AB1234", date: "01 Jan 2025", status: "CANCELLED" },
    ];
    const tabs = [{ l: "All", count: 4 }, { l: "Active", count: 1 }, { l: "Completed", count: 2 }, { l: "Cancelled", count: 1 }];
    const filtered = bookings.filter(b => tab === "All" || b.status.toUpperCase() === tab.toUpperCase() || (tab === "Active" && b.status === "ACTIVE"));
    return (
        <PageWrapper sidebar={<UserSidebar active="bookings" navigate={navigate} />} navTitle="My Bookings">
            <div className="fade-in">
                <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>My Bookings</h1>
                <p style={{ color: C.textSecondary, marginBottom: 20 }}>Track all your parking bookings</p>
                {/* TABS */}
                <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: `1px solid ${C.border}`, paddingBottom: 0 }}>
                    {tabs.map(t => (
                        <button key={t.l} onClick={() => setTab(t.l)} style={{ padding: "10px 20px", background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 500, color: tab === t.l ? "#818CF8" : C.textSecondary, borderBottom: tab === t.l ? "2px solid #4F46E5" : "2px solid transparent", transition: "all 0.2s" }}>
                            {t.l} <span style={{ background: tab === t.l ? "rgba(79,70,229,0.2)" : "#1F2937", color: tab === t.l ? "#818CF8" : C.textMuted, borderRadius: 999, padding: "1px 8px", fontSize: 11, marginLeft: 4 }}>{t.count}</span>
                        </button>
                    ))}
                </div>
                {/* BOOKINGS */}
                {filtered.length === 0 ? (
                    <div style={{ textAlign: "center", padding: 60 }}>
                        <CalendarCheck size={48} style={{ color: "#374151", margin: "0 auto 16px" }} />
                        <p style={{ color: C.textPrimary, fontWeight: 600, marginBottom: 8 }}>No bookings yet</p>
                        <p style={{ color: C.textSecondary, fontSize: 14, marginBottom: 20 }}>Book a parking slot to get started</p>
                        <GradientButton onClick={() => navigate("slots")} style={{ maxWidth: 200, margin: "0 auto" }}><ParkingSquare size={15} /> Find Available Slots</GradientButton>
                    </div>
                ) : filtered.map(b => (
                    <div key={b.id} className="card-hover" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, marginBottom: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                            <span style={{ color: C.textMuted, fontSize: 13 }}>Booking {b.id}</span><Badge status={b.status} />
                        </div>
                        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginBottom: b.bill ? 12 : 0 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><ParkingSquare size={15} style={{ color: "#818CF8" }} /><span style={{ fontWeight: 600 }}>{b.slot}</span></div>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Car size={15} style={{ color: C.textMuted }} /><span style={{ color: C.textSecondary, fontSize: 13 }}>{b.vehicle}</span></div>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Calendar size={15} style={{ color: C.textMuted }} /><span style={{ color: C.textSecondary, fontSize: 13 }}>{b.date}</span></div>
                        </div>
                        {b.bill && <div style={{ display: "flex", alignItems: "center", gap: 6 }}><IndianRupee size={15} style={{ color: "#22C55E" }} /><span style={{ color: "#22C55E", fontWeight: 600 }}>Total Bill: {b.bill}</span></div>}
                        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                            <button onClick={() => navigate("booking-detail")} style={{ background: "none", border: "none", color: "#818CF8", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 13 }}><Eye size={14} /> View Details</button>
                            {b.status === "ACTIVE" && <button onClick={() => setCancelModal(true)} style={{ background: "none", border: "none", color: "#F87171", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 13 }}><Trash2 size={14} /> Cancel</button>}
                        </div>
                    </div>
                ))}
            </div>
            <Modal open={cancelModal} onClose={() => setCancelModal(false)}>
                <div style={{ textAlign: "center" }}>
                    <AlertCircle size={48} style={{ color: "#F87171", margin: "0 auto 16px" }} />
                    <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Cancel Booking?</h3>
                    <p style={{ color: C.textSecondary, marginBottom: 24 }}>Are you sure? This slot will become available to others.</p>
                    <div style={{ display: "flex", gap: 12 }}>
                        <button onClick={() => setCancelModal(false)} style={{ flex: 1, padding: "10px", borderRadius: 8, background: "#374151", border: "none", color: C.textSecondary, cursor: "pointer", fontWeight: 500 }}>Keep Booking</button>
                        <button onClick={() => setCancelModal(false)} style={{ flex: 1, padding: "10px", borderRadius: 8, background: "#DC2626", border: "none", color: "#fff", cursor: "pointer", fontWeight: 600 }}>Yes, Cancel</button>
                    </div>
                </div>
            </Modal>
        </PageWrapper>
    );
};

export default MyBookings;
