import { dataSource, setDataSource } from "@/lib/api/mode";

/**
 * Dev-only switch between localStorage mocks and the Next.js API.
 * Hidden in production builds (`import.meta.env.DEV` is false).
 * Switching reloads so every service and cache starts in the new mode.
 */
export default function DevDataSourceBadge() {
    if (!import.meta.env.DEV) return null;

    const nextMode = dataSource === "api" ? "mock" : "api";

    return (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border bg-white/95 px-3 py-2 text-xs shadow-lg backdrop-blur">
            <span
                className={
                    dataSource === "api"
                        ? "rounded-full bg-emerald-100 px-2 py-0.5 font-medium text-emerald-700"
                        : "rounded-full bg-amber-100 px-2 py-0.5 font-medium text-amber-700"
                }
            >
                {dataSource === "api" ? "API" : "MOCK"}
            </span>

            <button
                type="button"
                onClick={() => setDataSource(nextMode)}
                className="font-medium text-gray-600 underline-offset-2 hover:text-indigo-600 hover:underline"
            >
                Switch to {nextMode}
            </button>
        </div>
    );
}
