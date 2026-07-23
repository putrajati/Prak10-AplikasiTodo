// Ditampilkan saat data todo kosong (baik belum ada data, atau hasil filter kosong)
function EmptyState({
  title = 'Belum ada todo.',
  subtitle = 'Silakan tambahkan todo baru.',
}) {
  return (
    <div className="text-center py-5 text-secondary">
      <i className="bi bi-clipboard2-check fs-1 d-block mb-2 text-primary opacity-50"></i>
      <p className="mb-0 fw-medium">{title}</p>
      <p className="mb-0 small">{subtitle}</p>
    </div>
  );
}

export default EmptyState;