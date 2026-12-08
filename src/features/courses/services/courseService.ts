import { api } from "@/lib/api/client";
import { isApiMode } from "@/lib/api/mode";
import { mockRequest } from "@/lib/mock-api/mockApi";
import { courseRepository } from "./courseRepository";
import type { Course, CreateCourseRequest, UpdateCourseRequest } from "../types/course.types";
import { MESSAGES } from "@/constants";

export const courseService = {
    async getCourses(): Promise<Course[]> {
        if (isApiMode) {
            return api.get<Course[]>("/courses");
        }

        return mockRequest(() => courseRepository.getAll());
    },

    async getCoursesByInstructor(instructorId: string): Promise<Course[]> {
        if (isApiMode) {
            return api.get<Course[]>("/instructor/courses");
        }

        return mockRequest(() => courseRepository.getByInstructor(instructorId));
    },

    async getCourseById(id: string): Promise<Course> {
        if (isApiMode) {
            return api.get<Course>(`/courses/${id}`);
        }

        return mockRequest(() => {
            const course = courseRepository.getById(id);

            if (!course) throw new Error(MESSAGES.common.courseNotFound);

            return course;
        });
    },

    async createCourse(request: CreateCourseRequest, instructorId: string): Promise<Course> {
        if (isApiMode) {
            return api.post<Course>("/courses", {
                title: request.title,
                description: request.description,
            });
        }

        return mockRequest(() => {
            const title = request.title.trim();
            const description = request.description.trim();

            if (!title || !description) throw new Error(MESSAGES.course.titleRequired);

            return courseRepository.create({ title, description }, instructorId);
        });
    },

    async updateCourse(id: string, request: UpdateCourseRequest): Promise<Course> {
        if (isApiMode) {
            return api.patch<Course>(`/courses/${id}`, request);
        }

        return mockRequest(() => {
            const title = request.title.trim();
            const description = request.description.trim();

            if (!title || !description) throw new Error(MESSAGES.course.titleRequired);

            return courseRepository.update(id, { ...request, title, description });
        });
    },

    async deleteCourse(id: string): Promise<void> {
        if (isApiMode) {
            await api.delete<void>(`/courses/${id}`);
            return;
        }

        return mockRequest(() => courseRepository.delete(id));
    },
};