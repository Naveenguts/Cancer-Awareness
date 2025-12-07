export default function Survivorship() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a", fontSize: 36, marginBottom: 12 }}>Survivorship & Rehabilitation</h1>
      <p style={{ color: "#666", fontSize: 16, marginBottom: 24 }}>Support and resources for cancer survivors on their journey to recovery</p>

      <div style={{ display: "grid", gap: 24 }}>
        {/* Introduction */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Life After Cancer Treatment</h2>
          <p style={{ color: "#444", lineHeight: 1.6, marginBottom: 12 }}>
            Completing cancer treatment is a significant milestone. Survivorship extends beyond treatment completion and involves addressing physical, emotional, social, and financial challenges that survivors may face.
          </p>
          <p style={{ color: "#444", lineHeight: 1.6 }}>
            The Indian Cancer Society provides comprehensive support programs to help survivors thrive and maintain quality of life.
          </p>
        </section>

        {/* Physical Rehabilitation */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Physical Rehabilitation Programs</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {[
              {
                title: "Lymphedema Management",
                icon: "💪",
                description: "Treatment for fluid buildup after surgery",
                details: [
                  "Compression therapy",
                  "Lymphatic drainage techniques",
                  "Exercise programs",
                  "Skin care education"
                ]
              },
              {
                title: "Physical Therapy",
                icon: "🏃",
                description: "Restore strength and mobility",
                details: [
                  "Range of motion exercises",
                  "Strength training",
                  "Scar tissue management",
                  "Customized fitness plans"
                ]
              },
              {
                title: "Occupational Therapy",
                icon: "👐",
                description: "Return to daily activities",
                details: [
                  "Functional activities training",
                  "Adaptive techniques",
                  "Work readiness programs",
                  "Ergonomic assessment"
                ]
              },
              {
                title: "Cancer-Related Fatigue",
                icon: "⚡",
                description: "Management of persistent fatigue",
                details: [
                  "Energy conservation techniques",
                  "Exercise therapy",
                  "Sleep optimization",
                  "Nutritional support"
                ]
              },
              {
                title: "Restorative Therapy Care",
                icon: "❤️",
                description: "Improve strength, movement, and daily function",
                details: [
                  "Customized physiotherapy routines",
                  "Range-of-motion enhancement",
                  "Post-injury recovery support",
                  "Functional mobility training"
                ]
              },
              {
                title: "Cosmetic & Reconstruction",
                icon: "✨",
                description: "Body image rehabilitation",
                details: [
                  "Prosthetics and wigs",
                  "Reconstructive surgery",
                  "Appearance-altering management",
                  "Support groups"
                ]
              }
            ].map((program, idx) => (
              <div key={idx} style={{ background: "#f9f9f9", padding: 16, borderRadius: 6, border: "1px solid #e0e0e0" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{program.icon}</div>
                <h3 style={{ color: "#6b2b7a", marginTop: 0, marginBottom: 6 }}>{program.title}</h3>
                <p style={{ color: "#555", fontSize: 14, marginBottom: 12 }}>{program.description}</p>
                <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13 }}>
                  {program.details.map((detail, i) => <li key={i} style={{ color: "#444", marginBottom: 4 }}>{detail}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Psychosocial Support */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Emotional & Mental Health Support</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {[
              {
                title: "Individual Counseling",
                desc: "One-on-one therapy with trained counselors",
                icon: "👤"
              },
              {
                title: "Support Groups",
                desc: "Connect with other survivors and share experiences",
                icon: "👥"
              },
              {
                title: "Family Counseling",
                desc: "Help families adjust to post-cancer life",
                icon: "👨‍👩‍👧‍👦"
              },
              {
                title: "Anxiety Management",
                desc: "Techniques for managing cancer-related anxiety",
                icon: "🧘"
              },
              {
                title: "Depression Support",
                desc: "Treatment for post-cancer depression",
                icon: "💙"
              },
              {
                title: "Stress Reduction",
                desc: "Mindfulness and relaxation programs",
                icon: "🌿"
              },
              {
                title: "PTSD Support",
                desc: "Specialized support for trauma responses",
                icon: "🛡️"
              },
              {
                title: "Peer Mentoring",
                desc: "Connect with experienced survivors",
                icon: "🌟"
              }
            ].map((service, idx) => (
              <div key={idx} style={{ background: "#f0f7ff", padding: 14, borderRadius: 6, borderLeft: "3px solid #6b2b7a" }}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>{service.icon}</div>
                <strong style={{ color: "#6b2b7a", display: "block", marginBottom: 4 }}>{service.title}</strong>
                <p style={{ fontSize: 13, color: "#555", margin: 0 }}>{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Follow-up Care */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Survivorship Care Plan</h2>
          
          <p style={{ color: "#444", lineHeight: 1.6, marginBottom: 16 }}>
            A comprehensive survivorship care plan includes follow-up schedules, health monitoring, and recommendations for maintaining wellness.
          </p>

          <div style={{ display: "grid", gap: 12 }}>
            {[
              {
                title: "Medical Follow-up",
                items: [
                  "Regular cancer surveillance visits",
                  "Imaging and lab tests as recommended",
                  "Screening for recurrence",
                  "Monitoring for treatment-related side effects"
                ]
              },
              {
                title: "Preventive Health",
                items: [
                  "General health screenings (breast, colorectal, etc.)",
                  "Cardiovascular health monitoring",
                  "Bone health assessment",
                  "Routine vaccinations"
                ]
              },
              {
                title: "Lifestyle Modifications",
                items: [
                  "Exercise recommendations",
                  "Nutrition counseling",
                  "Smoking cessation programs",
                  "Alcohol moderation guidance"
                ]
              },
              {
                title: "Late Effects Management",
                items: [
                  "Screening for secondary cancers",
                  "Cardiac monitoring after certain treatments",
                  "Endocrine function assessment",
                  "Cognitive/memory evaluation"
                ]
              }
            ].map((section, idx) => (
              <div key={idx} style={{ background: "#f9f9f9", padding: 16, borderRadius: 6, borderLeft: "4px solid #e8852f" }}>
                <h3 style={{ color: "#6b2b7a", marginTop: 0, marginBottom: 10 }}>{section.title}</h3>
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {section.items.map((item, i) => <li key={i} style={{ color: "#444", marginBottom: 6 }}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Vocational Rehabilitation */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Return to Work & Vocational Support</h2>
          
          <div style={{ background: "#f0f7ff", padding: 16, borderRadius: 6, marginBottom: 16, borderLeft: "4px solid #6b2b7a" }}>
            <p style={{ color: "#444", margin: 0 }}>
              Many survivors wish to return to work. We provide support including work capacity assessment, employer communication, accommodation planning, and workplace modifications.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {[
              { title: "Work Capacity Evaluation", desc: "Assess readiness to return to work" },
              { title: "Job Accommodation", desc: "Modify tasks to accommodate abilities" },
              { title: "Employer Communication", desc: "Guidelines for discussing needs with employers" },
              { title: "Career Counseling", desc: "Explore new career options if needed" },
              { title: "Flexible Work Arrangements", desc: "Part-time or modified schedule options" },
              { title: "Financial Benefits Counseling", desc: "Information on disability benefits" }
            ].map((item, idx) => (
              <div key={idx} style={{ background: "#fff3e0", padding: 12, borderRadius: 6, borderLeft: "3px solid #e8852f" }}>
                <strong style={{ color: "#6b2b7a" }}>{item.title}</strong>
                <p style={{ fontSize: 13, color: "#555", margin: "6px 0 0 0" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Resources & Education */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Educational Resources for Survivors</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {[
              { title: "📚 Survivor Guides", desc: "Comprehensive information on post-treatment living" },
              { title: "🎥 Educational Videos", desc: "Expert advice on recovery and wellness" },
              { title: "📊 Lifestyle Management", desc: "Nutrition, exercise, and wellness information" },
              { title: "💬 Online Forums", desc: "Connect with other survivors anonymously" },
              { title: "📱 Mobile App", desc: "Track follow-ups and health metrics" },
              { title: "🎓 Webinars", desc: "Live Q&A sessions with healthcare experts" }
            ].map((resource, idx) => (
              <div key={idx} style={{ background: "#e8f5e9", padding: 14, borderRadius: 6, borderLeft: "3px solid #2e7d32" }}>
                <strong style={{ color: "#1b5e20" }}>{resource.title}</strong>
                <p style={{ fontSize: 13, color: "#333", margin: "6px 0 0 0" }}>{resource.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Community Programs */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Community & Wellness Programs</h2>
          
          <div style={{ display: "grid", gap: 12 }}>
            {[
              { name: "Cancer Survivors Marathon", date: "Quarterly", desc: "Fun run promoting health and solidarity" },
              { name: "Yoga & Meditation Classes", date: "Weekly", desc: "Wellness and stress management" },
              { name: "Nutrition Workshops", date: "Monthly", desc: "Healthy eating for survivors" },
              { name: "Support Group Meetings", date: "Bi-weekly", desc: "Connect with fellow survivors" },
              { name: "Art Therapy Sessions", date: "Weekly", desc: "Creative expression for healing" },
              { name: "Family Wellness Days", date: "Monthly", desc: "Involve family in recovery journey" }
            ].map((program, idx) => (
              <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, background: "#f9f9f9", borderRadius: 6, borderLeft: "4px solid #e8852f" }}>
                <div>
                  <strong style={{ color: "#6b2b7a", display: "block", marginBottom: 4 }}>{program.name}</strong>
                  <p style={{ fontSize: 13, color: "#555", margin: 0 }}>{program.desc}</p>
                </div>
                <span style={{ background: "#6b2b7a", color: "#fff", padding: "4px 8px", borderRadius: 4, fontSize: 12, whiteSpace: "nowrap", marginLeft: 12 }}>{program.date}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Support */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 12 }}>Get Support Today</h2>
          <p style={{ color: "#444", marginBottom: 16 }}>
            You don't have to navigate survivorship alone. Connect with our support services and join our survivor community.
          </p>
          <div style={{ background: "#f9f9f9", padding: 16, borderRadius: 6 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Survivor Hotline</strong>
                <div style={{ color: "#444", marginTop: 4 }}>1800-22-1951</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Support Services</strong>
                <div style={{ color: "#444", marginTop: 4 }}>survivor@indiancancersociety.org</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Program Registration</strong>
                <div style={{ color: "#444", marginTop: 4 }}>programs@indiancancersociety.org</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Visit Our Centers</strong>
                <div style={{ color: "#444", marginTop: 4 }}>Across major Indian cities</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
