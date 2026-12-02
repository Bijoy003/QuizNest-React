import { UI_TEXT } from "@/constants";

export default function HowItWorksSection() {
    const howItWorks = UI_TEXT.home.howItWorks;

    return (
        <section id="how-it-works" className="bg-gray-50 py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="text-center">
                    <p className="font-semibold text-indigo-600">{howItWorks.eyebrow}</p>
                    <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">{howItWorks.title}</h2>
                </div>

                <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {howItWorks.steps.map((step) => (
                        <div key={step.number} className="relative">
                            <span className="text-4xl font-bold text-indigo-200">{step.number}</span>

                            <h3 className="mt-4 text-lg font-semibold text-gray-900">{step.title}</h3>

                            <p className="mt-3 text-sm leading-6 text-gray-600">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
