export default function CancerCure() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a", fontSize: 36, marginBottom: 12 }}>Treatment & Cancer Cure</h1>
      <p style={{ color: "#666", fontSize: 16, marginBottom: 24 }}>Advanced treatment options and support for cancer patients</p>

      <div style={{ display: "grid", gap: 24 }}>
        {/* Introduction */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Cancer Treatment Options</h2>
          <p style={{ color: "#444", lineHeight: 1.6, marginBottom: 12 }}>
            Modern medicine offers various treatment options for cancer. The choice depends on cancer type, stage, location, patient's age, and overall health. Many patients benefit from a combination of treatments.
          </p>
          <p style={{ color: "#444", lineHeight: 1.6 }}>
            The Indian Cancer Society works with leading oncologists and treatment centers to provide access to the latest therapeutic options.
          </p>
        </section>

        {/* Treatment Types */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Primary Treatment Modalities</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {[
              {
                title: "Surgery",
                icon: "🏥",
                description: "Removal of cancerous tissue",
                details: [
                  "Tumor removal surgery",
                  "Lymph node dissection",
                  "Organ-preserving procedures",
                  "Reconstructive surgery"
                ]
              },
              {
                title: "Chemotherapy",
                icon: "💊",
                description: "Systemic drug treatment",
                details: [
                  "IV chemotherapy",
                  "Oral medications",
                  "Combination regimens",
                  "Targeted therapies"
                ]
              },
              {
                title: "Radiation Therapy",
                icon: "⚡",
                description: "High-energy radiation treatment",
                details: [
                  "External beam radiation",
                  "Internal radiation (Brachytherapy)",
                  "Image-guided radiation",
                  "Proton therapy"
                ]
              },
              {
                title: "Immunotherapy",
                icon: "🛡️",
                description: "Harnessing immune system",
                details: [
                  "Checkpoint inhibitors",
                  "CAR-T cell therapy",
                  "Cancer vaccines",
                  "Adoptive cell therapy"
                ]
              },
              {
                title: "Targeted Therapy",
                icon: "🎯",
                description: "Gene-targeted treatments",
                details: [
                  "Molecular profiling",
                  "Precision medicine",
                  "Biomarker-guided therapy",
                  "Personalized treatment plans"
                ]
              },
              {
                title: "Hormonal Therapy",
                icon: "⚖️",
                description: "Hormone manipulation treatment",
                details: [
                  "Estrogen/Androgen blockers",
                  "Aromatase inhibitors",
                  "Hormone replacement management",
                  "Endocrine therapy"
                ]
              }
            ].map((treatment, idx) => (
              <div key={idx} style={{ background: "#f9f9f9", padding: 16, borderRadius: 6, border: "1px solid #e0e0e0" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{treatment.icon}</div>
                <h3 style={{ color: "#6b2b7a", marginTop: 0, marginBottom: 6 }}>{treatment.title}</h3>
                <p style={{ color: "#555", fontSize: 14, marginBottom: 12 }}>{treatment.description}</p>
                <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13 }}>
                  {treatment.details.map((detail, i) => <li key={i} style={{ color: "#444", marginBottom: 4 }}>{detail}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Multidisciplinary Approach */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Multidisciplinary Treatment Teams</h2>
          
          <p style={{ color: "#444", lineHeight: 1.6, marginBottom: 16 }}>
            Modern cancer care involves collaboration between multiple specialists who work together to design the best treatment plan for each patient.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {[
              { role: "Medical Oncologist", desc: "Oversees chemotherapy and systemic treatment" },
              { role: "Surgical Oncologist", desc: "Performs cancer removal surgeries" },
              { role: "Radiation Oncologist", desc: "Administers radiation therapy" },
              { role: "Pathologist", desc: "Analyzes tissue samples for accurate diagnosis" },
              { role: "Radiologist", desc: "Interprets imaging studies" },
              { role: "Nurse Specialist", desc: "Provides patient education and support" },
              { role: "Psychologist", desc: "Offers emotional and mental health support" },
              { role: "Nutritionist", desc: "Manages dietary needs during treatment" },
              { role: "Social Worker", desc: "Assists with resources and financial support" }
            ].map((member, idx) => (
              <div key={idx} style={{ background: "#f0f7ff", padding: 12, borderRadius: 6, borderLeft: "3px solid #6b2b7a" }}>
                <strong style={{ color: "#6b2b7a" }}>{member.role}</strong>
                <p style={{ fontSize: 13, color: "#555", margin: "6px 0 0 0" }}>{member.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Treatment Planning */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Treatment Planning Process</h2>
          
          <div style={{ display: "grid", gap: 12 }}>
            {[
              { step: 1, title: "Diagnosis Confirmation", desc: "Complete pathological and radiological evaluation" },
              { step: 2, title: "Staging", desc: "Determine cancer extent (TNM staging system)" },
              { step: 3, title: "Risk Assessment", desc: "Evaluate treatment risks and patient fitness" },
              { step: 4, title: "Treatment Discussion", desc: "Review options with multidisciplinary team" },
              { step: 5, title: "Informed Consent", desc: "Patient understands benefits and side effects" },
              { step: 6, title: "Treatment Initiation", desc: "Begin planned therapy regimen" },
              { step: 7, title: "Monitoring", desc: "Regular follow-ups and response assessment" },
              { step: 8, title: "Follow-up Care", desc: "Long-term surveillance and survivorship" }
            ].map((item, idx) => (
              <div key={idx} style={{ display: "flex", gap: 16, padding: 12, background: "#f9f9f9", borderRadius: 6 }}>
                <div style={{ background: "#6b2b7a", color: "#fff", width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", flexShrink: 0 }}>
                  {item.step}
                </div>
                <div>
                  <h4 style={{ color: "#6b2b7a", margin: "0 0 4px 0" }}>{item.title}</h4>
                  <p style={{ color: "#555", margin: 0, fontSize: 14 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Clinical Trials */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 12 }}>Clinical Trials & Latest Research</h2>
          <p style={{ color: "#444", lineHeight: 1.6, marginBottom: 16 }}>
            Clinical trials offer access to emerging treatments and contribute to advancing cancer science. The Indian Cancer Society helps patients understand and access eligible trials.
          </p>
          <div style={{ background: "#e8f5e9", padding: 16, borderRadius: 6, borderLeft: "4px solid #2e7d32" }}>
            <strong style={{ color: "#1b5e20" }}>Benefits of Clinical Trials:</strong>
            <ul style={{ color: "#333", marginTop: 8 }}>
              <li>Access to innovative treatments before widespread availability</li>
              <li>Close monitoring by research teams</li>
              <li>Contribution to cancer research advancement</li>
              <li>Additional support and follow-up care</li>
            </ul>
          </div>
        </section>

        {/* Support & Resources */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Treatment Support Resources</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            <div style={{ background: "#fff3e0", padding: 16, borderRadius: 6, borderLeft: "3px solid #e8852f" }}>
              <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>🏥 Hospital Partnerships</h3>
              <p style={{ fontSize: 14, color: "#555" }}>Access to premier cancer treatment centers across India</p>
            </div>
            <div style={{ background: "#f3e5f5", padding: 16, borderRadius: 6, borderLeft: "3px solid #7b1fa2" }}>
              <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>💬 Patient Support Groups</h3>
              <p style={{ fontSize: 14, color: "#555" }}>Connect with other patients and survivors</p>
            </div>
            <div style={{ background: "#e3f2fd", padding: 16, borderRadius: 6, borderLeft: "3px solid #1976d2" }}>
              <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>📚 Educational Resources</h3>
              <p style={{ fontSize: 14, color: "#555" }}>Learn about your cancer and treatment options</p>
            </div>
            <div style={{ background: "#f1f8e9", padding: 16, borderRadius: 6, borderLeft: "3px solid #558b2f" }}>
              <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>💰 Financial Assistance</h3>
              <p style={{ fontSize: 14, color: "#555" }}>Support for treatment costs and medicines</p>
            </div>
          </div>
        </section>

        {/* Contact for Treatment */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 12 }}>Get Your Treatment Plan</h2>
          <p style={{ color: "#444", marginBottom: 16 }}>
            Contact our team to discuss treatment options and connect with specialized oncologists.
          </p>
          <div style={{ background: "#f9f9f9", padding: 16, borderRadius: 6 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Medical Helpline</strong>
                <div style={{ color: "#444", marginTop: 4 }}>1800-22-1951</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Email Treatment</strong>
                <div style={{ color: "#444", marginTop: 4 }}>treatment@indiancancersociety.org</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Schedule Consultation</strong>
                <div style={{ color: "#444", marginTop: 4 }}>consult@indiancancersociety.org</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Emergency</strong>
                <div style={{ color: "#444", marginTop: 4 }}>+91-1800-22-1951</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
