import styled from "styled-components";
import { GiWizardFace, GiMagicSwirl } from "react-icons/gi";

const Card = styled.div`
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid #c8a36a;
  padding: 20px;
  border-radius: 12px;
  width: 220px;
  text-align: center;
  margin: 10px;
  transition: 0.3s;
  cursor: pointer;
  backdrop-filter: blur(6px);

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px gold;
  }
`;

const HouseBadge = styled.div`
  font-size: 14px;
  margin-bottom: 8px;
  padding: 4px 10px;
  border-radius: 6px;
  background: ${(props) =>
    props.house === "Gryffindor" ? "#7f0909" :
    props.house === "Slytherin" ? "#1a472a" :
    props.house === "Ravenclaw" ? "#0e1a40" :
    "#eee117"};
  color: white;
`;

export default function SuspectCard({ suspect, onSelect }) {
  return (
    <Card onClick={() => onSelect(suspect.name)}>
      <GiWizardFace size={40} color="gold" />
      <h3>{suspect.name}</h3>
      <HouseBadge house={suspect.house}>{suspect.house}</HouseBadge>
      <p><strong>Motive:</strong> {suspect.motive}</p>
      <GiMagicSwirl size={25} color="gold" style={{ marginTop: 10 }} />
    </Card>
  );
}
