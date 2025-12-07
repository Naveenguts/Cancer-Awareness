export default function Screening() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a", fontSize: 36, marginBottom: 12 }}>Cancer Screening Programs</h1>
      <p style={{ color: "#666", fontSize: 16, marginBottom: 24 }}>Early detection through comprehensive screening saves lives</p>

      <div style={{ display: "grid", gap: 24 }}>
        {/* Overview Section */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Why Early Detection Matters</h2>
          <p style={{ color: "#444", lineHeight: 1.6, marginBottom: 12 }}>
            Early-stage cancers are often more treatable and have better survival rates. Regular screening programs help detect cancer before symptoms appear, when treatment is most effective.
          </p>
          <p style={{ color: "#444", lineHeight: 1.6 }}>
            The Indian Cancer Society provides accessible screening programs tailored to different age groups and risk profiles across India.
          </p>
        </section>

        {/* Screening Types */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Screening Programs Available</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {[
              {
                title: "Breast Cancer Screening",
                age: "40+ years",
                frequency: "Annual",
                methods: ["Clinical Breast Exam", "Mammography", "Ultrasound", "Self-examination training"],
                description: "Comprehensive breast health assessment with latest diagnostic tools"
              },
              {
                title: "Cervical Cancer Screening",
                age: "21-65 years",
                frequency: "Every 3-5 years",
                methods: ["Pap Smear", "HPV Testing", "Visual Inspection"],
                description: "Prevention-focused screening with HPV vaccination programs"
              },
              {
                title: "Oral/Mouth Cancer Screening",
                age: "18+ years",
                frequency: "Annual",
                methods: ["Oral Examination", "Biopsy if needed", "Risk assessment"],
                description: "Screening for tobacco and alcohol-related oral cancers"
              },
              {
                title: "Colorectal Cancer Screening",
                age: "45+ years",
                frequency: "Every 10 years",
                methods: ["Colonoscopy", "FOBT", "Flexible Sigmoidoscopy"],
                description: "Advanced endoscopic procedures for early detection"
              },
              {
                title: "Lung Cancer Screening",
                age: "50-80 years (high-risk)",
                frequency: "Annual",
                methods: ["Low-dose CT Scan", "Chest X-ray"],
                description: "For smokers and those with significant smoking history"
              },
              {
                title: "Prostate Cancer Screening",
                age: "50+ years",
                frequency: "Annual",
                methods: ["PSA Blood Test", "Digital Rectal Exam"],
                description: "Discussion-based screening with risk assessment"
              }
            ].map((program, idx) => (
              <div key={idx} style={{ background: "#f9f9f9", padding: 16, borderRadius: 6, borderLeft: "4px solid #e8852f" }}>
                <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>{program.title}</h3>
                <div style={{ fontSize: 13, color: "#666", marginBottom: 12 }}>
                  <div><strong>Age:</strong> {program.age}</div>
                  <div><strong>Frequency:</strong> {program.frequency}</div>
                </div>
                <p style={{ color: "#555", marginBottom: 10 }}>{program.description}</p>
                <div style={{ fontSize: 13 }}>
                  <strong style={{ color: "#6b2b7a" }}>Methods:</strong>
                  <ul style={{ margin: "6px 0", paddingLeft: 20 }}>
                    {program.methods.map((method, i) => <li key={i} style={{ color: "#444" }}>{method}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Screening Guidelines */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Recommended Screening Guidelines</h2>
          
          <div style={{ background: "#f0f7ff", padding: 16, borderRadius: 6, marginBottom: 16, borderLeft: "4px solid #6b2b7a" }}>
            <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>Average Risk Individuals</h3>
            <ul style={{ color: "#444", lineHeight: 1.8 }}>
              <li>Start screening discussions with healthcare provider from age 40-50</li>
              <li>Frequency depends on cancer type and individual risk factors</li>
              <li>Maintain healthy lifestyle between screenings</li>
              <li>Report any symptoms immediately to healthcare provider</li>
            </ul>
          </div>

          <div style={{ background: "#fff3e0", padding: 16, borderRadius: 6, borderLeft: "4px solid #e8852f" }}>
            <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>High-Risk Individuals</h3>
            <ul style={{ color: "#444", lineHeight: 1.8 }}>
              <li>Family history of cancer</li>
              <li>Tobacco or excessive alcohol use</li>
              <li>Previous cancer diagnosis</li>
              <li>Genetic predisposition (BRCA1/BRCA2, Lynch syndrome)</li>
              <li>May require more frequent or earlier screening</li>
            </ul>
          </div>
        </section>

        {/* Book Screening */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 12 }}>Schedule Your Screening</h2>
          <p style={{ color: "#444", marginBottom: 16 }}>
            Regular screening is the best investment in your health. Contact us to book your screening appointment today.
          </p>
          
          <div style={{ background: "#f9f9f9", padding: 16, borderRadius: 6 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Call Us</strong>
                <div style={{ color: "#444", marginTop: 4 }}>1800-22-1951</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Email</strong>
                <div style={{ color: "#444", marginTop: 4 }}>screening@indiancancersociety.org</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>WhatsApp</strong>
                <div style={{ color: "#444", marginTop: 4 }}>+91-9876543210</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Visit Us</strong>
                <div style={{ color: "#444", marginTop: 4 }}>Cancer Screening Centers Across India</div>
              </div>
            </div>
          </div>
        </section>

        {/* Myths vs Facts */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Common Screening Myths</h2>
          
          <div style={{ display: "grid", gap: 12 }}>
            {[
              {
                myth: "Screening causes cancer",
                fact: "Screening procedures do not cause cancer. They are designed to detect existing cancer early."
              },
              {
                myth: "If I have no symptoms, I don't need screening",
                fact: "Early-stage cancer often has no symptoms. Screening detects cancer before symptoms appear."
              },
              {
                myth: "Screening is too expensive",
                fact: "Many screening programs are subsidized or free. Early detection prevents costly advanced treatment."
              },
              {
                myth: "Only people with family history need screening",
                fact: "Most cancers occur in people without family history. Universal screening guidelines apply to all."
              }
            ].map((item, idx) => (
              <div key={idx} style={{ borderRadius: 6, overflow: "hidden" }}>
                <div style={{ background: "#ffe6e6", padding: 12, borderLeft: "4px solid #d32f2f" }}>
                  <strong style={{ color: "#b71c1c" }}>❌ Myth: {item.myth}</strong>
                </div>
                <div style={{ background: "#e8f5e9", padding: 12, borderLeft: "4px solid #2e7d32" }}>
                  <strong style={{ color: "#1b5e20" }}>✓ Fact: {item.fact}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
