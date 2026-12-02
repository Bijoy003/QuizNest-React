import { UI_TEXT } from "@/constants";

export default function FeaturesSection() {
    const features = UI_TEXT.home.features;

    return (
        <section id="features" className="bg-white py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="font-semibold text-indigo-600">{features.eyebrow}</p>

                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
                        {features.title}
                    </h2>

                    <p className="mt-4 text-gray-600">{features.description}</p>
                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    {features.items.map((feature) => (
                        <div
                            key={feature.title}
                            className="rounded-2xl border border-gray-200 p-8 transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                                {feature.icon}
                            </div>

                            <h3 className="mt-6 text-xl font-semibold text-gray-900">{feature.title}</h3>

                            <p className="mt-3 leading-7 text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
