import { Link } from "react-router";
import { ROUTES, UI_TEXT } from "@/constants";

export default function HeroSection() {
    const hero = UI_TEXT.home.hero;

    return (
        <section className="overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
                <div>
                    <span className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
                        {hero.badge}
                    </span>

                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
                        {hero.title.lead}
                        <span className="block text-indigo-600"> {hero.title.highlight}</span>
                        {hero.title.tail}
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">{hero.description}</p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            to={ROUTES.register}
                            className="rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
                        >
                            {hero.getStarted}
                        </Link>

                        <a
                            href="#how-it-works"
                            className="rounded-xl border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-white"
                        >
                            {hero.learnHowItWorks}
                        </a>
                    </div>

                    <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
                        {hero.bullets.map((bullet) => (
                            <span key={bullet}>{bullet}</span>
                        ))}
                    </div>
                </div>

                <div className="relative">
                    <div className="rounded-3xl border border-indigo-100 bg-white p-8 shadow-xl shadow-indigo-100/50">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">{hero.preview.upcoming}</p>
                                <h3 className="mt-1 text-xl font-semibold text-gray-900">{hero.preview.courseTitle}</h3>
                            </div>

                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                                {hero.preview.status}
                            </span>
                        </div>

                        <div className="mt-6 rounded-2xl bg-indigo-50 p-5">
                            <p className="text-sm font-medium text-indigo-700">{hero.preview.nextSession}</p>
                            <p className="mt-2 text-3xl font-bold text-indigo-900">{hero.preview.countdown}</p>
                            <p className="mt-1 text-sm text-indigo-600">{hero.preview.answerWithin}</p>
                        </div>

                        <div className="mt-6 space-y-3">
                            <div className="rounded-xl border p-4">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-700">{hero.preview.progress}</span>
                                    <span className="font-semibold text-indigo-600">{hero.preview.progressValue}</span>
                                </div>

                                <div className="mt-3 h-2 rounded-full bg-gray-100">
                                    <div className="h-2 w-3/4 rounded-full bg-indigo-600"></div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4">
                                <span className="text-sm text-gray-600">{hero.preview.questionsCompleted}</span>
                                <span className="font-semibold text-gray-900">{hero.preview.questionsValue}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
