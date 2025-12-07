export default function About() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a", fontSize: 36, marginBottom: 18 }}>About Us</h1>
      
      <section style={{ background: "#fff", padding: 24, borderRadius: 8, marginBottom: 24, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
        <h2 style={{ color: "#6b2b7a", fontSize: 24 }}>Indian Cancer Society</h2>
        <p style={{ color: "#444", fontSize: 16, lineHeight: 1.6 }}>
          The Indian Cancer Society (ICS) is a pioneer non-profit organization dedicated to cancer control and prevention in India. 
          Since its inception, ICS has been working tirelessly to reduce the burden of cancer through awareness, education, research, and patient support.
        </p>
        
        <h3 style={{ color: "#6b2b7a", marginTop: 18 }}>Our Mission</h3>
        <p style={{ color: "#444", fontSize: 16, lineHeight: 1.6 }}>
          To promote and develop cancer awareness, early detection, prevention, and rehabilitation of cancer patients while fostering research and education.
        </p>

        <h3 style={{ color: "#6b2b7a", marginTop: 18 }}>Our Vision</h3>
        <p style={{ color: "#444", fontSize: 16, lineHeight: 1.6 }}>
          A cancer-free India where every individual has access to quality cancer care and awareness resources.
        </p>

        <h3 style={{ color: "#6b2b7a", marginTop: 18 }}>Core Values</h3>
        <ul style={{ color: "#444", fontSize: 16 }}>
          <li>Compassion and empathy for cancer patients and their families</li>
          <li>Integrity and transparency in all our operations</li>
          <li>Excellence in programs and services</li>
          <li>Collaboration with partners and stakeholders</li>
          <li>Innovation in cancer care and prevention</li>
        </ul>
      </section>

      <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
        <h3 style={{ color: "#6b2b7a", fontSize: 20 }}>Contact Information</h3>
        <p><strong>Address:</strong> 74, Jerbai Wadia Road, Bhoiwada, Parel, Mumbai – 400012 (India)</p>
        <p><strong>Phone:</strong> +91-22-2413 9445 / 51</p>
        <p><strong>Email:</strong> info@indiancancersociety.org</p>
      </section>
    </main>
  );
}
