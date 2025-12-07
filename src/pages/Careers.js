export default function Careers() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a", fontSize: 36, marginBottom: 18 }}>Careers</h1>
      
      <section style={{ background: "#fff", padding: 24, borderRadius: 8, marginBottom: 24, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
        <h2 style={{ color: "#6b2b7a", fontSize: 24 }}>Join Our Team</h2>
        <p style={{ color: "#444", fontSize: 16, lineHeight: 1.6 }}>Be part of a dedicated team working to fight cancer in India. We are looking for passionate individuals in various roles including medical professionals, fundraisers, program coordinators, and more.</p>
        
        <h3 style={{ color: "#6b2b7a", marginTop: 18 }}>Open Positions</h3>
        <div style={{ marginBottom: 18 }}>
          <strong>Program Coordinator</strong>
          <p style={{ color: "#666", fontSize: 14 }}>Experience in health programs and community engagement required.</p>
        </div>
        <div style={{ marginBottom: 18 }}>
          <strong>Fundraising Manager</strong>
          <p style={{ color: "#666", fontSize: 14 }}>Lead our fundraising initiatives and donor relations.</p>
        </div>
        <div style={{ marginBottom: 18 }}>
          <strong>Medical Counselor</strong>
          <p style={{ color: "#666", fontSize: 14 }}>Provide support and guidance to cancer patients and families.</p>
        </div>
      </section>

      <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
        <h3 style={{ color: "#6b2b7a" }}>Send Your Resume</h3>
        <p>Email your resume and cover letter to: careers@indiancancersociety.org</p>
      </section>
    </main>
  );
}
