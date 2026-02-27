import React from 'react';
import { C } from '../../theme';

const GrayButton = ({ children, style, ...props }) => (
    <button style={{ width: "100%", padding: "12px 24px", borderRadius: 8, background: "#1F2937", border: "1px solid #374151", color: C.textSecondary, fontWeight: 600, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.2s", ...style }} {...props}>
        {children}
    </button>
);

export default GrayButton;
