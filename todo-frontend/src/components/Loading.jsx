// Komponen Loading
// text bisa diganti sesuai konteks: "Loading data...", "Saving...", "Updating...", "Deleting..."
function Loading({ text = 'Loading...' }) {
  return (
    <div className="d-flex align-items-center gap-2 text-secondary py-3 justify-content-center">
      <div className="spinner-border spinner-border-sm text-primary" role="status">
        <span className="visually-hidden">Loading</span>
      </div>
      <span>{text}</span>
    </div>
  );
}

export default Loading;