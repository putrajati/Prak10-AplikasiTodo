// Mapping priority -> class badge Bootstrap
const PRIORITY_BADGE = {
  low: 'bg-success',
  medium: 'bg-warning text-dark',
  high: 'bg-danger',
};

const PRIORITY_LABEL = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

function formatDate(value) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Satu kartu todo, menampilkan checkbox, judul, deskripsi, badge priority,
// deadline, tanggal dibuat, serta tombol Edit & Delete.
function TodoCard({ todo, isBusy, onToggle, onEdit, onDelete }) {
  const dueDateLabel = formatDate(todo.dueDate);
  const createdAtLabel = formatDate(todo.createdAt);

  return (
    <div
      className={`card border-0 shadow-sm rounded-4 mb-3 ${
        todo.completed ? 'opacity-75' : ''
      }`}
    >
      <div className="card-body p-3 p-sm-4">
        <div className="d-flex align-items-start gap-3">
          {/* Checkbox completed */}
          <div className="form-check mt-1">
            <input
              type="checkbox"
              className="form-check-input"
              checked={!!todo.completed}
              onChange={() => onToggle(todo)}
              disabled={isBusy}
              aria-label="Tandai selesai"
            />
          </div>

          {/* Konten utama */}
          <div className="flex-grow-1 min-width-0">
            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
              <h3
                className={`h6 mb-0 ${
                  todo.completed ? 'text-decoration-line-through text-secondary' : ''
                }`}
              >
                {todo.title}
              </h3>

              <span className={`badge rounded-pill ${PRIORITY_BADGE[todo.priority] || 'bg-secondary'}`}>
                {PRIORITY_LABEL[todo.priority] || todo.priority}
              </span>
            </div>

            {todo.description && (
              <p className="mb-2 small text-secondary">{todo.description}</p>
            )}

            <div className="d-flex flex-wrap gap-3 small text-secondary">
              {dueDateLabel && (
                <span>
                  <i className="bi bi-calendar-event me-1"></i>
                  Deadline: {dueDateLabel}
                </span>
              )}

              {createdAtLabel && (
                <span>
                  <i className="bi bi-clock-history me-1"></i>
                  Dibuat: {createdAtLabel}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="d-flex flex-column flex-sm-row gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={() => onEdit(todo)}
              disabled={isBusy}
              title="Edit todo"
            >
              <i className="bi bi-pencil-square"></i>
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(todo)}
              disabled={isBusy}
              title="Hapus todo"
            >
              {isBusy ? (
                <span className="spinner-border spinner-border-sm" role="status"></span>
              ) : (
                <i className="bi bi-trash3"></i>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoCard;