import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import FilterButton, { FILTERS } from '../components/FilterButton';
import Loading from '../components/Loading';
import ErrorAlert from '../components/ErrorAlert';
import SuccessAlert from '../components/SuccessAlert';

// Ambil pesan error dari response backend, fallback ke pesan default
function getErrorMessage(err, fallback) {
  const message = err?.response?.data?.message;

  if (Array.isArray(message)) return message.join(', ');
  if (typeof message === 'string') return message;

  if (err?.request && !err?.response) {
    return 'Tidak dapat terhubung ke server.';
  }

  return fallback || 'Terjadi kesalahan.';
}

function Home() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [filter, setFilter] = useState(FILTERS.ALL);

  const [submitting, setSubmitting] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  // id todo yang sedang diproses (toggle / delete), agar hanya card itu yang menampilkan loading
  const [busyIds, setBusyIds] = useState(() => new Set());

  const successTimer = useRef(null);

  const showSuccess = (message) => {
    setSuccess(message);
    clearTimeout(successTimer.current);
    successTimer.current = setTimeout(() => setSuccess(''), 3000);
  };

  // ---------- GET: ambil seluruh todo ----------
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/todos');
      setTodos(response.data);
    } catch (err) {
      setError(getErrorMessage(err, 'Tidak dapat terhubung ke server.'));
      setTodos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
    return () => clearTimeout(successTimer.current);
  }, [fetchTodos]);

  // ---------- POST / PUT: tambah atau update todo dari form ----------
  const handleFormSubmit = async (data, resetForm) => {
    setSubmitting(true);
    setError('');

    try {
      if (editingTodo) {
        await api.put(`/todos/${editingTodo.id}`, data);
        showSuccess('Todo berhasil diupdate.');
        setEditingTodo(null);
      } else {
        await api.post('/todos', data);
        showSuccess('Todo berhasil ditambahkan.');
      }

      resetForm();
      await fetchTodos();
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          editingTodo ? 'Gagal mengupdate todo.' : 'Gagal menambah todo.',
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ---------- PUT: toggle completed ----------
  const handleToggle = async (todo) => {
    setBusyIds((prev) => new Set(prev).add(todo.id));
    setError('');

    try {
      await api.put(`/todos/${todo.id}`, { completed: !todo.completed });
      await fetchTodos();
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal mengubah status todo.'));
    } finally {
      setBusyIds((prev) => {
        const next = new Set(prev);
        next.delete(todo.id);
        return next;
      });
    }
  };

  // ---------- Edit: isi form dengan data todo ----------
  const handleEdit = (todo) => {
    setEditingTodo(todo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => setEditingTodo(null);

  // ---------- DELETE: hapus todo ----------
  const handleDelete = async (todo) => {
    const confirmed = window.confirm(`Hapus todo "${todo.title}"?`);
    if (!confirmed) return;

    setBusyIds((prev) => new Set(prev).add(todo.id));
    setError('');

    try {
      await api.delete(`/todos/${todo.id}`);
      showSuccess('Todo berhasil dihapus.');

      if (editingTodo?.id === todo.id) {
        setEditingTodo(null);
      }

      await fetchTodos();
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal menghapus todo.'));
    } finally {
      setBusyIds((prev) => {
        const next = new Set(prev);
        next.delete(todo.id);
        return next;
      });
    }
  };

  // ---------- Filter (client-side, tanpa request baru) ----------
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case FILTERS.ACTIVE:
        return todos.filter((t) => !t.completed);
      case FILTERS.COMPLETED:
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  return (
    <div className="min-vh-100" style={{ backgroundColor: '#f5f7fb' }}>
      <Navbar />

      <div className="container py-4 py-sm-5" style={{ maxWidth: '900px' }}>
        <div className="mb-4">
          <h1 className="h4 fw-semibold mb-1">Todo List</h1>
          <p className="text-secondary mb-0">Kelola daftar pekerjaan dengan mudah.</p>
        </div>

        {/* Alert sukses & error, tampil di atas form */}
        <SuccessAlert message={success} onClose={() => setSuccess('')} />
        <ErrorAlert message={error} onClose={() => setError('')} />

        {/* Form tambah / edit todo */}
        <TodoForm
          editingTodo={editingTodo}
          submitting={submitting}
          onSubmit={handleFormSubmit}
          onCancelEdit={handleCancelEdit}
        />

        {/* Filter */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <FilterButton activeFilter={filter} onChange={setFilter} />

          <button
            type="button"
            className="btn btn-sm btn-light border"
            onClick={fetchTodos}
            disabled={loading}
            title="Refresh data"
          >
            <i className="bi bi-arrow-clockwise"></i>
          </button>
        </div>

        {/* Conditional rendering: loading -> data / empty */}
        {loading ? (
          <Loading text="Loading data..." />
        ) : (
          <TodoList
            todos={filteredTodos}
            busyIds={busyIds}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
            hasAnyTodo={todos.length > 0}
          />
        )}
      </div>
    </div>
  );
}

export default Home;