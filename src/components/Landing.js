import styled from "styled-components";
import { motion } from "framer-motion";

const Wrapper = styled.section`
  text-align: center;
`;

const Banner = styled(motion.img)`
  width: 100%;
  height: 380px;
  object-fit: cover;
`;

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: stretch;
  gap: 0;
  max-width: 1400px;
  margin: 0 auto;

  @media(max-width: 900px) {
    grid-template-columns: 1fr;
  }
  
  @media(max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const HeroPanel = styled(motion.div)`
  background: linear-gradient(135deg, #e8852f 0%, #d97229 100%);
  color: white;
  padding: 48px 36px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 300px;
    height: 300px;
    background: rgba(255,255,255,0.1);
    border-radius: 50%;
    transform: translate(100px, -100px);
  }

  @media(max-width: 900px) {
    padding: 42px 28px;
  }

  @media(max-width: 600px) {
    padding: 32px 22px;
  }
`;

const InfoSection = styled(motion.section)`
  max-width: 1400px;
  margin: 48px auto;
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 32px;
  padding: 0 18px;
  
  @media(max-width: 900px) {
    grid-template-columns: 1fr;
    margin: 32px auto;
    gap: 24px;
  }

  @media(max-width: 600px) {
    padding: 0 14px;
  }
`;

const ContentBox = styled.div`
  text-align: left;
  
  p {
    font-size: 16px;
    color: #444;
    line-height: 1.8;
    margin-bottom: 16px;
  }
  
  p:first-child {
    font-size: 18px;
    font-weight: 500;
    color: #222;
  }

  @media(max-width: 600px) {
    p { font-size: 15px; line-height: 1.7; }
    p:first-child { font-size: 17px; }
  }
`;

const SideCard = styled(motion.aside)`
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
  border: 1px solid #f0f0f0;
  
  h4 {
    color: #6b2b7a;
    font-size: 15px;
    font-weight: 700;
    margin: 16px 0 8px 0;
    letter-spacing: 0.3px;
    
    &:first-child {
      margin-top: 0;
    }
  }
  
  p {
    font-size: 13px;
    color: #666;
    line-height: 1.6;
    margin: 0;
  }
`;

export default function Landing() {
  return (
    <Wrapper id="home">
      <Container>
        <HeroPanel
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.2 }}
            style={{ fontSize: "clamp(18px, 3vw, 26px)", fontWeight: 600, letterSpacing: "1px", marginBottom: 12 }}
          >
            Rise Against
          </motion.div>
          <h1 style={{ fontSize: "clamp(38px, 8vw, 72px)", fontWeight: 900, color: "#fff", margin: "0 0 8px 0", textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            AWARENESS
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ marginTop: 20, maxWidth: "100%", color: "rgba(255,255,255,0.95)", fontSize: "clamp(14px, 3vw, 16px)", lineHeight: 1.7, fontWeight: 500 }}
          >
            In India, cancer incidence is rising rapidly. We're committed to increasing cancer literacy and empowering communities through awareness, prevention, and support.
          </motion.p>
        </HeroPanel>

        <Banner
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop"
          alt="Medical team collaborating"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          role="img"
        />
      </Container>

      <InfoSection
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <ContentBox>
          <p>
            Early detection is crucial in cancer management and treatment. Our mission is to promote preventive care through lifestyle changes and community education.
          </p>
          <p>
            Leading an active life combined with healthy eating habits forms the foundation of good health and cancer prevention. We provide evidence-based information and support to help individuals make informed decisions about their health.
          </p>
          <p style={{ marginTop: 24, color: "#6b2b7a", fontWeight: 600, fontSize: 15 }}>
            "Early Detection Saves Lives"
          </p>
        </ContentBox>

        <SideCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h4>🎀 Breast Cancer</h4>
          <p>Rapidly rising in urban areas. The most common cancer in India. Early detection is essential for successful management and treatment outcomes.</p>

          <h4>🛡️ Cervical Cancer</h4>
          <p>Second most common among women. Preventable when detected in precancerous stages. Vaccination and screening are highly effective.</p>

          <h4>🚭 Oral & Lung Cancers</h4>
          <p>Highest among men and women. Largely preventable through lifestyle changes and tobacco cessation. Early screening improves survival rates.</p>
        </SideCard>
      </InfoSection>
    </Wrapper>
  );
}
