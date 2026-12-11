import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { questionSchema, type QuestionFormValues } from "../schemas/questionSchema";
import { LABELS, QUESTION_TYPES, UI_TEXT } from "@/constants";

interface QuestionFormProps {
    initialValues?: QuestionFormValues;
    submitLabel?: string;
    isSubmitting?: boolean;
    onSubmit: (values: QuestionFormValues) => void;
}

export default function QuestionForm({
    initialValues,
    submitLabel = UI_TEXT.questions.form.defaultSubmit,
    isSubmitting = false,
    onSubmit,
}: QuestionFormProps) {
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm<QuestionFormValues>({
        resolver: zodResolver(questionSchema),
        defaultValues: initialValues ?? { title: "", content: "", type: QUESTION_TYPES.SHORT_ANSWER },
    });

    const content = useWatch({ control, name: "content" }) ?? "";

    useEffect(() => {
        reset(initialValues ?? { title: "", content: "", type: QUESTION_TYPES.SHORT_ANSWER });
    }, [initialValues, reset]);

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
                <label htmlFor="title" className="mb-2 block text-sm font-medium text-gray-700">
                    {UI_TEXT.questions.form.titleLabel}
                </label>
                <input
                    id="title"
                    {...register("title")}
                    placeholder={UI_TEXT.questions.form.titlePlaceholder}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
            </div>

            <div>
                <label htmlFor="type" className="mb-2 block text-sm font-medium text-gray-700">
                    {UI_TEXT.questions.form.typeLabel}
                </label>
                <select
                    id="type"
                    {...register("type")}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                    <option value={QUESTION_TYPES.SHORT_ANSWER}>{LABELS.questionType.SHORT_ANSWER}</option>
                    <option value={QUESTION_TYPES.LONG_ANSWER}>{LABELS.questionType.LONG_ANSWER}</option>
                </select>
                {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>}
            </div>

            <div>
                <label htmlFor="content" className="mb-2 block text-sm font-medium text-gray-700">
                    {UI_TEXT.questions.form.contentLabel}
                </label>
                <textarea
                    id="content"
                    {...register("content")}
                    rows={7}
                    maxLength={5000}
                    placeholder={UI_TEXT.questions.form.contentPlaceholder}
                    className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                <p className="mt-1 text-right text-xs text-gray-500">{(content ?? "").length}/5000</p>
                {errors.content && <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>}
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSubmitting ? UI_TEXT.questions.form.saving : submitLabel}
            </button>
        </form>
    );
}
