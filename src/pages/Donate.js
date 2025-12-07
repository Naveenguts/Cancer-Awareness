export default function Donate() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a", fontSize: 36, marginBottom: 12 }}>Make a Difference - Donate Now</h1>
      <p style={{ color: "#666", fontSize: 16, marginBottom: 24 }}>Your contribution helps us continue our mission to fight cancer and support patients</p>

      <div style={{ display: "grid", gap: 24 }}>
        {/* Impact Section */}
        <section style={{ background: "linear-gradient(135deg, #6b2b7a 0%, #9c5a9c 100%)", padding: 24, borderRadius: 8, color: "#fff" }}>
          <h2 style={{ fontSize: 24, marginBottom: 16, marginTop: 0 }}>Your Impact Matters</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
            {[
              { amount: "₹500", impact: "Provides cancer awareness pamphlets to 100 people" },
              { amount: "₹1,000", impact: "Funds a free cancer screening for one person" },
              { amount: "₹5,000", impact: "Supports 5 patients with diagnostic tests" },
              { amount: "₹10,000", impact: "Provides chemotherapy support for one patient" },
              { amount: "₹25,000", impact: "Funds counseling services for 50 survivors" },
              { amount: "₹50,000", impact: "Establishes a support group for cancer patients" }
            ].map((tier, idx) => (
              <div key={idx} style={{ background: "rgba(255,255,255,0.1)", padding: 12, borderRadius: 6, border: "1px solid rgba(255,255,255,0.3)" }}>
                <strong style={{ fontSize: 18 }}>{tier.amount}</strong>
                <p style={{ fontSize: 13, margin: "8px 0 0 0", lineHeight: 1.4 }}>{tier.impact}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Donation Methods */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Ways to Donate</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
            {[
              {
                method: "Online Donation",
                icon: "💳",
                desc: "Quick and secure through our website",
                details: [
                  "Credit/Debit Card",
                  "Net Banking",
                  "UPI (Google Pay, PhonePe, Paytm)",
                  "Wallet Services"
                ]
              },
              {
                method: "Bank Transfer",
                icon: "🏦",
                desc: "Direct transfer to our bank account",
                details: [
                  "Account Name: Indian Cancer Society",
                  "Account No: 987654321098",
                  "IFSC: ICICI0000001",
                  "Include reference: ICS-Donation"
                ]
              },
              {
                method: "Cheque Donation",
                icon: "📝",
                desc: "Send a cheque to our office",
                details: [
                  "Payable to: Indian Cancer Society",
                  "Send to: Mumbai Head Office",
                  "Include name and contact details",
                  "Acknowledgment via email"
                ]
              },
              {
                method: "Monthly Giving",
                icon: "📅",
                desc: "Become a monthly donor",
                details: [
                  "Automatic monthly deduction",
                  "Plan your budget",
                  "Maximum impact consistency",
                  "Regular impact reports"
                ]
              },
              {
                method: "Workplace Giving",
                icon: "💼",
                desc: "Organize workplace donations",
                details: [
                  "Corporate match programs",
                  "Employee fundraisers",
                  "Workplace campaigns",
                  "Tax benefits for companies"
                ]
              },
              {
                method: "In-Kind Donations",
                icon: "📦",
                desc: "Donate medical supplies or equipment",
                details: [
                  "Medical equipment",
                  "Medicines & supplements",
                  "Educational materials",
                  "Contact for details"
                ]
              }
            ].map((method, idx) => (
              <div key={idx} style={{ background: "#f9f9f9", padding: 16, borderRadius: 6, border: "1px solid #e0e0e0" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{method.icon}</div>
                <h3 style={{ color: "#6b2b7a", marginTop: 0, marginBottom: 6 }}>{method.method}</h3>
                <p style={{ color: "#555", fontSize: 13, marginBottom: 10 }}>{method.desc}</p>
                <ul style={{ margin: 0, paddingLeft: 20, fontSize: 12 }}>
                  {method.details.map((detail, i) => <li key={i} style={{ color: "#444", marginBottom: 3 }}>{detail}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Where Funds Go */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Where Your Money Goes</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 20 }}>
            {[
              { area: "Patient Support", percent: 35, desc: "Direct patient care & assistance" },
              { area: "Awareness Programs", percent: 25, desc: "Community education campaigns" },
              { area: "Research & Screening", percent: 20, desc: "Cancer research & prevention programs" },
              { area: "Administration", percent: 12, desc: "Operations & infrastructure" },
              { area: "Advocacy", percent: 8, desc: "Policy advocacy & advocacy work" }
            ].map((item, idx) => (
              <div key={idx}>
                <div style={{ marginBottom: 6 }}>
                  <strong style={{ color: "#6b2b7a" }}>{item.area}</strong>
                  <div style={{ fontSize: 12, color: "#666" }}>{item.desc}</div>
                </div>
                <div style={{ background: "#e0e0e0", height: 20, borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ background: "#e8852f", height: "100%", width: `${item.percent}%`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: "bold" }}>
                    {item.percent > 15 ? `${item.percent}%` : ""}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: "#e8f5e9", padding: 16, borderRadius: 6, borderLeft: "4px solid #2e7d32" }}>
            <strong style={{ color: "#1b5e20" }}>✓ Transparency & Accountability</strong>
            <p style={{ color: "#333", fontSize: 13, margin: "6px 0 0 0" }}>
              We are committed to transparency. Annual financial reports and audit statements are available upon request. All donations are tax-deductible. 80G registration: ICS/080/2020.
            </p>
          </div>
        </section>

        {/* Special Programs */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Support Specific Programs</h2>
          
          <div style={{ display: "grid", gap: 12 }}>
            {[
              {
                program: "Free Cancer Screening Drives",
                target: "₹5 Lakhs",
                raised: "₹3.2 Lakhs",
                impact: "Help us reach 10,000 people in rural areas"
              },
              {
                program: "Patient Financial Assistance",
                target: "₹10 Lakhs",
                raised: "₹6.8 Lakhs",
                impact: "Support treatment costs for low-income patients"
              },
              {
                program: "Cancer Survivor Support Groups",
                target: "₹3 Lakhs",
                raised: "₹1.5 Lakhs",
                impact: "Establish support centers in 5 cities"
              },
              {
                program: "Research & Innovation",
                target: "₹20 Lakhs",
                raised: "₹11.2 Lakhs",
                impact: "Fund innovative cancer research projects"
              },
              {
                program: "Mobile Cancer Clinic",
                target: "₹15 Lakhs",
                raised: "₹9.8 Lakhs",
                impact: "Provide healthcare to remote communities"
              }
            ].map((item, idx) => (
              <div key={idx} style={{ background: "#f9f9f9", padding: 14, borderRadius: 6, borderLeft: "4px solid #e8852f" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 10 }}>
                  <div>
                    <strong style={{ color: "#6b2b7a", display: "block", marginBottom: 4 }}>{item.program}</strong>
                    <p style={{ fontSize: 13, color: "#555", margin: 0 }}>{item.impact}</p>
                  </div>
                  <div style={{ textAlign: "right", fontSize: 13 }}>
                    <div style={{ color: "#666" }}>{item.raised}</div>
                    <div style={{ color: "#999" }}>of {item.target}</div>
                  </div>
                </div>
                <div style={{ background: "#e0e0e0", height: 6, borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ background: "#6b2b7a", height: "100%", width: `${(parseFloat(item.raised) / parseFloat(item.target)) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tax Benefits */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Tax Benefits</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
            <div style={{ background: "#f3e5f5", padding: 16, borderRadius: 6, borderLeft: "4px solid #7b1fa2" }}>
              <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>Section 80G Benefits</h3>
              <ul style={{ fontSize: 13, color: "#444", paddingLeft: 20 }}>
                <li>Get tax deduction on donations</li>
                <li>50% deduction if donated before 31st March</li>
                <li>100% deduction in specific cases</li>
                <li>Valid for 5 years from donation</li>
              </ul>
            </div>

            <div style={{ background: "#f0f7ff", padding: 16, borderRadius: 6, borderLeft: "4px solid #1976d2" }}>
              <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>Corporate Benefits</h3>
              <ul style={{ fontSize: 13, color: "#444", paddingLeft: 20 }}>
                <li>CSR tax deduction</li>
                <li>100% deduction under Section 80G</li>
                <li>Recognition in annual reports</li>
                <li>Impact measurement reports</li>
              </ul>
            </div>

            <div style={{ background: "#e8f5e9", padding: 16, borderRadius: 6, borderLeft: "4px solid #2e7d32" }}>
              <h3 style={{ color: "#6b2b7a", marginTop: 0 }}>Documentation</h3>
              <ul style={{ fontSize: 13, color: "#444", paddingLeft: 20 }}>
                <li>Donation receipt issued immediately</li>
                <li>80G certificate provided</li>
                <li>Annual summary statements</li>
                <li>Contact for queries</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Monthly Donor Benefits */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Become a Monthly Donor</h2>
          
          <p style={{ color: "#444", lineHeight: 1.6, marginBottom: 16 }}>
            Monthly donors are the backbone of our organization. Just ₹500 per month (₹16 per day) can make a significant difference in someone's life.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 16 }}>
            {[
              { benefit: "🎯 Consistent Impact", desc: "Your steady support funds ongoing programs" },
              { benefit: "💝 Special Recognition", desc: "Monthly donor listing in newsletters" },
              { benefit: "📊 Impact Reports", desc: "Monthly updates on your contribution's impact" },
              { benefit: "🏆 Exclusive Events", desc: "Invitations to donor appreciation events" },
              { benefit: "💳 Easy Management", desc: "Can change or cancel anytime" },
              { benefit: "🌟 Legacy Building", desc: "Create lasting impact for future generations" }
            ].map((item, idx) => (
              <div key={idx} style={{ background: "#f0f7ff", padding: 12, borderRadius: 6, borderLeft: "3px solid #6b2b7a" }}>
                <strong style={{ color: "#6b2b7a" }}>{item.benefit}</strong>
                <p style={{ fontSize: 13, color: "#555", margin: "4px 0 0 0" }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <button style={{ background: "#6b2b7a", color: "#fff", border: "none", padding: "12px 24px", borderRadius: 6, fontSize: 16, fontWeight: "bold", cursor: "pointer", width: "100%", maxWidth: 300 }}>
            Set Up Monthly Donation
          </button>
        </section>

        {/* Corporate Partnerships */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Corporate Partnerships</h2>
          
          <p style={{ color: "#444", lineHeight: 1.6, marginBottom: 16 }}>
            Companies can support our mission through various engagement models aligned with their CSR objectives.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            {[
              {
                title: "Cause Marketing",
                desc: "Partner on campaigns that benefit both your brand and our mission"
              },
              {
                title: "Employee Giving",
                desc: "Match employee donations dollar-for-dollar"
              },
              {
                title: "Volunteerism",
                desc: "Engage employees in our programs"
              },
              {
                title: "In-Kind Donations",
                desc: "Provide equipment, medicines, or services"
              },
              {
                title: "Event Sponsorship",
                desc: "Sponsor our awareness events and marathons"
              },
              {
                title: "Cause Branding",
                desc: "Co-brand products with proceeds going to ICS"
              }
            ].map((item, idx) => (
              <div key={idx} style={{ background: "#fff3e0", padding: 14, borderRadius: 6, borderLeft: "3px solid #e8852f" }}>
                <strong style={{ color: "#6b2b7a" }}>{item.title}</strong>
                <p style={{ fontSize: 13, color: "#555", margin: "6px 0 0 0" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Donation Form */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 16 }}>Donate Online Now</h2>
          
          <form style={{ maxWidth: 500 }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", color: "#6b2b7a", fontWeight: "bold", marginBottom: 6 }}>Donation Amount</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))", gap: 8, marginBottom: 10 }}>
                {["₹500", "₹1000", "₹5000", "₹10000"].map((amount, idx) => (
                  <button key={idx} type="button" style={{ padding: "10px", border: "2px solid #e0e0e0", background: "#fff", borderRadius: 6, color: "#333", cursor: "pointer", fontWeight: "600" }}>
                    {amount}
                  </button>
                ))}
              </div>
              <input type="text" placeholder="Custom Amount" style={{ width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: 6, boxSizing: "border-box", fontSize: 14 }} />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", color: "#6b2b7a", fontWeight: "bold", marginBottom: 6 }}>Full Name</label>
              <input type="text" placeholder="Your Name" style={{ width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: 6, boxSizing: "border-box" }} />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", color: "#6b2b7a", fontWeight: "bold", marginBottom: 6 }}>Email Address</label>
              <input type="email" placeholder="your.email@example.com" style={{ width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: 6, boxSizing: "border-box" }} />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", color: "#6b2b7a", fontWeight: "bold", marginBottom: 6 }}>Phone Number</label>
              <input type="tel" placeholder="+91 XXXXXXXXXX" style={{ width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: 6, boxSizing: "border-box" }} />
            </div>

            <button type="submit" style={{ width: "100%", padding: "12px", background: "#6b2b7a", color: "#fff", border: "none", borderRadius: 6, fontSize: 16, fontWeight: "bold", cursor: "pointer" }}>
              Proceed to Payment
            </button>
          </form>
        </section>

        {/* Contact for Donations */}
        <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
          <h2 style={{ color: "#6b2b7a", fontSize: 24, marginBottom: 12 }}>Have Questions About Donations?</h2>
          <p style={{ color: "#444", marginBottom: 16 }}>
            Contact our development team for assistance with your contribution.
          </p>
          <div style={{ background: "#f9f9f9", padding: 16, borderRadius: 6 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Donations Hotline</strong>
                <div style={{ color: "#444", marginTop: 4 }}>1800-22-1951</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Email</strong>
                <div style={{ color: "#444", marginTop: 4 }}>donate@indiancancersociety.org</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Corporate Partnerships</strong>
                <div style={{ color: "#444", marginTop: 4 }}>corporate@indiancancersociety.org</div>
              </div>
              <div>
                <strong style={{ color: "#6b2b7a" }}>Mailing Address</strong>
                <div style={{ color: "#444", marginTop: 4 }}>Mumbai Head Office</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
