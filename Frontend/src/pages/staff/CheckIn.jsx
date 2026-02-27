import React, { useState } from 'react';
import { Search, LogIn, CheckCircle } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import StaffSidebar from '../../components/layout/StaffSidebar';
import GradientButton from '../../components/common/GradientButton';

const CheckIn = ({ navigate }) => {
    const [query, setQuery] = useState("");
    const [found, setFound] = useState(false);
    const [checkedIn, setCheckedIn] = useState(false);
    const [loading, setLoading] = useState(false);
    const handleSearch = () => { if (query) setFound(true); };
    const handleCheckIn = () => { setLoading(true); setTimeout(() => { setLoading(false); setCheckedIn(true); }, 1000); };
    return (
        <PageWrapper sidebar={<StaffSidebar active="staff-checkin" navigate={navigate} />} navTitle="Vehicle Check-In">
            <div className="fade-in" style={{ maxWidth: 600, margin: "0 auto" }}>
                <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Check-in Vehicle</h1>
                <p style={{ color: C.textSecondary, marginBottom: 24 }}>Scan QR or search booking to check-in vehicle</p>
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, marginBottom: 24 }}>
                    <div style={{ position: "relative", marginBottom: 16 }}>
                        <Search size={18} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                        <input placeholder="Enter Booking ID or Vehicle No. (e.g. #1234 or MH12AB1234)" value={query} onChange={e => setQuery(e.target.value)}
                            style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 12, padding: "14px 16px 14px 44px", color: C.textPrimary, fontSize: 15 }} />
                    </div>
                    <button onClick={handleSearch} disabled={!query} style={{ width: "100%", padding: 14, background: query ? "rgba(37,99,235,0.1)" : "rgba(31,41,55,0.5)", border: `1px solid ${query ? "rgba(37,99,235,0.3)" : "transparent"}`, color: query ? "#60A5FA" : C.textMuted, borderRadius: 12, fontWeight: 600, cursor: query ? "pointer" : "not-allowed", transition: "all 0.2s" }}>Find Booking</button>
                </div>
                {found && !checkedIn && (
                    <div className="fade-in" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, paddingBottom: 16, borderBottom: `1px solid ${C.border}` }}>
                            <div><h3 style={{ fontWeight: 700, fontSize: 18 }}>Booking #1234</h3><p style={{ color: C.textSecondary, fontSize: 13 }}>Priya Sharma • Student</p></div>
                            <span style={{ background: "rgba(245,158,11,0.1)", color: "#FBBF24", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700 }}>BOOKED</span>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                            {[["Vehicle No.", "MH12AB1234"], ["Allocated Slot", "A-05"], ["Booked For", "Today, 10:30 AM"]].map(([l, v]) => (
                                <div key={l}><p style={{ color: C.textMuted, fontSize: 12, marginBottom: 4 }}>{l}</p><p style={{ color: C.textPrimary, fontWeight: 600, fontSize: 15 }}>{v}</p></div>
                            ))}
                        </div>
                        <GradientButton loading={loading} onClick={handleCheckIn} style={{ background: "linear-gradient(135deg, #10B981, #059669)", boxShadow: "0 4px 14px rgba(16,185,129,0.3)" }}><LogIn size={18} /> Confirm Check-In</GradientButton>
                    </div>
                )}
                {checkedIn && (
                    <div className="fade-in" style={{ background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 16, padding: 32, textAlign: "center" }}>
                        <CheckCircle size={64} style={{ color: "#10B981", margin: "0 auto 16px" }} />
                        <h2 style={{ fontSize: 24, fontWeight: 700, color: "#10B981", marginBottom: 8 }}>Success!</h2>
                        <p style={{ color: C.textSecondary, marginBottom: 24 }}>Vehicle MH12AB1234 checked-in at Slot A-05.</p>
                        <button onClick={() => { setQuery(""); setFound(false); setCheckedIn(false); }} style={{ padding: "10px 24px", background: "#1F2937", border: `1px solid ${C.border}`, color: C.textSecondary, borderRadius: 8, cursor: "pointer" }}>Check-in Another</button>
                    </div>
                )}
            </div>
        </PageWrapper>
    );
};

export default CheckIn;
