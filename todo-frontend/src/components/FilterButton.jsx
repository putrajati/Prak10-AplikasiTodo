// Tombol filter: Semua / Aktif / Selesai
// Filter dilakukan di sisi client (tidak ada request baru ke API)
export const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
};

const OPTIONS = [
  { key: FILTERS.ALL, label: 'Semua' },
  { key: FILTERS.ACTIVE, label: 'Aktif' },
  { key: FILTERS.COMPLETED, label: 'Selesai' },
];

function FilterButton({ activeFilter, onChange }) {
  return (
    <div className="btn-group" role="group" aria-label="Filter todo">
      {OPTIONS.map((option) => (
        <button
          key={option.key}
          type="button"
          className={`btn btn-sm ${
            activeFilter === option.key ? 'btn-primary' : 'btn-outline-secondary'
          }`}
          onClick={() => onChange(option.key)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default FilterButton;