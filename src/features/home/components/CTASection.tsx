import { Link } from "react-router";
import { ROUTES, UI_TEXT } from "@/constants";

export default function CTASection() {
    const cta = UI_TEXT.home.cta;

    return (
        <section className="px-6 py-20">
            <div className="mx-auto max-w-7xl rounded-3xl bg-indigo-600 px-8 py-16 text-center text-white md:px-16">
                <h2 className="text-3xl font-bold md:text-4xl">{cta.title}</h2>

                <p className="mx-auto mt-4 max-w-2xl text-indigo-100">{cta.description}</p>

                <Link
                    to={ROUTES.register}
                    className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50"
                >
                    {cta.button}
                </Link>
            </div>
        </section>
    );
}
