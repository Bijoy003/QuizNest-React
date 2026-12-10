import { Link } from "react-router";
import type { Question } from "../types/question.types";
import QuestionTypeBadge from "./QuestionTypeBadge";
import { ROUTES, UI_TEXT } from "@/constants";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface QuestionCardProps {
    question: Question;
    onDelete: (question: Question) => void;
}

export default function QuestionCard({ question, onDelete }: QuestionCardProps) {
    return (
        <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="mb-3 flex items-center justify-between gap-2">
                <QuestionTypeBadge type={question.type} />
                <span className="text-xs text-gray-400">{new Date(question.createdAt).toLocaleDateString()}</span>
            </div>

            <h3 className="mb-2 break-words text-lg font-semibold text-gray-900">{question.title}</h3>
            <p className="mb-5 whitespace-pre-wrap text-sm leading-6 text-gray-600">{question.content}</p>

            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                {question.isUsed ? (
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <span
                                    tabIndex={0}
                                    className="cursor-not-allowed text-sm font-medium text-gray-400"
                                >
                                    {UI_TEXT.questions.card.edit}
                                </span>
                            }
                        />
                        <TooltipContent>{UI_TEXT.questions.card.usedTooltip}</TooltipContent>
                    </Tooltip>
                ) : (
                    <Link
                        to={ROUTES.instructor.editQuestion(question.courseId, question.id)}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                    >
                        {UI_TEXT.questions.card.edit}
                    </Link>
                )}

                <button
                    type="button"
                    onClick={() => onDelete(question)}
                    className="text-sm font-medium text-red-600 hover:text-red-800"
                >
                    {UI_TEXT.questions.card.delete}
                </button>
            </div>
        </article>
    );
}
