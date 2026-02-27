import React from 'react';
import { ArrowLeft, Clock, CheckCircle, Printer } from 'lucide-react';
import { C } from '../../theme';
import Badge from '../../components/common/Badge';

const BookingDetail = ({ navigate }) => (
    <div style={{ background: C.bg, minHeight: "100vh", padding: 32 }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }} className="fade-in">
            <button onClick={() => navigate("bookings")} style={{ background: "none", border: "none", color: C.textSecondary, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 6, marginBottom: 20 }}><ArrowLeft size={16} /> Back to My Bookings</button>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h1 style={{ fontSize: 26, fontWeight: 700 }}>Booking Details</h1>
                <Badge status="COMPLETED" />
            </div>
            {/* BOOKING INFO */}
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 24, marginBottom: 16 }}>
                <h3 style={{ fontWeight: 600, paddingBottom: 14, borderBottom: `1px solid ${C.border}`, marginBottom: 16 }}>Booking Information</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    {[["Booking ID", "#1234"], ["Slot Number", "A-01"], ["Vehicle", "MH12AB1234"], ["Booked At", "15 Jan 2025, 10:30 AM"], ["Status", "COMPLETED"]].map(([l, v]) => (
                        <div key={l}>
                            <p style={{ color: C.textMuted, fontSize: 12, marginBottom: 4 }}>{l}</p>
                            <p style={{ color: C.textPrimary, fontWeight: 500 }}>{l === "Status" ? <Badge status={v} /> : v}</p>
                        </div>
                    ))}
                </div>
            </div>
            {/* SESSION INFO */}
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 24, marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                    <Clock size={16} style={{ color: "#818CF8" }} /><h3 style={{ fontWeight: 600 }}>Parking Session</h3>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    {[["Check-in Time", "15 Jan 2025, 11:00 AM"], ["Check-out Time", "15 Jan 2025, 2:30 PM"], ["Duration", "3 hours 30 minutes"], ["Hours Billed", "4 hours (rounded up)"]].map(([l, v]) => (
                        <div key={l}><p style={{ color: C.textMuted, fontSize: 12, marginBottom: 4 }}>{l}</p><p style={{ color: C.textPrimary, fontWeight: 500 }}>{v}</p></div>
                    ))}
                </div>
            </div>
            {/* RECEIPT */}
            <div style={{ background: C.card, border: "1px solid rgba(79,70,229,0.3)", borderRadius: 20, padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}><CheckCircle size={16} style={{ color: "#22C55E" }} /><h3 style={{ fontWeight: 600 }}>Payment Receipt</h3></div>
                    <span style={{ background: "rgba(5,150,105,0.1)", color: "#6EE7B7", border: "1px solid rgba(5,150,105,0.3)", borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em" }}>PAID</span>
                </div>
                {[["Duration", "3h 30m"], ["Hours Billed", "4 hours (minimum 1 hour)"], ["Rate per Hour", "₹50"]].map(([l, v]) => (
                    <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14 }}>
                        <span style={{ color: C.textSecondary }}>{l}</span><span style={{ color: C.textPrimary }}>{v}</span>
                    </div>
                ))}
                <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>Total Amount</span>
                    <span style={{ fontWeight: 800, fontSize: 22, color: "#22C55E" }}>₹200</span>
                </div>
                <button style={{ marginTop: 20, width: "100%", padding: "10px", borderRadius: 8, border: `1px solid ${C.border}`, background: "transparent", color: C.textSecondary, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 13 }}>
                    <Printer size={14} /> Print / Download Receipt
                </button>
            </div>
        </div>
    </div>
);

export default BookingDetail;
