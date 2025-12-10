import styled from "styled-components";

const Btn = styled.button`
  background: linear-gradient(145deg, #c19a6b, #e8d7a8);
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  margin: 5px;
  font-size: 16px;
  font-family: 'Cinzel', serif;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    box-shadow: 0 0 15px gold;
    transform: translateY(-2px);
  }
`;

export default function MagicButton({ children, onClick }) {
  return <Btn onClick={onClick}>{children}</Btn>;
}
