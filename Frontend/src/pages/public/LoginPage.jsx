import React, { useState } from 'react';
import { ParkingSquare, CheckCircle, AlertCircle, Mail, Lock, Eye, LogIn } from 'lucide-react';
import { C } from '../../theme';
import Input from '../../components/common/Input';
import GradientButton from '../../components/common/GradientButton';

import api from '../../api';

const LoginPage = ({ navigate }) => {
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({ email: "", password: "" });

    const handleLogin = async () => {
        if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
        setLoading(true); setError("");
        try {
            const { data } = await api.post('/auth/login', form);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));

            if (data.role === 'ADMIN') navigate("admin-dashboard");
            else if (data.role === 'STAFF') navigate("staff-dashboard");
            else navigate("dashboard");
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            {/* LEFT */}
            <div style={{ flex: 1, background: "linear-gradient(135deg, #0A0F1E, #1a1040)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "20%", right: "10%", width: 300, height: 300, background: "rgba(79,70,229,0.15)", borderRadius: "50%", filter: "blur(60px)" }} />
                <div style={{ position: "absolute", bottom: "20%", left: "10%", width: 250, height: 250, background: "rgba(124,58,237,0.12)", borderRadius: "50%", filter: "blur(60px)" }} />
                <div className="fade-in" style={{ textAlign: "center", zIndex: 1, margin: "auto" }}>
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
                    <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Welcome Back</h2>
                    <p style={{ color: C.textSecondary, fontSize: 14, marginBottom: 28 }}>Sign in to your account</p>
                    {error && (
                        <div style={{ background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.2)", borderRadius: 8, padding: "10px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                            <AlertCircle size={16} style={{ color: "#F87171" }} /><span style={{ color: "#F87171", fontSize: 13 }}>{error}</span>
                        </div>
                    )}
                    <Input label="Email Address" icon={<Mail size={16} />} type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    <Input label="Password" icon={<Lock size={16} />} type={showPass ? "text" : "password"} placeholder="Enter your password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} rightIcon={<span onClick={() => setShowPass(!showPass)}><Eye size={16} /></span>} />
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, fontSize: 13 }}>
                        <label style={{ display: "flex", alignItems: "center", gap: 6, color: C.textSecondary, cursor: "pointer" }}>
                            <input type="checkbox" style={{ accentColor: C.primary }} /> Remember me
                        </label>
                        <span style={{ color: "#818CF8", cursor: "pointer" }}>Forgot password?</span>
                    </div>
                    <GradientButton loading={loading} onClick={handleLogin}><LogIn size={16} /> Sign In</GradientButton>
                    <div style={{ textAlign: "center", margin: "20px 0", display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ flex: 1, height: 1, background: C.border }} /><span style={{ color: C.textMuted, fontSize: 12 }}>or</span><div style={{ flex: 1, height: 1, background: C.border }} />
                    </div>
                    <div style={{ background: "rgba(31,41,55,0.5)", border: `1px solid ${C.border}`, borderRadius: 10, padding: 16, marginBottom: 20 }}>
                        <p style={{ color: C.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 10 }}>Demo Accounts</p>
                        {[
                            { role: "Admin", email: "admin@parksmart.com" },
                            { role: "Staff", email: "staff@parksmart.com" },
                            { role: "User", email: "user@parksmart.com" },
                        ].map(d => (
                            <div key={d.role} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                                <span style={{ color: C.textMuted }}>{d.role}:</span>
                                <span style={{ color: C.textSecondary, fontFamily: "monospace" }}>{d.email}</span>
                            </div>
                        ))}
                    </div>
                    <p style={{ textAlign: "center", fontSize: 13, color: C.textMuted }}>Don't have an account? <span style={{ color: "#818CF8", cursor: "pointer" }} onClick={() => navigate("register")}>Register here</span></p>
                </div>
            </div>
        </div >
    );
};

export default LoginPage;
