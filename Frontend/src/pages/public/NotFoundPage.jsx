import React from 'react';
import { ParkingSquare, Car } from 'lucide-react';
import { C } from '../../theme';

const NotFoundPage = ({ navigate }) => (
    <div style={{ background: C.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden" }}>
        <div className="fade-in" style={{ maxWidth: 460, padding: 24, position: "relative" }}>
            <div style={{ position: "relative", display: "inline-block", marginBottom: 16 }}>
                <ParkingSquare size={80} style={{ color: "rgba(79,70,229,0.25)", margin: "0 auto" }} />
                <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontSize: 28, fontWeight: 900, color: "rgba(124,58,237,0.5)" }}>?</span>
            </div>
            <h1 style={{ fontSize: 90, fontWeight: 900, lineHeight: 1, marginBottom: 8, background: "linear-gradient(135deg,rgba(79,70,229,0.4),rgba(124,58,237,0.4))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>404</h1>
            <h2 style={{ fontSize: 30, fontWeight: 700, marginBottom: 12 }}>Page Not Found</h2>
            <p style={{ color: C.textSecondary, marginBottom: 40, lineHeight: 1.7 }}>The parking spot you're looking for doesn't exist or has been moved.</p>
            {/* ANIMATED CAR */}
            <div style={{ position: "relative", height: 40, overflow: "hidden", marginBottom: 32, background: "rgba(31,41,55,0.3)", borderRadius: 20 }}>
                <Car size={28} className="car-anim" style={{ color: "#818CF8", position: "absolute", top: "50%", transform: "translateY(-50%)" }} />
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => navigate("landing")} style={{ padding: "12px 24px", borderRadius: 8, background: "#1F2937", border: `1px solid ${C.border}`, color: "#fff", cursor: "pointer", fontWeight: 500 }}>← Go Back</button>
                <button onClick={() => navigate("landing")} className="gradient-btn" style={{ padding: "12px 24px", borderRadius: 8, color: "#fff", fontWeight: 500, background: C.grad, border: "none", cursor: "pointer" }}>Go Home</button>
            </div>
        </div>
    </div>
);

export default NotFoundPage;
