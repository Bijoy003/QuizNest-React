import type { Question } from "../types/question.types";
import QuestionCard from "./QuestionCard";
import { UI_TEXT } from "@/constants";

interface QuestionListProps {
    questions: Question[];
    onDelete: (question: Question) => void;
}

export default function QuestionList({ questions, onDelete }: QuestionListProps) {
    if (questions.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-gray-300 p-12 text-center">
                <h3 className="text-lg font-semibold text-gray-900">{UI_TEXT.questions.listEmpty.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{UI_TEXT.questions.listEmpty.description}</p>
            </div>
        );
    }

    return (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {questions.map((question) => (
                <QuestionCard key={question.id} question={question} onDelete={onDelete} />
            ))}
        </div>
    );
}
