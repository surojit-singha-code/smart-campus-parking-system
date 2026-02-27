import React from 'react';
import { Shield, UserCheck, User } from 'lucide-react';

const RoleBadge = ({ role }) => {
    const styles = {
        ADMIN: { bg: "rgba(220,38,38,0.1)", text: "#F87171", border: "rgba(220,38,38,0.2)", icon: <Shield size={12} /> },
        PARKING_STAFF: { bg: "rgba(37,99,235,0.1)", text: "#93C5FD", border: "rgba(37,99,235,0.2)", icon: <UserCheck size={12} /> },
        USER: { bg: "rgba(55,65,81,0.8)", text: "#D1D5DB", border: "transparent", icon: <User size={12} /> },
    };
    const s = styles[role] || styles.USER;
    return (
        <span style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}`, padding: "2px 8px", borderRadius: 999, fontSize: 11, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}>
            {s.icon} {role}
        </span>
    );
};

export default RoleBadge;
