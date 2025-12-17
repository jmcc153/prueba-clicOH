import { Button } from "../button/Button";

interface PaginationProps {
  numPages: number;
  page: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  numPages,
  page,
  onPageChange,
}: PaginationProps) => {
  const maxPages = 5;

  const startPage = Math.max(1, page - Math.floor(maxPages / 2));
  const endPage = Math.min(numPages, startPage + maxPages - 1);

  const pageNumbers = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  );

  return (
    <nav role="navigation" aria-label="Pagination" className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 py-2">
      <Button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        ariaLabel="Go to previous page"
        className="disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 text-xs sm:text-sm transition-colors duration-150 shadow-sm min-h-8 sm:min-h-10 px-2 sm:px-3"
      >
        <span className="hidden sm:inline">Previous</span>
        <span className="sm:hidden">Prev</span>
      </Button>

      {startPage > 1 && (
        <>
          <Button
            onClick={() => onPageChange(1)}
            ariaLabel="Go to page 1"
            className="text-xs sm:text-sm hover:bg-blue-600 transition-colors duration-150 shadow-sm min-h-8 sm:min-h-10 min-w-8 sm:min-w-10 px-2 sm:px-3"
          >
            1
          </Button>
          {startPage > 2 && <span className="px-1 sm:px-2 text-gray-500 text-xs sm:text-sm" aria-hidden="true">...</span>}
        </>
      )}

      {pageNumbers.map((pageNum) => (
        <Button
          key={pageNum}
          onClick={() => onPageChange(pageNum)}
          ariaLabel={`Go to page ${pageNum}`}
          ariaCurrent={pageNum === page ? "page" : undefined}
          className={`text-xs sm:text-sm transition-colors duration-150 shadow-sm min-h-8 sm:min-h-10 min-w-8 sm:min-w-10 px-2 sm:px-3 ${
            pageNum === page
              ? "bg-blue-700 hover:bg-blue-800"
              : "hover:bg-blue-600"
          }`}
        >
          {pageNum}
        </Button>
      ))}

      {endPage < numPages && (
        <>
          {endPage < numPages - 1 && <span className="px-1 sm:px-2 text-gray-500 text-xs sm:text-sm" aria-hidden="true">...</span>}
          <Button
            onClick={() => onPageChange(numPages)}
            ariaLabel={`Go to page ${numPages}`}
            className="text-xs sm:text-sm hover:bg-blue-600 transition-colors duration-150 shadow-sm min-h-8 sm:min-h-10 min-w-8 sm:min-w-10 px-2 sm:px-3"
          >
            {numPages}
          </Button>
        </>
      )}

      <Button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= numPages}
        ariaLabel="Go to next page"
        className="text-xs sm:text-sm hover:bg-blue-600 transition-colors duration-150 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed min-h-8 sm:min-h-10 px-2 sm:px-3"
      >
        Next
      </Button>
    </nav>
  );
};
