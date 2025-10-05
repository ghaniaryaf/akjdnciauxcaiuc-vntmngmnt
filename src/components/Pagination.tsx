'use client';

export const Pagination = ({ page, totalPages, onPageChange }: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) => {
  return (
    <div className="flex justify-center mt-8 gap-2">
      <button disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="px-3 py-1 border rounded">
        ← Prev
      </button>
      <span className="px-3 py-1">{page} / {totalPages}</span>
      <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} className="px-3 py-1 border rounded">
        Next →
      </button>
    </div>
  );
};