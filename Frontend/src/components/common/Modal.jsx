import React from 'react';
import { X } from 'lucide-react';
import { C } from '../../theme';

const Modal = ({ open, onClose, children }) => {
    if (!open) return null;
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="fade-in" onClick={e => e.stopPropagation()} style={{ background: C.card, border: `1px solid #374151`, borderRadius: 16, padding: 24, maxWidth: 420, width: "90%", position: "relative" }}>
                <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: C.textMuted, cursor: "pointer" }}><X size={20} /></button>
                {children}
            </div>
        </div>
    );
};

export default Modal;
