import React, { useState } from 'react';
import { Search, Users, User, UserCheck, Shield, Eye, UserX } from 'lucide-react';
import { C } from '../../theme';
import PageWrapper from '../../components/layout/PageWrapper';
import AdminSidebar from '../../components/layout/AdminSidebar';
import StatCard from '../../components/common/StatCard';
import RoleBadge from '../../components/common/RoleBadge';
import Modal from '../../components/common/Modal';
import GrayButton from '../../components/common/GrayButton';

const UserManagement = ({ navigate }) => {
    const [deactivateModal, setDeactivateModal] = useState(null);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const users = [
        { id: 1, name: "Super Admin", email: "admin@parksmart.com", role: "ADMIN", status: "Active", joined: "01 Jan 2025" },
        { id: 2, name: "Ravi Staff", email: "ravi@parksmart.com", role: "PARKING_STAFF", status: "Active", joined: "05 Jan 2025" },
        { id: 3, name: "Priya Sharma", email: "priya@univ.edu", role: "USER", status: "Active", joined: "10 Jan 2025" },
        { id: 4, name: "Rahul Verma", email: "rahul@univ.edu", role: "USER", status: "Active", joined: "11 Jan 2025" },
        { id: 5, name: "Neha Staff", email: "neha@parksmart.com", role: "PARKING_STAFF", status: "Inactive", joined: "12 Jan 2025" },
        { id: 6, name: "Sneha Patel", email: "sneha@univ.edu", role: "USER", status: "Inactive", joined: "13 Jan 2025" },
    ];
    const bgColors = ["#4F46E5", "#7C3AED", "#059669", "#D97706", "#DC2626", "#2563EB"];
    const filtered = users.filter(u => (roleFilter === "All" || u.role === roleFilter) && (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())));
    return (
        <PageWrapper sidebar={<AdminSidebar active="admin-users" navigate={navigate} />} navTitle="User Management">
            <div className="fade-in">
                <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20 }}>User Management</h1>
                {/* STATS */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
                    <StatCard icon={<Users size={18} />} iconColor={C.primary} label="Total Users" value={users.length} />
                    <StatCard icon={<User size={18} />} iconColor="#22C55E" label="Active" value={users.filter(u => u.status === "Active").length} />
                    <StatCard icon={<UserCheck size={18} />} iconColor="#2563EB" label="Staff" value={users.filter(u => u.role === "PARKING_STAFF").length} />
                    <StatCard icon={<Shield size={18} />} iconColor="#EF4444" label="Admins" value={users.filter(u => u.role === "ADMIN").length} />
                </div>
                {/* FILTER */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, marginBottom: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <div style={{ position: "relative", flex: 1 }}>
                        <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                        <input placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "9px 12px 9px 34px", color: C.textPrimary, fontSize: 13 }} />
                    </div>
                    <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "9px 12px", color: C.textSecondary, fontSize: 13 }}>
                        <option value="All">All Roles</option>
                        <option value="USER">USER</option>
                        <option value="PARKING_STAFF">PARKING_STAFF</option>
                        <option value="ADMIN">ADMIN</option>
                    </select>
                    <select style={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "9px 12px", color: C.textSecondary, fontSize: 13 }}>
                        <option>All Status</option><option>Active</option><option>Inactive</option>
                    </select>
                </div>
                {/* TABLE */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20 }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ borderBottom: `1px solid ${C.border}`, background: "rgba(31,41,55,0.5)" }}>
                                {["User", "Email", "Role", "Status", "Joined", "Actions"].map(h => (
                                    <th key={h} style={{ padding: "12px 18px", textAlign: "left", fontSize: 11, color: C.textMuted, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((u, i) => (
                                <tr key={u.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                                    <td style={{ padding: "14px 18px" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                            <div style={{ width: 36, height: 36, borderRadius: "50%", background: bgColors[i % bgColors.length], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>
                                                {u.name.split(" ").map(n => n[0]).join("")}
                                            </div>
                                            <span style={{ fontWeight: 500 }}>{u.name}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: "14px 18px", color: C.textSecondary, fontSize: 13 }}>{u.email}</td>
                                    <td style={{ padding: "14px 18px" }}><RoleBadge role={u.role} /></td>
                                    <td style={{ padding: "14px 18px" }}>
                                        <span style={{ background: u.status === "Active" ? "rgba(5,150,105,0.1)" : "rgba(55,65,81,0.8)", color: u.status === "Active" ? "#6EE7B7" : "#6B7280", borderRadius: 999, padding: "3px 10px", fontSize: 12, fontWeight: 500 }}>{u.status}</span>
                                    </td>
                                    <td style={{ padding: "14px 18px", color: C.textMuted, fontSize: 12 }}>{u.joined}</td>
                                    <td style={{ padding: "14px 18px", display: "flex", gap: 8 }}>
                                        <button style={{ background: "none", border: "none", color: "#818CF8", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 3 }}><Eye size={13} /> View</button>
                                        <button onClick={() => setDeactivateModal(u)} style={{ background: "none", border: "none", color: "#FBBF24", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 3 }}><UserX size={13} /> Toggle</button>
                                        <button style={{ background: "none", border: "none", color: "#F87171", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 3 }}><Shield size={13} /> Role</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* DEACTIVATE MODAL */}
            <Modal open={!!deactivateModal} onClose={() => setDeactivateModal(null)}>
                <div style={{ textAlign: "center" }}>
                    <UserX size={48} style={{ color: "#FBBF24", margin: "0 auto 16px" }} />
                    <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Deactivate {deactivateModal?.name}?</h3>
                    <p style={{ color: C.textSecondary, marginBottom: 24 }}>This user will not be able to login.</p>
                    <div style={{ display: "flex", gap: 10 }}>
                        <GrayButton onClick={() => setDeactivateModal(null)} style={{ flex: 1 }}>Cancel</GrayButton>
                        <button onClick={() => setDeactivateModal(null)} style={{ flex: 1, padding: "12px", borderRadius: 8, background: "#D97706", border: "none", color: "#fff", cursor: "pointer", fontWeight: 600 }}>Yes, Deactivate</button>
                    </div>
                </div>
            </Modal>
        </PageWrapper>
    );
};

export default UserManagement;
