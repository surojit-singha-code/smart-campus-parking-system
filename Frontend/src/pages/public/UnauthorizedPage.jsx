import React from 'react';
import { ShieldX, ArrowLeft, Home } from 'lucide-react';
import { C } from '../../theme';

const UnauthorizedPage = ({ navigate }) => (
    <div style={{ background: C.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <div className="fade-in" style={{ maxWidth: 420, padding: 24 }}>
            <ShieldX size={96} style={{ color: "#EF4444", margin: "0 auto 16px", filter: "drop-shadow(0 0 30px #DC2626)" }} />
            <p style={{ fontSize: 80, fontWeight: 900, color: "rgba(220,38,38,0.15)", lineHeight: 1, marginBottom: 8 }}>403</p>
            <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>Access Denied</h1>
            <p style={{ color: C.textSecondary, marginBottom: 32, lineHeight: 1.7 }}>You don't have permission to access this page.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => navigate("landing")} style={{ padding: "12px 24px", borderRadius: 8, background: "#1F2937", border: `1px solid ${C.border}`, color: "#fff", cursor: "pointer", fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                    <ArrowLeft size={16} /> Go Back
                </button>
                <button onClick={() => navigate("dashboard")} className="gradient-btn" style={{ padding: "12px 24px", borderRadius: 8, color: "#fff", fontWeight: 500, display: "flex", alignItems: "center", gap: 6, background: C.grad, border: 'none', cursor: 'pointer' }}>
                    <Home size={16} /> Go to Dashboard
                </button>
            </div>
            <p style={{ color: "#374151", fontSize: 12, marginTop: 20 }}>If you believe this is a mistake, contact your administrator.</p>
        </div>
    </div>
);

export default UnauthorizedPage;
