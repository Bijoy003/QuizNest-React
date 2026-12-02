import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { cn } from "cn";
import { UI_TEXT } from "@/constants";

export interface BreadcrumbItem {
    label: string;
    /** Omit for the current page. */
    to?: string;
}

interface PageBreadcrumbProps {
    items: BreadcrumbItem[];
    className?: string;
}

export default function PageBreadcrumb({ items, className }: PageBreadcrumbProps) {
    if (items.length === 0) return null;

    return (
        <nav aria-label={UI_TEXT.navigation.breadcrumb} className={cn("mb-4", className)}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
                {items.map((item, index) => {
                    const isCurrent = index === items.length - 1;

                    return (
                        <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
                            {index > 0 && (
                                <ChevronRight className="size-3.5 shrink-0 text-gray-400" aria-hidden="true" />
                            )}

                            {isCurrent || !item.to ? (
                                <span
                                    aria-current={isCurrent ? "page" : undefined}
                                    className={cn("truncate", isCurrent && "font-medium text-gray-900")}
                                >
                                    {item.label}
                                </span>
                            ) : (
                                <Link to={item.to} className="truncate transition hover:text-indigo-600">
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
