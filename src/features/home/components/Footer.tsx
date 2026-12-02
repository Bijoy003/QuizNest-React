import { APP, UI_TEXT } from "@/constants";

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-bold text-indigo-600">{APP.name}</h2>
                    <p className="mt-1 text-sm text-gray-500">{UI_TEXT.home.footer.tagline}</p>
                </div>

                <p className="text-sm text-gray-500">{UI_TEXT.home.footer.copyright(new Date().getFullYear())}</p>
            </div>
        </footer>
    );
}
