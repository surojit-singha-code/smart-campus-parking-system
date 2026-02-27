import React from 'react';
import { STATUS_STYLES } from '../../theme';

const Badge = ({ status }) => {
    const s = STATUS_STYLES[status] || STATUS_STYLES.CANCELLED;
    return (
        <span style={{ background: s.bg, color: s.text, padding: "2px 10px", borderRadius: 999, fontSize: 12, fontWeight: 600 }}>
            {status}
        </span>
    );
};

export default Badge;
