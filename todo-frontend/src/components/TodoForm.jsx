import { useState, useEffect } from 'react';

const EMPTY_FORM = {
  title: '',
  description: '',
  priority: 'medium',
  dueDate: '',
};

// Form untuk tambah & edit todo.
// Saat editingTodo terisi, form berperan sebagai form edit (mode update).
function TodoForm({ editingTodo, submitting, onSubmit, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [titleError, setTitleError] = useState('');

  const isEditMode = Boolean(editingTodo);

  // Isi form otomatis saat tombol Edit ditekan pada salah satu todo
  useEffect(() => {
    if (editingTodo) {
      setForm({
        title: editingTodo.title || '',
        description: editingTodo.description || '',
        priority: editingTodo.priority || 'medium',
        dueDate: editingTodo.dueDate || '',
      });
      setTitleError('');
    }
  }, [editingTodo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === 'title' && value.trim()) {
      setTitleError('');
    }
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setTitleError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi: title wajib diisi
    if (!form.title.trim()) {
      setTitleError('Title wajib diisi.');
      return;
    }

    onSubmit(
      {
        title: form.title.trim(),
        description: form.description.trim() || undefined,
        priority: form.priority,
        dueDate: form.dueDate || undefined,
      },
      resetForm,
    );
  };

  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  return (
    <div className="card border-0 shadow-sm rounded-4 mb-4">
      <div className="card-body p-4">
        <h2 className="h6 fw-semibold mb-3 d-flex align-items-center gap-2">
          <i className={`bi ${isEditMode ? 'bi-pencil-square' : 'bi-plus-circle'} text-primary`}></i>
          {isEditMode ? 'Edit Todo' : 'Tambah Todo'}
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            {/* Title */}
            <div className="col-12">
              <label htmlFor="title" className="form-label small fw-medium">
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                className={`form-control ${titleError ? 'is-invalid' : ''}`}
                placeholder="Misal: Belajar untuk UAS"
                value={form.title}
                onChange={handleChange}
                disabled={submitting}
              />
              {titleError && <div className="invalid-feedback">{titleError}</div>}
            </div>

            {/* Description */}
            <div className="col-12">
              <label htmlFor="description" className="form-label small fw-medium">
                Description <span className="text-secondary fw-normal">(opsional)</span>
              </label>
              <textarea
                id="description"
                name="description"
                className="form-control"
                rows="2"
                placeholder="Detail tambahan tentang todo ini..."
                value={form.description}
                onChange={handleChange}
                disabled={submitting}
              ></textarea>
            </div>

            {/* Priority */}
            <div className="col-sm-6">
              <label htmlFor="priority" className="form-label small fw-medium">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                className="form-select"
                value={form.priority}
                onChange={handleChange}
                disabled={submitting}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Due Date */}
            <div className="col-sm-6">
              <label htmlFor="dueDate" className="form-label small fw-medium">
                Due Date <span className="text-secondary fw-normal">(opsional)</span>
              </label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                className="form-control"
                value={form.dueDate}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button
              type="submit"
              className="btn btn-primary px-4"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>
                  {isEditMode ? 'Updating...' : 'Saving...'}
                </>
              ) : (
                <>
                  <i className={`bi ${isEditMode ? 'bi-check2' : 'bi-plus-lg'} me-1`}></i>
                  {isEditMode ? 'Update Todo' : 'Tambah Todo'}
                </>
              )}
            </button>

            {isEditMode && (
              <button
                type="button"
                className="btn btn-outline-secondary px-4"
                onClick={handleCancel}
                disabled={submitting}
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default TodoForm;