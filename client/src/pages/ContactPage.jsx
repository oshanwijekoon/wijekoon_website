import React from 'react';
import { FaPhone, FaUser, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const ContactPage = () => {
    return (
        <div className="container fade-in">
            <h1 className="section-title" style={{ textAlign: "center", marginBottom: "3rem" }}>Contact Us</h1>

            <div className="contact-container" style={{
                maxWidth: "800px",
                margin: "0 auto",
                backgroundColor: "var(--surface-color)",
                padding: "3rem",
                borderRadius: "var(--radius)",
                boxShadow: "var(--shadow)"
            }}>
                <div style={{ display: "grid", gap: "2rem" }}>

                    <div className="contact-item" style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                        <div style={{
                            backgroundColor: "rgba(99, 102, 241, 0.1)",
                            padding: "1rem",
                            borderRadius: "50%",
                            color: "var(--primary-color)"
                        }}>
                            <FaUser size={24} />
                        </div>
                        <div>
                            <h3 style={{ color: "var(--text-secondary)", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>Owner Name</h3>
                            <p style={{ fontSize: "1.2rem", fontWeight: "600" }}>Oshan Akila Wijekoon</p>
                        </div>
                    </div>

                    <div className="contact-item" style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                        <div style={{
                            backgroundColor: "rgba(99, 102, 241, 0.1)",
                            padding: "1rem",
                            borderRadius: "50%",
                            color: "var(--primary-color)"
                        }}>
                            <FaPhone size={24} />
                        </div>
                        <div>
                            <h3 style={{ color: "var(--text-secondary)", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>Mobile Number</h3>
                            <a href="tel:0713745565" style={{ fontSize: "1.2rem", fontWeight: "600", textDecoration: "none", color: "var(--text-primary)" }}>071 374 5565</a>
                        </div>
                    </div>

                    <div className="contact-item" style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                        <div style={{
                            backgroundColor: "rgba(99, 102, 241, 0.1)",
                            padding: "1rem",
                            borderRadius: "50%",
                            color: "var(--primary-color)"
                        }}>
                            <FaEnvelope size={24} />
                        </div>
                        <div>
                            <h3 style={{ color: "var(--text-secondary)", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>Email</h3>
                            <p style={{ fontSize: "1.2rem", fontWeight: "600" }}>info@wijekoonaccessories.com</p>
                        </div>
                    </div>

                    <div className="contact-item" style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                        <div style={{
                            backgroundColor: "rgba(99, 102, 241, 0.1)",
                            padding: "1rem",
                            borderRadius: "50%",
                            color: "var(--primary-color)"
                        }}>
                            <FaMapMarkerAlt size={24} />
                        </div>
                        <div>
                            <h3 style={{ color: "var(--text-secondary)", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>Location</h3>
                            <p style={{ fontSize: "1.2rem", fontWeight: "600" }}>Colombo, Sri Lanka</p>
                        </div>
                    </div>

                </div>

                <div style={{ marginTop: "3rem", padding: "2rem", backgroundColor: "rgba(255, 255, 255, 0.03)", borderRadius: "var(--radius)" }}>
                    <h3 style={{ marginBottom: "1rem" }}>Send us a message</h3>
                    <form onClick={(e) => e.preventDefault()} style={{ display: "grid", gap: "1rem" }}>
                        <input type="text" placeholder="Your Name" style={{ padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "white" }} />
                        <input type="email" placeholder="Your Email" style={{ padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "white" }} />
                        <textarea rows="4" placeholder="Message" style={{ padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "white" }}></textarea>
                        <button className="btn btn-primary">Send Message</button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default ContactPage;
