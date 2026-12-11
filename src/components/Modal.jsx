import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import "./Modal.css";

function Modal({ isOpen, title, children, onClose, success = true }) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen || !onClose) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="modal-header">
          {success && (
            <button
              className="modal-close"
              type="button"
              aria-label="Close dialog"
              onClick={onClose}
            >
              &times;
            </button>
          )}
          {/* <div className="modal-title" id={titleId}>
            {title}
          </div> */}
          {onClose && (
            <button
              className="modal-close"
              type="button"
              aria-label="Close dialog"
              onClick={onClose}
            >
              &times;
            </button>
          )}
        </div>
        <div className="modal-content">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export default Modal;
