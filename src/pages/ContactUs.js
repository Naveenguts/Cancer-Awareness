import ContactForm from "../components/ContactForm";

export default function ContactUs() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a", fontSize: 36, marginBottom: 18 }}>Contact Us</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 36 }}>
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 20 }}>Office Location</h2>
          <p><strong>Indian Cancer Society</strong></p>
          <p>74, Jerbai Wadia Road<br/>Bhoiwada, Parel<br/>Mumbai - 400012 (India)</p>
          
          <h3 style={{ color: "#6b2b7a", marginTop: 18 }}>Contact Information</h3>
          <p><strong>Phone:</strong> +91-22-2413 9445 / 51</p>
          <p><strong>Email:</strong> info@indiancancersociety.org</p>
          
          <h3 style={{ color: "#6b2b7a", marginTop: 18 }}>Helpline</h3>
          <p><strong>Cancer Helpline:</strong> 1800-22-1951</p>
          <p style={{ color: "#666", fontSize: 14 }}>Available for information and support</p>
        </section>

        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 20 }}>Departments</h2>
          <p><strong>General Inquiries:</strong> info@indiancancersociety.org</p>
          <p><strong>Partnerships:</strong> partnerships@indiancancersociety.org</p>
          <p><strong>Careers:</strong> careers@indiancancersociety.org</p>
          <p><strong>Media:</strong> media@indiancancersociety.org</p>
          
          <h3 style={{ color: "#6b2b7a", marginTop: 18 }}>Business Hours</h3>
          <p>Monday - Friday: 9:00 AM - 6:00 PM IST<br/>Saturday: 10:00 AM - 4:00 PM IST<br/>Sunday: Closed</p>
        </section>
      </div>

      <ContactForm />
    </main>
  );
}
