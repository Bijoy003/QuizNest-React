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
    getQuestionsByCourse(courseId: string): Promise<Question[]> {
        return mockRequest(() => questionRepository.getByCourse(courseId));
    },

    getQuestionById(id: string): Promise<Question> {
        return mockRequest(() => {
            const question = questionRepository.getById(id);

            if (!question) throw new Error(MESSAGES.common.questionNotFound);

            return question;
        });
    },

    createQuestion(request: CreateQuestionRequest, instructorId: string): Promise<Question> {
        return mockRequest(() => {
            validateCourseOwnership(request.courseId, instructorId);

            const title = request.title.trim();
            const content = request.content.trim();

            if (title.length < 3) throw new Error(MESSAGES.question.titleMin);
            if (content.length < 20) throw new Error(MESSAGES.question.contentMin);

            return questionRepository.create({ ...request, title, content }, instructorId);
        });
    },

    updateQuestion(id: string, request: UpdateQuestionRequest, instructorId: string): Promise<Question> {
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

    deleteQuestion(id: string, instructorId: string): Promise<void> {
        return mockRequest(() => {
            const question = questionRepository.getById(id);

            if (!question) throw new Error(MESSAGES.common.questionNotFound);
            validateCourseOwnership(question.courseId, instructorId);

            questionRepository.delete(id);
        });
    },
};
