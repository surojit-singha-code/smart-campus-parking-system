import React, { useState } from 'react';
import { ParkingSquare, CheckCircle, User, Mail, Lock, Eye, XCircle, AlertCircle } from 'lucide-react';
import { C } from '../../theme';
import Input from '../../components/common/Input';
import GradientButton from '../../components/common/GradientButton';

import api from '../../api';

const RegisterPage = ({ navigate }) => {
    const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(""); // Add error state

    const getStrength = (p) => {
        if (!p) return 0;
        let s = 0;
        if (p.length >= 8) s++;
        if (/[A-Z]/.test(p)) s++;
        if (/[0-9]/.test(p)) s++;
        if (/[^A-Za-z0-9]/.test(p)) s++;
        return s;
    };
    const strengthColors = ["#EF4444", "#F97316", "#EAB308", "#22C55E"];
    const strength = getStrength(form.password);
    const passwordMatch = form.confirm && form.password === form.confirm;

    const handleRegister = async () => {
        if (!form.name || !form.email || !form.password) { setError("Please fill in all fields."); return; }
        if (!passwordMatch) { setError("Passwords do not match."); return; }
        setLoading(true); setError("");
        try {
            const { data } = await api.post('/auth/register', {
                name: form.name, email: form.email, password: form.password, role: 'USER'
            });
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));
            navigate("dashboard");
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            {/* LEFT — same as login */}
            <div style={{ flex: 1, background: "linear-gradient(135deg, #0A0F1E, #1a1040)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "20%", right: "10%", width: 300, height: 300, background: "rgba(79,70,229,0.15)", borderRadius: "50%", filter: "blur(60px)" }} />
                <div style={{ zIndex: 1, textAlign: "center" }}>
                    <div style={{ width: 80, height: 80, borderRadius: 20, background: "rgba(79,70,229,0.2)", border: "1px solid rgba(79,70,229,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: "0 0 40px rgba(79,70,229,0.3)" }}>
                        <ParkingSquare size={40} style={{ color: C.primary }} />
                    </div>
                    <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }} className="gradient-text">ParkSmart</h1>
                    <p style={{ color: C.textSecondary, fontSize: 15, marginBottom: 32 }}>Your Smart Campus Parking Solution</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
                        {["Instant Slot Booking", "Real-time Availability", "Automated Billing"].map(f => (
                            <div key={f} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 999, padding: "8px 20px", fontSize: 13, color: C.textSecondary }}>
                                <CheckCircle size={13} style={{ display: "inline", marginRight: 6, color: "#059669" }} />{f}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* RIGHT */}
            <div style={{ flex: 1, background: C.card, display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
                <div className="fade-in" style={{ background: "#0F172A", border: `1px solid ${C.border}`, borderRadius: 20, padding: 40, width: "100%", maxWidth: 420 }}>
                    <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Create Account</h2>
                    <p style={{ color: C.textSecondary, fontSize: 14, marginBottom: 28 }}>Join ParkSmart today</p>
                    {error && (
                        <div style={{ background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.2)", borderRadius: 8, padding: "10px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                            <AlertCircle size={16} style={{ color: "#F87171" }} /><span style={{ color: "#F87171", fontSize: 13 }}>{error}</span>
                        </div>
                    )}
                    <Input label="Full Name" icon={<User size={16} />} placeholder="Enter your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    <Input label="Email Address" icon={<Mail size={16} />} type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>Password</label>
                        <div style={{ position: "relative" }}>
                            <Lock size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                            <input type={showPass ? "text" : "password"} placeholder="Min 8 characters" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                                style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "12px 44px", color: C.textPrimary, fontSize: 14 }} />
                            <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: C.textMuted }} onClick={() => setShowPass(!showPass)}><Eye size={16} /></span>
                        </div>
                        {form.password && (
                            <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                                {[0, 1, 2, 3].map(i => (
                                    <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i < strength ? strengthColors[strength - 1] : C.border, transition: "all 0.3s" }} />
                                ))}
                            </div>
                        )}
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", fontSize: 13, color: C.textSecondary, marginBottom: 6 }}>Confirm Password</label>
                        <div style={{ position: "relative" }}>
                            <Lock size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: C.textMuted }} />
                            <input type="password" placeholder="Confirm your password" value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })}
                                style={{ width: "100%", background: "#1F2937", border: "1px solid #374151", borderRadius: 8, padding: "12px 44px", color: C.textPrimary, fontSize: 14 }} />
                            {form.confirm && <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)" }}>
                                {passwordMatch ? <CheckCircle size={16} style={{ color: "#22C55E" }} /> : <XCircle size={16} style={{ color: "#EF4444" }} />}
                            </span>}
                        </div>
                    </div>
                    <div style={{ background: "#1F2937", borderRadius: 8, padding: 12, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                        <AlertCircle size={14} style={{ color: C.textMuted }} /><span style={{ color: C.textMuted, fontSize: 12 }}>You will be registered as: Student/User. Admin and Staff accounts are created by Admin.</span>
                    </div>
                    <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.textSecondary, marginBottom: 20, cursor: "pointer" }}>
                        <input type="checkbox" style={{ accentColor: C.primary }} />
                        I agree to the <span style={{ color: "#818CF8" }}>Terms of Service</span>
                    </label>
                    <GradientButton loading={loading} onClick={handleRegister}><User size={16} /> Create Account</GradientButton>
                    <p style={{ textAlign: "center", fontSize: 13, color: C.textMuted, marginTop: 20 }}>Already have an account? <span style={{ color: "#818CF8", cursor: "pointer" }} onClick={() => navigate("login")}>Sign in</span></p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
