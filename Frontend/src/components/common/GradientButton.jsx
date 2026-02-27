import React from 'react';

const GradientButton = ({ children, loading, style, ...props }) => (
    <button className="gradient-btn" style={{ width: "100%", padding: "12px 24px", borderRadius: 8, color: "#fff", fontWeight: 600, fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, ...style }} {...props}>
        {loading ? <span className="spin" style={{ display: "inline-block", width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%" }} /> : children}
    </button>
);

export default GradientButton;
