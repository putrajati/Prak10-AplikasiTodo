// Alert hijau untuk menampilkan pesan sukses
function SuccessAlert({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="alert alert-success d-flex align-items-center justify-content-between rounded-3" role="alert">
      <div className="d-flex align-items-center gap-2">
        <i className="bi bi-check-circle-fill"></i>
        <span>{message}</span>
      </div>

      {onClose && (
        <button
          type="button"
          className="btn-close"
          aria-label="Tutup"
          onClick={onClose}
        ></button>
      )}
    </div>
  );
}

export default SuccessAlert;