import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SocialFloat from "./components/SocialFloat";
import Home from "./pages/Home";
import About from "./pages/About";
import CancerInfo from "./pages/CancerInfo";
import Partner from "./pages/Partner";
import WhatsNew from "./pages/WhatsNew";
import Gallery from "./pages/Gallery";
import Careers from "./pages/Careers";
import Events from "./pages/Events";
import ContactUs from "./pages/ContactUs";
import Screening from "./pages/Screening";
import CancerCure from "./pages/CancerCure";
import Survivorship from "./pages/Survivorship";
import Donate from "./pages/Donate";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cancer-info" element={<CancerInfo />} />
        <Route path="/partner" element={<Partner />} />
        <Route path="/whats-new" element={<WhatsNew />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/screening" element={<Screening />} />
        <Route path="/cancer-cure" element={<CancerCure />} />
        <Route path="/survivorship" element={<Survivorship />} />
        <Route path="/donate" element={<Donate />} />
      </Routes>

      <SocialFloat />

      <footer style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)", color: "#fff", padding: "48px 18px 24px", marginTop: 60, borderTop: "1px solid #444" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32, marginBottom: 40 }}>
            {/* About Section */}
            <div>
              <h4 style={{ color: "#e8852f", fontSize: 14, fontWeight: 700, marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>About ICS</h4>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                <li style={{ marginBottom: 8 }}><a href="/about" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>About Us</a></li>
                <li style={{ marginBottom: 8 }}><a href="/whats-new" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>News & Updates</a></li>
                <li style={{ marginBottom: 8 }}><a href="/careers" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Careers</a></li>
                <li><a href="/partner" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Partner With Us</a></li>
              </ul>
            </div>

            {/* Programs Section */}
            <div>
              <h4 style={{ color: "#e8852f", fontSize: 14, fontWeight: 700, marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>Programs</h4>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                <li style={{ marginBottom: 8 }}><a href="/screening" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Screening</a></li>
                <li style={{ marginBottom: 8 }}><a href="/cancer-cure" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Treatment</a></li>
                <li style={{ marginBottom: 8 }}><a href="/survivorship" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Survivorship</a></li>
                <li><a href="/gallery" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Gallery</a></li>
              </ul>
            </div>

            {/* Support Section */}
            <div>
              <h4 style={{ color: "#e8852f", fontSize: 14, fontWeight: 700, marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>Support</h4>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                <li style={{ marginBottom: 8 }}><a href="/events" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Events</a></li>
                <li style={{ marginBottom: 8 }}><a href="/contact" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Contact</a></li>
                <li style={{ marginBottom: 8 }}><a href="/donate" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Donate</a></li>
                <li><a href="tel:1800-22-1951" style={{ color: "#ccc", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "pointer" }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#ccc"}>Helpline</a></li>
              </ul>
            </div>

            {/* Contact Section */}
            <div>
              <h4 style={{ color: "#e8852f", fontSize: 14, fontWeight: 700, marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>Contact</h4>
              <p style={{ margin: "0 0 8px 0", fontSize: 13, color: "#ccc" }}>
                <strong style={{ color: "#fff" }}>Helpline:</strong><br />
                1800-22-1951
              </p>
              <p style={{ margin: "0 0 8px 0", fontSize: 13, color: "#ccc" }}>
                <strong style={{ color: "#fff" }}>Email:</strong><br />
                info@indiancancersociety.org
              </p>
            </div>
          </div>

          {/* Divider */}
          <div style={{ borderTop: "1px solid #444", paddingTop: 20, marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ fontSize: 13, color: "#999" }}>
              © {new Date().getFullYear()} <strong style={{ color: "#e8852f" }}>Indian Cancer Society</strong>. All rights reserved.
            </div>
            <div style={{ display: "flex", gap: 16, fontSize: 12 }}>
              <button onClick={() => alert("Privacy Policy")} style={{ background: "none", border: "none", color: "#999", textDecoration: "none", cursor: "pointer", transition: "color 0.3s", padding: 0 }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#999"}>Privacy Policy</button>
              <button onClick={() => alert("Terms of Service")} style={{ background: "none", border: "none", color: "#999", textDecoration: "none", cursor: "pointer", transition: "color 0.3s", padding: 0 }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#999"}>Terms of Service</button>
              <button onClick={() => alert("Sitemap")} style={{ background: "none", border: "none", color: "#999", textDecoration: "none", cursor: "pointer", transition: "color 0.3s", padding: 0 }} onMouseEnter={(e) => e.target.style.color = "#e8852f"} onMouseLeave={(e) => e.target.style.color = "#999"}>Sitemap</button>
            </div>
          </div>
        </div>
      </footer>
    </BrowserRouter>
  );
}

export default App;
