import { useNavigate } from "react-router-dom";
import Modal from "../../components/Modal/Modal";
import { useAuth } from "../../context/AuthContext";
import "./InfoModal.css";

export default function InfoModal() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const rows = [
    ["Name", user.name],
    ["Username", user.username],
    ["Email", user.email],
    ["Phone", user.phone || "Not added"],
    ["City", user.address?.city || "Not added"],
    ["Company", user.company?.name || "Not added"],
  ];

  return (
    <Modal title="Your details" onClose={() => navigate(`/users/${user.username}`)}>
      <dl className="details">
        {rows.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  );
}
