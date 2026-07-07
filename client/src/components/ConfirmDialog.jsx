import { createPortal } from 'react-dom';

const modalRoot = document.getElementById('modal-root');

const ConfirmDialog = ({ open, title, message, confirmText, cancelText, onConfirm, onCancel }) => {
  if (!open || !modalRoot) return null;

  return createPortal(
    <div className="confirm-overlay" onClick={onCancel} role="presentation">
      <div
        className="confirm-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        <h3 id="confirm-title">{title}</h3>
        <p>{message}</p>
        <div className="confirm-actions">
          <button type="button" onClick={onCancel} className="btn btn-outline">
            {cancelText || 'Cancel'}
          </button>
          <button type="button" onClick={onConfirm} className="btn btn-primary">
            {confirmText || 'Confirm'}
          </button>
        </div>
      </div>
    </div>,
    modalRoot
  );
};

export default ConfirmDialog;
