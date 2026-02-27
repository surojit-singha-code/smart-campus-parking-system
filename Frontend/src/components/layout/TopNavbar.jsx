import React from 'react';
import { Bell } from 'lucide-react';
import { C } from '../../theme';

const TopNavbar = ({ title, initials = "PS" }) => (
    <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", position: "sticky", top: 0, zIndex: 5 }}>
        <span style={{ fontWeight: 600, color: C.textPrimary, fontSize: 16 }}>{title}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button style={{ background: "none", border: "none", color: C.textMuted, cursor: "pointer" }}><Bell size={20} /></button>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>{initials}</div>
        </div>
    </div>
);

export default TopNavbar;
