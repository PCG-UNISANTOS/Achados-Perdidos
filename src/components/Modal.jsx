import { RiCloseCircleLine } from "react-icons/ri";

export default function Modal({ abrir, fechar, children }) {
  if (!abrir) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-overlay-box">
        <button onClick={fechar} className="modal-overlay-box-close">
          <RiCloseCircleLine />
        </button>

        {children}
      </div>
    </div>
  );
}
