import type { QuestionType, QuestionTypeFilter } from "@/constants";

export type { QuestionType, QuestionTypeFilter };

export interface Question {
    id: string;
    courseId: string;
    instructorId: string;
    title: string;
    content: string;
    type: QuestionType;
    createdAt: string;
    updatedAt: string;
    isUsed?: boolean;
}

export interface CreateQuestionRequest {
    courseId: string;
    title: string;
    content: string;
    type: QuestionType;
}

export interface UpdateQuestionRequest {
    title: string;
    content: string;
    type: QuestionType;
}

export interface QuestionFilters {
    searchTerm?: string;
    type?: QuestionTypeFilter;
}
