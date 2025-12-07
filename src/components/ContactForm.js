import styled from "styled-components";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaCommentDots, FaPhone, FaCheck } from "react-icons/fa";

const FormContainer = styled(motion.form)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  max-width: 600px;
  margin: 0 auto;
`;

const InputWrapper = styled.div`
  position: relative;
  grid-column: ${props => props.fullWidth ? "1 / -1" : "auto"};
`;

const Icon = styled.div`
  position: absolute;
  left: 14px;
  top: 14px;
  color: #6b2b7a;
  font-size: 16px;
  display: flex;
  align-items: center;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 12px 12px 42px;
  border-radius: 8px;
  border: 2px solid #e0e0e0;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #6b2b7a;
    box-shadow: 0 0 0 3px rgba(107, 43, 122, 0.1);
  }
  
  &::placeholder {
    color: #999;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px 12px 12px 42px;
  border-radius: 8px;
  border: 2px solid #e0e0e0;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  min-height: 120px;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #6b2b7a;
    box-shadow: 0 0 0 3px rgba(107, 43, 122, 0.1);
  }
  
  &::placeholder {
    color: #999;
  }
`;

const Button = styled(motion.button)`
  grid-column: 1 / -1;
  padding: 14px 24px;
  background: linear-gradient(135deg, #6b2b7a 0%, #8b3b8a 100%);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.3px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(107, 43, 122, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const StatusMessage = styled(motion.div)`
  grid-column: 1 / -1;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  ${props => props.isSuccess ? `
    background: #e8f5e9;
    color: #1b5e20;
    border: 1px solid #a5d6a7;
  ` : `
    background: #ffebee;
    color: #b71c1c;
    border: 1px solid #ef9a9a;
  `}
`;

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const validateForm = () => {
    if (!formData.name.trim()) return "Please enter your name.";
    if (!formData.email.trim()) return "Please enter your email.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "Please enter a valid email.";
    if (!formData.message.trim()) return "Please enter a message.";
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const error = validateForm();
    if (error) {
      setStatus(error);
      return;
    }

    setIsLoading(true);
    setStatus("");

    try {
      // Simulate API call
      await new Promise((r) => setTimeout(r, 1000));
      
      // In production, send to backend here
      console.log("Form submitted:", formData);
      
      setFormData({ name: "", email: "", phone: "", message: "" });
      setStatus("success");
      
      // Clear success message after 3 seconds
      setTimeout(() => setStatus(""), 3000);
    } catch (err) {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormContainer
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <InputWrapper>
        <Icon><FaUser /></Icon>
        <Input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </InputWrapper>

      <InputWrapper>
        <Icon><FaEnvelope /></Icon>
        <Input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </InputWrapper>

      <InputWrapper>
        <Icon><FaPhone /></Icon>
        <Input
          type="tel"
          name="phone"
          placeholder="Phone (Optional)"
          value={formData.phone}
          onChange={handleChange}
        />
      </InputWrapper>

      <InputWrapper fullWidth>
        <Icon><FaCommentDots /></Icon>
        <TextArea
          name="message"
          placeholder="Your Message..."
          value={formData.message}
          onChange={handleChange}
          required
        />
      </InputWrapper>

      {status && (
        <StatusMessage
          isSuccess={status === "success"}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {status === "success" ? (
            <>
              <FaCheck style={{ marginRight: 8 }} />
              Thank you! Your message was sent successfully.
            </>
          ) : (
            status
          )}
        </StatusMessage>
      )}

      <Button
        type="submit"
        disabled={isLoading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isLoading ? "Sending..." : "Send Message"}
      </Button>
    </FormContainer>
  );
}
