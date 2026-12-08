import { api } from "@/lib/api/client";
import { isApiMode } from "@/lib/api/mode";
import { mockRequest } from "@/lib/mock-api/mockApi";
import { courseRepository } from "@/features/courses/services/courseRepository";
import { questionRepository } from "./questionRepository";
import type { Question, CreateQuestionRequest, UpdateQuestionRequest } from "../types/question.types";
import { MESSAGES } from "@/constants";

function validateCourseOwnership(courseId: string, instructorId: string): void {
    const course = courseRepository.getById(courseId);

    if (!course) throw new Error(MESSAGES.common.courseNotFound);
    if (course.instructorId !== instructorId) throw new Error(MESSAGES.common.notAuthorizedCourse);
}

export const questionService = {
    async getQuestionsByCourse(courseId: string): Promise<Question[]> {
        if (isApiMode) {
            return api.get<Question[]>(`/courses/${courseId}/questions`);
        }

        return mockRequest(() => questionRepository.getByCourse(courseId));
    },

    async getQuestionById(id: string): Promise<Question> {
        if (isApiMode) {
            return api.get<Question>(`/questions/${id}`);
        }

        return mockRequest(() => {
            const question = questionRepository.getById(id);

            if (!question) throw new Error(MESSAGES.common.questionNotFound);

            return question;
        });
    },

    async createQuestion(request: CreateQuestionRequest, instructorId: string): Promise<Question> {
        if (isApiMode) {
            return api.post<Question>(`/courses/${request.courseId}/questions`, {
                title: request.title,
                content: request.content,
                type: request.type,
            });
        }

        return mockRequest(() => {
            validateCourseOwnership(request.courseId, instructorId);

            const title = request.title.trim();
            const content = request.content.trim();

            if (title.length < 3) throw new Error(MESSAGES.question.titleMin);
            if (content.length < 20) throw new Error(MESSAGES.question.contentMin);

            return questionRepository.create({ ...request, title, content }, instructorId);
        });
    },

    async updateQuestion(id: string, request: UpdateQuestionRequest, instructorId: string): Promise<Question> {
        if (isApiMode) {
            return api.patch<Question>(`/questions/${id}`, request);
        }

        return mockRequest(() => {
            const existingQuestion = questionRepository.getById(id);

            if (!existingQuestion) throw new Error(MESSAGES.common.questionNotFound);
            validateCourseOwnership(existingQuestion.courseId, instructorId);

            const title = request.title.trim();
            const content = request.content.trim();

            if (title.length < 3) throw new Error(MESSAGES.question.titleMin);
            if (content.length < 20) throw new Error(MESSAGES.question.contentMin);

            return questionRepository.update(id, { ...request, title, content });
        });
    },

    async deleteQuestion(id: string, instructorId: string): Promise<void> {
        if (isApiMode) {
            await api.delete<void>(`/questions/${id}`);
            return;
        }

        return mockRequest(() => {
            const question = questionRepository.getById(id);

            if (!question) throw new Error(MESSAGES.common.questionNotFound);
            validateCourseOwnership(question.courseId, instructorId);

            questionRepository.delete(id);
        });
    },
};