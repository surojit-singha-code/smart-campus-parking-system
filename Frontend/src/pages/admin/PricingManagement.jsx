import React, { useState } from 'react';
import { IndianRupee, Settings, AlertCircle, CheckCircle } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import AdminSidebar from '../../components/layout/AdminSidebar';
import GradientButton from '../../components/common/GradientButton';

const PricingManagement = ({ navigate }) => {
    const [rate, setRate] = useState("50");
    const [minHours, setMinHours] = useState("1");
    const [saved, setSaved] = useState(false);
    const preview = rate ? `${parseFloat(minHours) + 1}h 30m = ${Math.ceil(parseFloat(minHours) + 1.5)} hours = ₹${parseFloat(rate) * Math.ceil(parseFloat(minHours) + 1.5)}` : "";
    const history = [
        { date: "15 Jan 2025", rate: "₹50/hr", by: "Super Admin" },
        { date: "01 Dec 2024", rate: "₹40/hr", by: "Super Admin" },
        { date: "01 Jun 2024", rate: "₹30/hr", by: "Super Admin" },
    ];
    return (
        <PageWrapper sidebar={<AdminSidebar active="admin-pricing" navigate={navigate} />} navTitle="Pricing">
            <div className="fade-in" style={{ maxWidth: 640, margin: "0 auto" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <IndianRupee size={22} style={{ color: "#818CF8" }} /><h1 style={{ fontSize: 26, fontWeight: 700 }}>Pricing Management</h1>
                </div>
                <p style={{ color: C.textSecondary, marginBottom: 28 }}>Set parking rates for the system</p>
                {/* CURRENT RATE CARD */}
                <div style={{ background: C.card, border: "1px solid rgba(79,70,229,0.3)", borderRadius: 20, padding: 32, textAlign: "center", marginBottom: 20 }}>
                    <IndianRupee size={64} style={{ color: "#818CF8", margin: "0 auto 12px" }} />
                    <p style={{ color: C.textSecondary, fontSize: 14, marginBottom: 6 }}>Current Rate</p>
                    <p style={{ fontSize: 52, fontWeight: 800, color: C.textPrimary, lineHeight: 1 }}>₹{rate}</p>
                    <p style={{ color: C.textSecondary, fontSize: 14, marginBottom: 16 }}>per hour</p>
                    <span style={{ background: "rgba(217,119,6,0.1)", color: "#FBBF24", borderRadius: 8, padding: "6px 14px", fontSize: 13 }}>Minimum charge: {minHours} hour(s) (₹{parseFloat(rate) * parseFloat(minHours || 1)})</span>
                    <p style={{ color: C.textMuted, fontSize: 12, marginTop: 12 }}>Billing rounds up to nearest full hour</p>
                    <p style={{ color: "#374151", fontSize: 11, marginTop: 8 }}>Last updated: 15 Jan 2025 by Super Admin</p>
                </div>
                {/* UPDATE FORM */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 24, marginBottom: 20 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                        <Settings size={16} style={{ color: "#818CF8" }} /><h3 style={{ fontWeight: 600 }}>Update Pricing</h3>
                    </div>
                    <label style={{ display: "block", fontSize: 13, color: C.textSecondary, marginBottom: 8 }}>New Rate per Hour (₹)</label>
                    <div style={{ position: "relative", marginBottom: 16 }}>
                        <span style={{ position: "absolute", left: 20, top: "50%", transform: "translateY(-50%)", fontSize: 24, color: C.textMuted, fontWeight: 700 }}>₹</span>
                        <input type="number" value={rate} onChange={e => { setRate(e.target.value); setSaved(false); }} style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 12, padding: "16px 20px 16px 48px", color: C.textPrimary, fontSize: 28, fontWeight: 700, textAlign: "center" }} />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>Minimum Hours</label>
                        <input type="number" value={minHours} onChange={e => setMinHours(e.target.value)} style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "10px 14px", color: C.textPrimary, fontSize: 14 }} />
                    </div>
                    {preview && (
                        <div style={{ background: "rgba(79,70,229,0.08)", border: "1px solid rgba(79,70,229,0.2)", borderRadius: 10, padding: 14, marginBottom: 16 }}>
                            <p style={{ fontSize: 12, color: C.textMuted, marginBottom: 4 }}>Bill Preview</p>
                            <p style={{ color: "#818CF8", fontWeight: 600, fontSize: 14 }}>{preview}</p>
                        </div>
                    )}
                    <GradientButton onClick={() => setSaved(true)} style={{ marginBottom: 12 }}>{saved ? <><CheckCircle size={15} /> Saved!</> : <><Settings size={15} /> Save New Pricing</>}</GradientButton>
                    <div style={{ background: "rgba(217,119,6,0.06)", border: "1px solid rgba(217,119,6,0.2)", borderRadius: 10, padding: 14, display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <AlertCircle size={15} style={{ color: "#FBBF24", flexShrink: 0, marginTop: 1 }} />
                        <p style={{ color: "#FBBF24", fontSize: 12 }}>This will affect all future checkouts. Existing sessions will use rates at checkout time.</p>
                    </div>
                </div>
                {/* HISTORY */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 24 }}>
                    <h3 style={{ fontWeight: 600, marginBottom: 16 }}>Pricing History</h3>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                                {["Date Changed", "New Rate", "Changed By"].map(h => <th key={h} style={{ padding: "8px 0", textAlign: "left", fontSize: 11, color: C.textMuted, textTransform: "uppercase" }}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((h, i) => (
                                <tr key={i} style={{ borderBottom: i < 2 ? `1px solid ${C.border}` : "none" }}>
                                    <td style={{ padding: "12px 0", color: C.textSecondary, fontSize: 13 }}>{h.date}</td>
                                    <td style={{ padding: "12px 0", color: C.textPrimary, fontWeight: 600, fontSize: 13 }}>{h.rate}</td>
                                    <td style={{ padding: "12px 0", color: C.textMuted, fontSize: 13 }}>{h.by}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </PageWrapper>
    );
};

export default PricingManagement;
