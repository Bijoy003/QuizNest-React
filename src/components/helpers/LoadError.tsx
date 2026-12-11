import { UI_TEXT } from "@/constants";

interface LoadErrorProps {
    message?: string;
    onRetry: () => void;
}

export function LoadError({ message = UI_TEXT.common.loadFailed, onRetry }: LoadErrorProps) {
    return (
        <div role="alert" className="p-8 text-center">
            <p className="text-red-600">{message}</p>
            <button
                type="button"
                onClick={onRetry}
                className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
                {UI_TEXT.common.retry}
            </button>
        </div>
    );
}