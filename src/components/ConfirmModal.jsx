function ConfirmModal({ title, description, onCancel, onConfirm }) {
  return (
    <div className="modal-backdrop" onClick={onCancel} role="presentation">
      <div className="modal card confirm-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <h3>{title}</h3>
        <p className="muted">{description}</p>
        <div className="row-wrap">
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn danger" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
