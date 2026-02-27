import React from 'react';
import { C } from '../../theme';

const Input = ({ icon, rightIcon, label, ...props }) => (
    <div style={{ marginBottom: 16 }}>
        {label && <label style={{ display: "block", fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>{label}</label>}
        <div style={{ position: "relative" }}>
            {icon && <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: C.textMuted }}>{icon}</span>}
            <input style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: `12px ${rightIcon ? 44 : 14}px 12px ${icon ? 44 : 14}px`, color: C.textPrimary, fontSize: 14, transition: "all 0.2s" }} {...props} />
            {rightIcon && <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: C.textMuted, cursor: "pointer" }}>{rightIcon}</span>}
        </div>
    </div>
);

export default Input;
