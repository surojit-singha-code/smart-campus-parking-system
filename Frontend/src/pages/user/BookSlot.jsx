import React, { useState } from 'react';
import { ArrowLeft, ParkingSquare, Car, IndianRupee, AlertCircle, CheckCircle, CalendarCheck } from 'lucide-react';
import { C } from '../../theme';
import Input from '../../components/common/Input';
import GradientButton from '../../components/common/GradientButton';
import GrayButton from '../../components/common/GrayButton';
import Badge from '../../components/common/Badge';

const BookSlot = ({ navigate }) => {
    const [vehicle, setVehicle] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const handleBook = () => { if (!vehicle) return; setLoading(true); setTimeout(() => { setLoading(false); setSuccess(true); }, 1200); };
    if (success) return (
        <div style={{ background: C.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div className="fade-in" style={{ textAlign: "center", maxWidth: 440 }}>
                <CheckCircle size={80} style={{ color: "#22C55E", margin: "0 auto 20px" }} />
                <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>Booking Confirmed!</h2>
                <span style={{ background: "rgba(79,70,229,0.2)", color: "#818CF8", padding: "4px 12px", borderRadius: 999, fontSize: 13, marginBottom: 16, display: "inline-block" }}>Booking #BK-20250115-001</span>
                <p style={{ color: C.textSecondary, marginBottom: 28, marginTop: 12 }}>Proceed to parking area. Staff will check you in.</p>
                <GradientButton onClick={() => navigate("bookings")} style={{ maxWidth: 300, margin: "0 auto" }}><CalendarCheck size={16} /> View My Bookings</GradientButton>
            </div>
        </div>
    );
    return (
        <div style={{ background: C.bg, minHeight: "100vh", padding: 32 }}>
            <div style={{ maxWidth: 600, margin: "0 auto" }}>
                <button onClick={() => navigate("slots")} style={{ background: "none", border: "none", color: C.textSecondary, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 6, marginBottom: 20 }}><ArrowLeft size={16} /> Back to Slots</button>
                <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 24 }}>Book Parking Slot</h1>
                <div className="fade-in" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 32 }}>
                    {/* SLOT DETAILS */}
                    <div style={{ background: "rgba(31,41,55,0.5)", borderRadius: 12, padding: 20, marginBottom: 24, display: "flex", alignItems: "center", gap: 16 }}>
                        <div style={{ width: 56, height: 56, background: "rgba(5,150,105,0.1)", border: "1px solid rgba(5,150,105,0.2)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <ParkingSquare size={28} style={{ color: "#22C55E" }} />
                        </div>
                        <div>
                            <p style={{ fontWeight: 700, fontSize: 18 }}>Slot A-01</p>
                            <Badge status="AVAILABLE" />
                            <p style={{ color: C.textSecondary, fontSize: 13, marginTop: 4 }}>Click confirm to book this slot</p>
                        </div>
                    </div>
                    {/* VEHICLE FORM */}
                    <p style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: C.textMuted, marginBottom: 12, fontWeight: 600 }}>Vehicle Details</p>
                    <Input label="Vehicle Registration Number *" placeholder="MH12AB1234" value={vehicle} onChange={e => setVehicle(e.target.value)} icon={<Car size={15} />} />
                    <p style={{ color: C.textMuted, fontSize: 12, marginTop: -10, marginBottom: 20 }}>Enter your vehicle number</p>
                    {/* PRICING INFO */}
                    <div style={{ background: "rgba(79,70,229,0.08)", border: "1px solid rgba(79,70,229,0.2)", borderRadius: 12, padding: 20, marginBottom: 16 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                            <IndianRupee size={16} style={{ color: "#818CF8" }} /><span style={{ fontWeight: 600, fontSize: 15 }}>Pricing Information</span>
                        </div>
                        {[["Rate per hour", "₹50"], ["Minimum charge", "1 hour (₹50)"], ["Billing", "Rounded up to nearest hour"]].map(([l, v]) => (
                            <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 8 }}>
                                <span style={{ color: C.textSecondary }}>{l}</span><span style={{ color: C.textPrimary, fontWeight: 500 }}>{v}</span>
                            </div>
                        ))}
                        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 12, marginTop: 8, display: "flex", gap: 8, alignItems: "flex-start" }}>
                            <AlertCircle size={14} style={{ color: "#FBBF24", flexShrink: 0, marginTop: 1 }} />
                            <p style={{ color: "#FBBF24", fontSize: 12 }}>Actual bill calculated at checkout based on actual parking duration</p>
                        </div>
                    </div>
                    {/* RULES */}
                    <div style={{ background: "rgba(217,119,6,0.06)", border: "1px solid rgba(217,119,6,0.2)", borderRadius: 12, padding: 16, marginBottom: 24 }}>
                        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                            <AlertCircle size={15} style={{ color: "#FBBF24" }} /><span style={{ color: "#FBBF24", fontWeight: 600, fontSize: 14 }}>Important Rules</span>
                        </div>
                        {["Only one active booking allowed at a time", "Cancellation only allowed before check-in", "Minimum billing of 1 hour applies"].map(r => (
                            <p key={r} style={{ color: "rgba(252,211,77,0.7)", fontSize: 13, marginLeft: 24, marginBottom: 4 }}>• {r}</p>
                        ))}
                    </div>
                    <GradientButton loading={loading} onClick={handleBook} style={{ marginBottom: 12 }}><CheckCircle size={16} /> Confirm Booking</GradientButton>
                    <GrayButton onClick={() => navigate("slots")}>Cancel</GrayButton>
                </div>
            </div>
        </div>
    );
};

export default BookSlot;
