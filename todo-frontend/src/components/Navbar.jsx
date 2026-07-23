// Navbar sederhana untuk header aplikasi
function Navbar() {
  return (
    <nav className="navbar navbar-expand bg-white border-bottom shadow-sm">
      <div className="container" style={{ maxWidth: '900px' }}>
        <span className="navbar-brand fw-600 d-flex align-items-center gap-2 mb-0">
          <i className="bi bi-check2-square text-primary fs-4"></i>
          <span className="fw-semibold">Todo List</span>
        </span>
      </div>
    </nav>
  );
}

export default Navbar;