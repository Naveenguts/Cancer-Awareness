export default function CancerInfo() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a", fontSize: 36, marginBottom: 18 }}>Cancer Information</h1>
      
      <section style={{ background: "#fff", padding: 24, borderRadius: 8, marginBottom: 24, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
        <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 12 }}>Common Cancer Types</h2>
        
        <div style={{ marginBottom: 18 }}>
          <h3 style={{ color: "#333" }}>Breast Cancer</h3>
          <p style={{ color: "#444", lineHeight: 1.6 }}>The most common cancer in Indian women. Early detection through mammography, clinical exams, and self-examination significantly improves outcomes.</p>
        </div>

        <div style={{ marginBottom: 18 }}>
          <h3 style={{ color: "#333" }}>Cervical Cancer</h3>
          <p style={{ color: "#444", lineHeight: 1.6 }}>The second most common among women in India. Preventable through vaccination and screening. Pap smear, VIA, and HPV tests are effective early detection methods.</p>
        </div>

        <div style={{ marginBottom: 18 }}>
          <h3 style={{ color: "#333" }}>Oral and Lung Cancers</h3>
          <p style={{ color: "#444", lineHeight: 1.6 }}>Linked to tobacco use and smoking. Awareness about the dangers of chewing tobacco and smoking is critical for prevention and early detection.</p>
        </div>

        <div style={{ marginBottom: 18 }}>
          <h3 style={{ color: "#333" }}>Colorectal Cancer</h3>
          <p style={{ color: "#444", lineHeight: 1.6 }}>Screening through colonoscopy can detect this cancer early. Recommended for people over 50 or with family history.</p>
        </div>
      </section>

      <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
        <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 12 }}>Risk Factors & Prevention</h2>
        <ul style={{ color: "#444", lineHeight: 1.8 }}>
          <li>Avoid tobacco use and smoking</li>
          <li>Limit alcohol consumption</li>
          <li>Maintain a healthy diet and weight</li>
          <li>Exercise regularly</li>
          <li>Get vaccinated (HPV, Hepatitis B)</li>
          <li>Regular screening and check-ups</li>
        </ul>
      </section>
    </main>
  );
}
