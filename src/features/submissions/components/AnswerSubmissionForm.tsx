import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submissionSchema, type SubmissionFormValues } from "../schemas/submissionSchema";
import { useSubmitAnswer } from "../hooks/useSubmitAnswer";
import type { SessionSubmission } from "../types/submission.types";
import { QUESTION_TYPES, UI_TEXT } from "@/constants";

const DRAFT_PREFIX = "quiznest:draft:";

function draftKey(sessionId: string): string {
    return `${DRAFT_PREFIX}${sessionId}`;
}

function readDraft(sessionId: string): string {
    try {
        return sessionStorage.getItem(draftKey(sessionId)) ?? "";
    } catch {
        return "";
    }
}

function writeDraft(sessionId: string, value: string): void {
    try {
        if (value) sessionStorage.setItem(draftKey(sessionId), value);
        else sessionStorage.removeItem(draftKey(sessionId));
    } catch {
        // Storage can be full or blocked; drafts are best-effort.
    }
}

interface AnswerSubmissionFormProps {
    sessionId: string;
    studentId: string;
    questionType: "SHORT_ANSWER" | "LONG_ANSWER";
    existingSubmission?: SessionSubmission;
}

export function AnswerSubmissionForm({
    sessionId,
    studentId,
    questionType,
    existingSubmission,
}: AnswerSubmissionFormProps) {
    const submitAnswer = useSubmitAnswer(studentId);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<SubmissionFormValues>({
        resolver: zodResolver(submissionSchema),
        defaultValues: { answer: existingSubmission?.answer ?? readDraft(sessionId) },
    });

    const answer = useWatch({ control, name: "answer" }) ?? "";

    // Keep the typed answer in sessionStorage so an expired session, a reload,
    // or a redirect to login does not lose it.
    useEffect(() => {
        if (existingSubmission) {
            writeDraft(sessionId, "");
            return;
        }

        writeDraft(sessionId, answer ?? "");
    }, [answer, existingSubmission, sessionId]);

    async function onSubmit(values: SubmissionFormValues) {
        await submitAnswer.mutateAsync({ sessionId, answer: values.answer });
        writeDraft(sessionId, "");
    }

    if (existingSubmission) {
        return (
            <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                <h3 className="font-semibold text-green-800">{UI_TEXT.submissions.form.submittedTitle}</h3>
                <p className="mt-1 text-sm text-green-700">{UI_TEXT.submissions.form.submittedDescription}</p>
                <div className="mt-4 rounded-lg bg-white p-4">
                    <p className="whitespace-pre-wrap text-sm">{existingSubmission.answer}</p>
                </div>
                <p className="mt-3 text-xs text-green-700">
                    {UI_TEXT.submissions.form.submittedAt} {new Date(existingSubmission.submittedAt).toLocaleString()}
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label htmlFor="answer" className="mb-2 block font-medium">
                    {UI_TEXT.submissions.form.label}
                </label>
                {questionType === QUESTION_TYPES.SHORT_ANSWER ? (
                    <input
                        id="answer"
                        {...register("answer")}
                        maxLength={5000}
                        className="w-full rounded-lg border p-3"
                        placeholder={UI_TEXT.submissions.form.shortPlaceholder}
                        disabled={submitAnswer.isPending}
                    />
                ) : (
                    <textarea
                        id="answer"
                        {...register("answer")}
                        rows={8}
                        maxLength={5000}
                        className="w-full rounded-lg border p-3"
                        placeholder={UI_TEXT.submissions.form.longPlaceholder}
                        disabled={submitAnswer.isPending}
                    />
                )}
                <p className="mt-1 text-right text-xs text-gray-500">{(answer ?? "").length}/5000</p>
                {errors.answer && <p className="mt-1 text-sm text-red-500">{errors.answer.message}</p>}
            </div>

            {submitAnswer.isError && <p className="text-sm text-red-500">{submitAnswer.error.message}</p>}

            <button
                type="submit"
                disabled={submitAnswer.isPending}
                className="rounded-lg bg-indigo-600 px-5 py-3 text-white disabled:opacity-50"
            >
                {submitAnswer.isPending ? UI_TEXT.submissions.form.submitting : UI_TEXT.submissions.form.submit}
            </button>
        </form>
    );
}