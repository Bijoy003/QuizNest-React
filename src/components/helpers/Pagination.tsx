import { UI_TEXT } from "@/constants";

interface PaginationProps {
    page: number;
    pageCount: number;
    onPageChange: (page: number) => void;
}

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
    if (pageCount <= 1) return null;

    return (
        <div className="mt-6 flex items-center justify-between gap-4">
            <button
                type="button"
                disabled={page <= 1}
                onClick={() => onPageChange(page - 1)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
                {UI_TEXT.common.previous}
            </button>

            <span className="text-sm text-gray-500">{UI_TEXT.common.pageOf(page, pageCount)}</span>

            <button
                type="button"
                disabled={page >= pageCount}
                onClick={() => onPageChange(page + 1)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
                {UI_TEXT.common.next}
            </button>
        </div>
    );
}
