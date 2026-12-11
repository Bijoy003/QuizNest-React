import { useSyncExternalStore } from "react";
import { dismissToast, getToasts, subscribeToToasts } from "./toast";

export function Toaster() {
    const toasts = useSyncExternalStore(subscribeToToasts, getToasts);

    return (
        <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2">
            {toasts.map((entry) => (
                <div
                    key={entry.id}
                    role="alert"
                    className="pointer-events-auto flex items-start gap-3 rounded-lg border border-red-200 bg-white p-4 shadow-lg"
                >
                    <p className="flex-1 text-sm text-red-700">{entry.message}</p>
                    <button
                        type="button"
                        onClick={() => dismissToast(entry.id)}
                        aria-label="Dismiss"
                        className="text-gray-400 hover:text-gray-600"
                    >
                        ×
                    </button>
                </div>
            ))}
        </div>
    );
}