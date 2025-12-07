import styled from "styled-components";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaLinkedin } from "react-icons/fa";

const Bar = styled.aside`
  position: fixed;
  right: 12px;
  top: 40%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 80;
`;

const Button = styled.a`
  width: 40px;
  height: 40px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  color: #333;
  box-shadow: 0 6px 14px rgba(0,0,0,0.08);
  text-decoration: none;
`;

export default function SocialFloat(){
  return (
    <Bar aria-hidden>
      <Button href="#" title="Facebook"><FaFacebookF /></Button>
      <Button href="#" title="Instagram"><FaInstagram /></Button>
      <Button href="#" title="Twitter"><FaTwitter /></Button>
      <Button href="#" title="YouTube"><FaYoutube /></Button>
      <Button href="#" title="LinkedIn"><FaLinkedin /></Button>
    </Bar>
  )
}
