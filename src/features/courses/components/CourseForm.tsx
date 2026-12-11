import { useForm, useWatch } from "react-hook-form";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { courseSchema, type CourseFormValues } from "../schemas/courseSchema";
import { UI_TEXT } from "@/constants";

interface CourseFormProps {
    initialValues?: CourseFormValues;
    submitLabel?: string;
    isSubmitting?: boolean;
    onSubmit: (values: CourseFormValues) => void;
}

export default function CourseForm({
    initialValues,
    submitLabel = UI_TEXT.courses.form.defaultSubmit,
    isSubmitting = false,
    onSubmit,
}: CourseFormProps) {
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm<CourseFormValues>({
        resolver: zodResolver(courseSchema),
        defaultValues: initialValues ?? { title: "", description: "" },
    });

    const description = useWatch({ control, name: "description" }) ?? "";

    useEffect(() => {
        reset(initialValues ?? { title: "", description: "" });
    }, [initialValues, reset]);

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
                <label htmlFor="title" className="mb-2 block text-sm font-medium">
                    {UI_TEXT.courses.form.titleLabel}
                </label>
                <input
                    id="title"
                    {...register("title")}
                    placeholder={UI_TEXT.courses.form.titlePlaceholder}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
            </div>

            <div>
                <label htmlFor="description" className="mb-2 block text-sm font-medium">
                    {UI_TEXT.courses.form.descriptionLabel}
                </label>
                <textarea
                    id="description"
                    {...register("description")}
                    rows={5}
                    maxLength={5000}
                    placeholder={UI_TEXT.courses.form.descriptionPlaceholder}
                    className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                <p className="mt-1 text-right text-xs text-gray-500">{(description ?? "").length}/5000</p>
                {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSubmitting ? UI_TEXT.courses.form.saving : submitLabel}
            </button>
        </form>
    );
}
