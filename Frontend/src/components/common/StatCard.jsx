import React from 'react';
import { C } from '../../theme';

const StatCard = ({ icon, iconColor, label, value, sub, subColor }) => (
    <div className="card-hover" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
                <p style={{ fontSize: 13, color: C.textSecondary, marginBottom: 8 }}>{label}</p>
                <p style={{ fontSize: 28, fontWeight: 700, color: C.textPrimary }}>{value}</p>
                {sub && <p style={{ fontSize: 12, color: subColor || "#34D399", marginTop: 4 }}>{sub}</p>}
            </div>
            <div style={{ background: `${iconColor}20`, padding: 10, borderRadius: 10 }}>
                <span style={{ color: iconColor }}>{icon}</span>
            </div>
        </div>
    </div>
);

export default StatCard;
