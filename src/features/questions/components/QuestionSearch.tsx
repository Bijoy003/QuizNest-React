import type { QuestionTypeFilter } from "../types/question.types";
import { FILTERS, LABELS, QUESTION_TYPES, UI_TEXT } from "@/constants";

interface QuestionSearchProps {
    searchTerm: string;
    type: QuestionTypeFilter;
    onSearchChange: (value: string) => void;
    onTypeChange: (value: QuestionTypeFilter) => void;
}

export default function QuestionSearch({ searchTerm, type, onSearchChange, onTypeChange }: QuestionSearchProps) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row">
            <input
                value={searchTerm}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder={UI_TEXT.questions.search.placeholder}
                className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <select
                value={type}
                onChange={(event) => onTypeChange(event.target.value as QuestionTypeFilter)}
                className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
            >
                <option value={FILTERS.ALL}>{UI_TEXT.questions.search.allTypes}</option>
                <option value={QUESTION_TYPES.SHORT_ANSWER}>{LABELS.questionType.SHORT_ANSWER}</option>
                <option value={QUESTION_TYPES.LONG_ANSWER}>{LABELS.questionType.LONG_ANSWER}</option>
            </select>
        </div>
    );
}
