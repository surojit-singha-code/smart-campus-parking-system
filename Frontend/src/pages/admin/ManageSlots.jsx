import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, Trash2, Edit2 } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import AdminSidebar from '../../components/layout/AdminSidebar';
import Badge from '../../components/common/Badge';
import api from '../../api';

const ManageSlots = ({ navigate }) => {
    const [search, setSearch] = useState("");
    const [slots, setSlots] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [newSlot, setNewSlot] = useState({ number: "", type: "4W" });
    const [editSlot, setEditSlot] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchSlots = async () => {
        try {
            const res = await api.get('/slots');
            setSlots(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchSlots();
    }, []);

    const handleAddSlot = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/slots', newSlot);
            setNewSlot({ number: "", type: "4W" });
            setShowAddModal(false);
            fetchSlots(); // Refresh list
        } catch (err) {
            console.error(err);
            alert("Failed to add slot");
        } finally {
            setLoading(false);
        }
    };

    const handleEditSlot = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put(`/slots/${editSlot._id}`, { number: editSlot.number, type: editSlot.type });
            setShowEditModal(false);
            setEditSlot(null);
            fetchSlots();
        } catch (err) {
            console.error(err);
            alert("Failed to update slot");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteSlot = async (id) => {
        if (!window.confirm("Are you sure you want to delete this slot?")) return;
        try {
            await api.delete(`/slots/${id}`);
            fetchSlots();
        } catch (err) {
            console.error(err);
            alert("Failed to delete slot");
        }
    };
    return (
        <PageWrapper sidebar={<AdminSidebar active="admin-slots" navigate={navigate} />} navTitle="Manage Slots">
            <div className="fade-in">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24 }}>
                    <div>
                        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Parking Slots Management</h1>
                        <p style={{ color: C.textSecondary }}>Add, edit, or remove parking slots in the system</p>
                    </div>
                    <button onClick={() => setShowAddModal(true)} style={{ background: C.primary, color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 600, display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}><Plus size={18} /> Add Slot</button>
                </div>

                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16 }}>
                    <div style={{ padding: "20px 24px", display: "flex", gap: 16, borderBottom: `1px solid ${C.border}` }}>
                        <div style={{ position: "relative", flex: 1, maxWidth: 350 }}>
                            <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                            <input placeholder="Search slots..." value={search} onChange={e => setSearch(e.target.value)}
                                style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "10px 14px 10px 40px", color: C.textPrimary, fontSize: 14 }} />
                        </div>
                        <button style={{ background: "#1F2937", border: `1px solid ${C.border}`, color: C.textSecondary, padding: "0 16px", borderRadius: 8, display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}><Filter size={16} /> Filter</button>
                    </div>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead><tr style={{ background: "rgba(31,41,55,0.3)" }}>
                            {["Slot ID", "Zone", "Type", "Status", "Actions"].map(h => (
                                <th key={h} style={{ padding: "14px 24px", textAlign: "left", fontSize: 12, color: C.textMuted, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                            ))}
                        </tr></thead>
                        <tbody>
                            {slots.filter(s => s.number.toLowerCase().includes(search.toLowerCase())).map(s => (
                                <tr key={s._id} style={{ borderBottom: `1px solid ${C.border}` }}>
                                    <td style={{ padding: "16px 24px", fontWeight: 600 }}>{s.number}</td>
                                    <td style={{ padding: "16px 24px", color: C.textSecondary }}>Zone {s.number[0]}</td>
                                    <td style={{ padding: "16px 24px", color: C.textSecondary }}>{s.type}</td>
                                    <td style={{ padding: "16px 24px" }}>
                                        <Badge status={s.isAvailable ? "AVAILABLE" : "OCCUPIED"} />
                                    </td>
                                    <td style={{ padding: "16px 24px" }}>
                                        <div style={{ display: "flex", gap: 12 }}>
                                            <button onClick={() => { setEditSlot(s); setShowEditModal(true); }} style={{ background: "none", border: "none", color: "#60A5FA", cursor: "pointer" }}><Edit2 size={16} /></button>
                                            <button onClick={() => handleDeleteSlot(s._id)} style={{ background: "none", border: "none", color: "#F87171", cursor: "pointer" }}><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ADD SLOT MODAL */}
            {showAddModal && (
                <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
                    <div style={{ background: C.card, borderRadius: 16, width: "100%", maxWidth: 400, border: `1px solid ${C.border}`, overflow: "hidden" }}>
                        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${C.border}` }}>
                            <h2 style={{ fontSize: 18, fontWeight: 600 }}>Add New Slot</h2>
                        </div>
                        <form onSubmit={handleAddSlot} style={{ padding: 24 }}>
                            <div style={{ marginBottom: 16 }}>
                                <label style={{ display: "block", fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>Slot Number</label>
                                <input required placeholder="e.g. A-01" value={newSlot.number} onChange={e => setNewSlot({ ...newSlot, number: e.target.value.toUpperCase() })}
                                    style={{ width: "100%", padding: "10px 14px", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, color: "#fff" }} />
                            </div>
                            <div style={{ marginBottom: 24 }}>
                                <label style={{ display: "block", fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>Vehicle Type</label>
                                <select value={newSlot.type} onChange={e => setNewSlot({ ...newSlot, type: e.target.value })}
                                    style={{ width: "100%", padding: "10px 14px", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, color: "#fff" }}>
                                    <option value="4W">4-Wheeler (4W)</option>
                                    <option value="2W">2-Wheeler (2W)</option>
                                </select>
                            </div>
                            <div style={{ display: "flex", gap: 12 }}>
                                <button type="button" onClick={() => setShowAddModal(false)} style={{ flex: 1, padding: "10px 0", background: "transparent", border: `1px solid ${C.border}`, borderRadius: 8, color: C.textPrimary, cursor: "pointer", fontWeight: 500 }}>Cancel</button>
                                <button type="submit" disabled={loading} style={{ flex: 1, padding: "10px 0", background: C.primary, border: "none", borderRadius: 8, color: "#fff", cursor: "pointer", fontWeight: 600 }}>{loading ? 'Adding...' : 'Add Slot'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* EDIT SLOT MODAL */}
            {showEditModal && editSlot && (
                <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
                    <div style={{ background: C.card, borderRadius: 16, width: "100%", maxWidth: 400, border: `1px solid ${C.border}`, overflow: "hidden" }}>
                        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${C.border}` }}>
                            <h2 style={{ fontSize: 18, fontWeight: 600 }}>Edit Slot</h2>
                        </div>
                        <form onSubmit={handleEditSlot} style={{ padding: 24 }}>
                            <div style={{ marginBottom: 16 }}>
                                <label style={{ display: "block", fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>Slot Number</label>
                                <input required placeholder="e.g. A-01" value={editSlot.number} onChange={e => setEditSlot({ ...editSlot, number: e.target.value.toUpperCase() })}
                                    style={{ width: "100%", padding: "10px 14px", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, color: "#fff" }} />
                            </div>
                            <div style={{ marginBottom: 24 }}>
                                <label style={{ display: "block", fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>Vehicle Type</label>
                                <select value={editSlot.type} onChange={e => setEditSlot({ ...editSlot, type: e.target.value })}
                                    style={{ width: "100%", padding: "10px 14px", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, color: "#fff" }}>
                                    <option value="4W">4-Wheeler (4W)</option>
                                    <option value="2W">2-Wheeler (2W)</option>
                                </select>
                            </div>
                            <div style={{ display: "flex", gap: 12 }}>
                                <button type="button" onClick={() => { setShowEditModal(false); setEditSlot(null); }} style={{ flex: 1, padding: "10px 0", background: "transparent", border: `1px solid ${C.border}`, borderRadius: 8, color: C.textPrimary, cursor: "pointer", fontWeight: 500 }}>Cancel</button>
                                <button type="submit" disabled={loading} style={{ flex: 1, padding: "10px 0", background: C.primary, border: "none", borderRadius: 8, color: "#fff", cursor: "pointer", fontWeight: 600 }}>{loading ? 'Saving...' : 'Save Changes'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </PageWrapper>
    );
};

export default ManageSlots;
