import TodoCard from './TodoCard';
import EmptyState from './EmptyState';

// Menampilkan seluruh todo hasil filter dalam bentuk Card,
// atau EmptyState jika tidak ada data yang cocok.
function TodoList({ todos, busyIds, onToggle, onEdit, onDelete, hasAnyTodo }) {
  if (todos.length === 0) {
    return hasAnyTodo ? (
      <EmptyState
        title="Tidak ada todo di kategori ini."
        subtitle="Coba pilih filter yang lain."
      />
    ) : (
      <EmptyState />
    );
  }

  return (
    <div>
      {todos.map((todo) => (
        <TodoCard
          key={todo.id}
          todo={todo}
          isBusy={busyIds.has(todo.id)}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TodoList;