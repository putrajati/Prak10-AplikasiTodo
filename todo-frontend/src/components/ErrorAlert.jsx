// Alert merah untuk menampilkan pesan error
// message: pesan dari backend (error.response.data.message) atau pesan default
function ErrorAlert({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="alert alert-danger d-flex align-items-center justify-content-between rounded-3" role="alert">
      <div className="d-flex align-items-center gap-2">
        <i className="bi bi-exclamation-triangle-fill"></i>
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

export default ErrorAlert;