import { useEffect, useState } from "react";
import styled from "styled-components";
import { FaQuoteLeft, FaSync } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Section = styled.section`
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(180deg, #fff 0%, #fff6fb 100%);
`;

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  align-items: center;

  @media(min-width: 800px){
    grid-template-columns: 1fr 320px;
  }
`;

const QuoteText = styled(motion.blockquote)`
  font-size: 20px;
  line-height: 1.6;
  color: #333;
  margin: 0;
  padding: 20px 24px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 6px 18px rgba(179,0,89,0.08);
  position: relative;
`;

const Author = styled.p`
  margin-top: 10px;
  font-style: italic;
  color: #666;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 18px;
`;

const Button = styled.button`
  padding: 10px 16px;
  background: #b30059;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

const Card = styled.div`
  background: linear-gradient(180deg,#fde8f3 0%, #fff 100%);
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 6px 16px rgba(0,0,0,0.06);
  text-align: left;
`;

const FallbackSmall = styled.p`
  color: #555;
  font-size: 14px;
  margin: 0;
`;

const fallbackQuotes = [
  {
    content:
      "Hope is the companion of power, and the mother of success; for who so hopes strongly has within him the gift of miracles.",
    author: "Samuel Smiles",
  },
  {
    content:
      "You never know how strong you are until being strong is your only choice.",
    author: "Bob Marley",
  },
  {
    content:
      "The human spirit is stronger than anything that can happen to it.",
    author: "C.C. Scott",
  },
];

export default function QuoteSection() {
  const [quote, setQuote] = useState({ content: "Loading...", author: "" });
  const [loading, setLoading] = useState(true);

  const getQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.quotable.io/random");
      const data = await res.json();
      if (data && data.content) {
        setQuote({ content: data.content, author: data.author || "Unknown" });
      } else {
        const f = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
        setQuote(f);
      }
    } catch (e) {
      const f = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
      setQuote(f);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <Section aria-labelledby="quote-heading" role="region">
      <Container>
        <div>
          <h2 id="quote-heading" style={{ color: "#b30059", fontSize: 32 }}>
            Inspiration & Hope
          </h2>

          <QuoteText
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <FaQuoteLeft style={{ marginRight: 10, color: "#b30059" }} aria-hidden />
            {quote.content}
            <Author>— {quote.author}</Author>
          </QuoteText>

          <Actions>
            <Button onClick={getQuote} aria-label="Get a new quote">
              <FaSync />
              {loading ? "Loading..." : "New Quote"}
            </Button>

            <Button as={Link} to="/contact" style={{ background: "#333", textDecoration: "none" }}>
              Learn More
            </Button>
          </Actions>
        </div>

        <Card aria-hidden>
          <h3 style={{ marginTop: 0, color: "#b30059" }}>Why this matters</h3>
          <FallbackSmall>
            Every message of hope makes a difference — for patients, families,
            and caregivers. Share this page, learn how to support someone
            facing cancer, or join our local events.
          </FallbackSmall>
        </Card>
      </Container>
    </Section>
  );
}
