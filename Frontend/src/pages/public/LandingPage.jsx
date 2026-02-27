import React from 'react';
import { ParkingSquare, CheckCircle, Car, User, Search } from 'lucide-react';
import { C } from '../../theme';

const LandingPage = ({ navigate }) => (
    <div style={{ background: C.bg, minHeight: "100vh" }}>
        {/* NAVBAR */}
        <nav style={{ position: "sticky", top: 0, background: "rgba(10,15,30,0.8)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.border}`, zIndex: 100, padding: "0 40px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <ParkingSquare size={28} style={{ color: C.primary }} />
                <span style={{ fontSize: 20, fontWeight: 800 }} className="gradient-text">ParkSmart</span>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => navigate("login")} style={{ padding: "8px 20px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "#fff", cursor: "pointer", fontWeight: 500, fontSize: 14 }}>Login</button>
                <button onClick={() => navigate("register")} className="gradient-btn" style={{ padding: "8px 20px", borderRadius: 8, color: "#fff", fontWeight: 500, fontSize: 14 }}>Register</button>
            </div>
        </nav>

        {/* HERO */}
        <div className="grid-bg" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "10%", right: "5%", width: 400, height: 400, background: "rgba(79,70,229,0.12)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 350, height: 350, background: "rgba(124,58,237,0.1)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none" }} />
            <div className="fade-in" style={{ textAlign: "center", maxWidth: 700, padding: "0 20px", zIndex: 1 }}>
                <span style={{ display: "inline-block", background: "rgba(79,70,229,0.1)", border: "1px solid rgba(79,70,229,0.2)", color: "#818CF8", borderRadius: 999, padding: "6px 16px", fontSize: 13, fontWeight: 500, marginBottom: 24 }}>University Parking Solution</span>
                <h1 style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1, marginBottom: 20, color: C.textPrimary }}>
                    Smart Parking for<br />
                    <span className="gradient-text">Smarter Campus</span>
                </h1>
                <p style={{ fontSize: 18, color: C.textSecondary, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.7 }}>Digitize your campus parking. Book slots, track vehicles, and manage revenue — all in one place.</p>
                <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 28 }}>
                    <button onClick={() => navigate("slots")} className="gradient-btn" style={{ padding: "14px 32px", borderRadius: 10, color: "#fff", fontWeight: 600, fontSize: 16, display: "flex", alignItems: "center", gap: 8 }}>
                        <ParkingSquare size={20} /> Book a Slot
                    </button>
                    <button style={{ padding: "14px 32px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 16 }}>Learn More</button>
                </div>
                <p style={{ color: C.textMuted, fontSize: 14 }}>120 Slots Available &nbsp;•&nbsp; 3 Zones &nbsp;•&nbsp; Real-time Updates</p>
            </div>
        </div>

        {/* FEATURES */}
        <div style={{ padding: "80px 40px", background: "rgba(17,24,39,0.5)" }}>
            <h2 style={{ textAlign: "center", fontSize: 36, fontWeight: 700, marginBottom: 12 }}>Everything You Need</h2>
            <p style={{ textAlign: "center", color: C.textSecondary, marginBottom: 48, fontSize: 16 }}>Complete parking management solution for your campus</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, maxWidth: 1100, margin: "0 auto" }}>
                {[
                    { icon: <ParkingSquare size={28} />, color: C.primary, title: "Smart Slot Booking", desc: "Book available slots instantly. Real-time availability updates." },
                    { icon: <CheckCircle size={28} />, color: C.accent, title: "Easy Check-in & Check-out", desc: "Staff managed check-in process. Automated time tracking." },
                    { icon: <CheckCircle size={28} />, color: "#059669", title: "Automated Billing", desc: "Accurate time-based billing. Minimum one hour charge applied." },
                ].map((f, i) => (
                    <div key={i} className="card-hover" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 28 }}>
                        <div style={{ width: 52, height: 52, borderRadius: 12, background: `${f.color}20`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: f.color }}>{f.icon}</div>
                        <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 10 }}>{f.title}</h3>
                        <p style={{ color: C.textSecondary, fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* HOW IT WORKS */}
        <div style={{ padding: "80px 40px" }}>
            <h2 style={{ textAlign: "center", fontSize: 36, fontWeight: 700, marginBottom: 48 }}>How It Works</h2>
            <div style={{ display: "flex", justifyContent: "center", gap: 0, maxWidth: 900, margin: "0 auto", alignItems: "flex-start" }}>
                {[
                    { num: 1, icon: <User size={24} />, title: "Register & Login", desc: "Create your account" },
                    { num: 2, icon: <Search size={24} />, title: "Find Available Slot", desc: "Browse parking slots" },
                    { num: 3, icon: <Car size={24} />, title: "Book Your Slot", desc: "Confirm your booking" },
                    { num: 4, icon: <CheckCircle size={24} />, title: "Check-in & Park", desc: "Staff confirms arrival" },
                ].map((step, i) => (
                    <div key={i} style={{ flex: 1, textAlign: "center", position: "relative" }}>
                        {i < 3 && <div style={{ position: "absolute", top: 24, left: "50%", right: "-50%", height: 2, borderTop: "2px dashed rgba(79,70,229,0.3)", zIndex: 0 }} />}
                        <div style={{ position: "relative", zIndex: 1 }}>
                            <div style={{ width: 48, height: 48, borderRadius: "50%", background: C.grad, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontWeight: 800, fontSize: 18 }}>{step.num}</div>
                            <div style={{ color: "#818CF8", marginBottom: 8 }}>{step.icon}</div>
                            <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{step.title}</h4>
                            <p style={{ color: C.textSecondary, fontSize: 13 }}>{step.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* PRICING */}
        <div style={{ padding: "80px 40px", background: "rgba(17,24,39,0.5)" }}>
            <h2 style={{ textAlign: "center", fontSize: 36, fontWeight: 700, marginBottom: 48 }}>Simple Pricing</h2>
            <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
                {[
                    { icon: <Car size={32} />, label: "TWO WHEELER", price: "₹20", color: C.primary, glow: false },
                    { icon: <Car size={32} />, label: "FOUR WHEELER", price: "₹50", color: C.accent, glow: true },
                ].map((p, i) => (
                    <div key={i} style={{ background: C.card, border: `1px solid ${p.glow ? "rgba(124,58,237,0.5)" : C.border}`, borderRadius: 20, padding: 40, minWidth: 280, textAlign: "center", boxShadow: p.glow ? "0 0 40px rgba(124,58,237,0.15)" : "none" }}>
                        <div style={{ color: p.color, marginBottom: 16 }}>{p.icon}</div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: C.textMuted, letterSpacing: "0.1em", marginBottom: 8 }}>{p.label}</p>
                        <p style={{ fontSize: 48, fontWeight: 800, color: C.textPrimary, marginBottom: 4 }}>{p.price}<span style={{ fontSize: 18, fontWeight: 400, color: C.textMuted }}> / hour</span></p>
                        <p style={{ color: C.textMuted, fontSize: 13, marginBottom: 24 }}>Minimum 1 hour charge</p>
                        {["Real-time booking", "Easy check-in", "Automated billing"].map(f => (
                            <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, justifyContent: "center" }}>
                                <CheckCircle size={14} style={{ color: "#059669" }} /><span style={{ color: C.textSecondary, fontSize: 14 }}>{f}</span>
                            </div>
                        ))}
                        <button onClick={() => navigate("register")} className="gradient-btn" style={{ marginTop: 24, padding: "10px 28px", borderRadius: 8, color: "#fff", fontWeight: 600, fontSize: 14 }}>Book Now</button>
                    </div>
                ))}
            </div>
            <p style={{ textAlign: "center", color: C.textMuted, fontSize: 13, marginTop: 20 }}>Prices set by university administration</p>
        </div>

        {/* FOOTER */}
        <footer style={{ background: C.bg, borderTop: `1px solid ${C.border}`, padding: "40px 40px 20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32, maxWidth: 1100, margin: "0 auto 32px" }}>
                <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                        <ParkingSquare size={20} style={{ color: C.primary }} />
                        <span style={{ fontWeight: 700, fontSize: 16 }} className="gradient-text">ParkSmart</span>
                    </div>
                    <p style={{ color: C.textMuted, fontSize: 13, lineHeight: 1.7 }}>Smart campus parking management system for universities.</p>
                </div>
                <div style={{ textAlign: "center" }}>
                    <p style={{ fontWeight: 600, marginBottom: 12, color: C.textSecondary }}>Quick Links</p>
                    {["Login", "Register"].map(l => (
                        <button key={l} onClick={() => navigate(l.toLowerCase())} style={{ display: "block", margin: "0 auto 8px", background: "none", border: "none", color: C.textMuted, cursor: "pointer", fontSize: 13 }}>{l}</button>
                    ))}
                </div>
                <div style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: 600, marginBottom: 8, color: C.textSecondary }}>Smart Campus Parking System</p>
                    <p style={{ color: C.textMuted, fontSize: 13 }}>University Administration</p>
                </div>
            </div>
            <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 16, textAlign: "center" }}>
                <p style={{ color: C.textMuted, fontSize: 12 }}>© 2025 ParkSmart. All rights reserved.</p>
            </div>
        </footer>
    </div>
);

export default LandingPage;
