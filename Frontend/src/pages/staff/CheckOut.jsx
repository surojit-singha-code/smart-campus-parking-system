import React, { useState } from 'react';
import { Search, LogOut, IndianRupee, Printer } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import StaffSidebar from '../../components/layout/StaffSidebar';
import GradientButton from '../../components/common/GradientButton';

const CheckOut = ({ navigate }) => {
    const [query, setQuery] = useState("");
    const [found, setFound] = useState(false);
    const [checkedOut, setCheckedOut] = useState(false);
    const [loading, setLoading] = useState(false);
    const handleSearch = () => { if (query) setFound(true); };
    const handleCheckOut = () => { setLoading(true); setTimeout(() => { setLoading(false); setCheckedOut(true); }, 1000); };
    return (
        <PageWrapper sidebar={<StaffSidebar active="staff-checkout" navigate={navigate} />} navTitle="Vehicle Check-Out">
            <div className="fade-in" style={{ maxWidth: 600, margin: "0 auto" }}>
                <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Check-out & Billing</h1>
                <p style={{ color: C.textSecondary, marginBottom: 24 }}>Process exit and generate bill for parked vehicle</p>
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, marginBottom: 24 }}>
                    <div style={{ position: "relative", marginBottom: 16 }}>
                        <Search size={18} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                        <input placeholder="Enter Slot No. or Vehicle No. (e.g. A-05 or MH12AB1234)" value={query} onChange={e => setQuery(e.target.value)}
                            style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 12, padding: "14px 16px 14px 44px", color: C.textPrimary, fontSize: 15 }} />
                    </div>
                    <button onClick={handleSearch} disabled={!query} style={{ width: "100%", padding: 14, background: query ? "rgba(245,158,11,0.1)" : "rgba(31,41,55,0.5)", border: `1px solid ${query ? "rgba(245,158,11,0.3)" : "transparent"}`, color: query ? "#FBBF24" : C.textMuted, borderRadius: 12, fontWeight: 600, cursor: query ? "pointer" : "not-allowed", transition: "all 0.2s" }}>Find Session</button>
                </div>
                {found && !checkedOut && (
                    <div className="fade-in" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, paddingBottom: 16, borderBottom: `1px solid ${C.border}` }}>
                            <div><h3 style={{ fontWeight: 700, fontSize: 18 }}>Slot A-05</h3><p style={{ color: C.textSecondary, fontSize: 13 }}>Vehicle: MH12AB1234</p></div>
                            <span style={{ background: "rgba(37,99,235,0.1)", color: "#60A5FA", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700 }}>ACTIVE</span>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                            {[["Check-in Time", "Today, 11:00 AM"], ["Current Time", "Today, 02:30 PM"], ["Duration", "3h 30m"], ["Billable Hours", "4 hours"]].map(([l, v]) => (
                                <div key={l}><p style={{ color: C.textMuted, fontSize: 12, marginBottom: 4 }}>{l}</p><p style={{ color: C.textPrimary, fontWeight: 600, fontSize: 15 }}>{v}</p></div>
                            ))}
                        </div>
                        <div style={{ background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 12, padding: 20, marginBottom: 24 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                                <span style={{ color: C.textSecondary, display: "flex", alignItems: "center", gap: 8 }}><IndianRupee size={16} /> Rate (4W)</span>
                                <span style={{ color: C.textPrimary }}>₹50 / hr</span>
                            </div>
                            <div style={{ borderTop: "1px dashed rgba(16,185,129,0.3)", margin: "12px 0", paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <span style={{ fontWeight: 700, fontSize: 16 }}>Total Bill</span>
                                <span style={{ fontWeight: 800, fontSize: 24, color: "#10B981" }}>₹200</span>
                            </div>
                        </div>
                        <GradientButton loading={loading} onClick={handleCheckOut} style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)", boxShadow: "0 4px 14px rgba(245,158,11,0.3)" }}><LogOut size={18} /> Process Payment & Check-out</GradientButton>
                    </div>
                )}
                {checkedOut && (
                    <div className="fade-in" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 32, textAlign: "center" }}>
                        <div style={{ width: 64, height: 64, background: "rgba(16,185,129,0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><IndianRupee size={32} style={{ color: "#10B981" }} /></div>
                        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Payment Collected</h2>
                        <p style={{ color: C.textSecondary, marginBottom: 24 }}>Slot A-05 is now available.</p>
                        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                            <button style={{ padding: "10px 20px", background: "none", border: `1px solid ${C.border}`, color: C.textSecondary, borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}><Printer size={16} /> Reprint</button>
                            <button onClick={() => { setQuery(""); setFound(false); setCheckedOut(false); }} style={{ padding: "10px 20px", background: "#374151", border: "none", color: "#fff", borderRadius: 8, cursor: "pointer", fontWeight: 600 }}>Next Check-out</button>
                        </div>
                    </div>
                )}
            </div>
        </PageWrapper>
    );
};

export default CheckOut;
