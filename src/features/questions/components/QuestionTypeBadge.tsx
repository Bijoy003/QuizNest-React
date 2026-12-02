import type { QuestionType } from "../types/question.types";
import { LABELS, QUESTION_TYPES } from "@/constants";

interface QuestionTypeBadgeProps {
    type: QuestionType;
}

export default function QuestionTypeBadge({ type }: QuestionTypeBadgeProps) {
    const isShortAnswer = type === QUESTION_TYPES.SHORT_ANSWER;

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${isShortAnswer ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}
        >
            {LABELS.questionType[type]}
        </span>
    );
}
