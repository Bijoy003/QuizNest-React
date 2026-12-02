import { storage } from "@/lib/storage/storage";
import type { Question, CreateQuestionRequest, UpdateQuestionRequest } from "../types/question.types";
import { MESSAGES, STORAGE_KEYS } from "@/constants";

const STORAGE_KEY = STORAGE_KEYS.questions;

function initializeQuestions(): Question[] {
    if (storage.has(STORAGE_KEY)) return storage.get<Question[]>(STORAGE_KEY, []);

    storage.set(STORAGE_KEY, []);
    return [];
}

function persistQuestions(questions: Question[]): void {
    storage.set(STORAGE_KEY, questions);
}

export const questionRepository = {
    getAll(): Question[] {
        return initializeQuestions();
    },

    getById(id: string): Question | undefined {
        return this.getAll().find((question) => question.id === id);
    },

    getByCourse(courseId: string): Question[] {
        return this.getAll().filter((question) => question.courseId === courseId);
    },

    getByInstructor(instructorId: string): Question[] {
        return this.getAll().filter((question) => question.instructorId === instructorId);
    },

    create(request: CreateQuestionRequest, instructorId: string): Question {
        const questions = this.getAll();
        const now = new Date().toISOString();

        const question: Question = {
            id: crypto.randomUUID(),
            courseId: request.courseId,
            instructorId,
            title: request.title.trim(),
            content: request.content.trim(),
            type: request.type,
            createdAt: now,
            updatedAt: now,
        };

        questions.unshift(question);
        persistQuestions(questions);

        return question;
    },

    update(id: string, request: UpdateQuestionRequest): Question {
        const questions = this.getAll();
        const index = questions.findIndex((question) => question.id === id);

        if (index === -1) throw new Error(MESSAGES.common.questionNotFound);

        const updatedQuestion: Question = {
            ...questions[index],
            title: request.title.trim(),
            content: request.content.trim(),
            type: request.type,
            updatedAt: new Date().toISOString(),
        };

        questions[index] = updatedQuestion;
        persistQuestions(questions);

        return updatedQuestion;
    },

    delete(id: string): void {
        const questions = this.getAll();
        const updatedQuestions = questions.filter((question) => question.id !== id);

        if (questions.length === updatedQuestions.length) throw new Error(MESSAGES.common.questionNotFound);

        persistQuestions(updatedQuestions);
    },

    deleteByCourse(courseId: string): void {
        const questions = this.getAll();
        persistQuestions(questions.filter((question) => question.courseId !== courseId));
    },

    reset(): void {
        storage.remove(STORAGE_KEY);
        storage.set(STORAGE_KEY, []);
    },
};
