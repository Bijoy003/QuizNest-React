import { api } from "@/lib/api/client";
import { isApiMode } from "@/lib/api/mode";
import { paginateSlice, pageQuery, type PagedResult } from "@/lib/api/pagination";
import { mockRequest } from "@/lib/mock-api/mockApi";
import { courseRepository } from "./courseRepository";
import type { Course, CreateCourseRequest, UpdateCourseRequest } from "../types/course.types";
import { MESSAGES } from "@/constants";
import { questionRepository } from "@/features/questions/services/questionRepository";

export const courseService = {
    async getCoursesPage(page: number, pageSize: number, search = ""): Promise<PagedResult<Course>> {
        if (isApiMode) {
            return api.get<PagedResult<Course>>(
                `/courses?${pageQuery(page, pageSize, { search: search.trim() || undefined })}`,
            );
        }

        return mockRequest(() => {
            const term = search.trim().toLowerCase();
            const courses = courseRepository
                .getAll()
                .filter((course) => course.isActive)
                .filter(
                    (course) =>
                        !term ||
                        course.title.toLowerCase().includes(term) ||
                        course.description.toLowerCase().includes(term),
                );

            return paginateSlice(courses, page, pageSize);
        });
    },

    async getInstructorCoursesPage(
        instructorId: string,
        page: number,
        pageSize: number,
    ): Promise<PagedResult<Course>> {
        if (isApiMode) {
            return api.get<PagedResult<Course>>(`/instructor/courses?${pageQuery(page, pageSize)}`);
        }

        return mockRequest(() =>
            paginateSlice(
                courseRepository.getByInstructor(instructorId).map((course) => ({
                    ...course,
                    questionCount: questionRepository.getByCourse(course.id).length,
                })),
                page,
                pageSize,
            ),
        );
    },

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

        return mockRequest(() =>
            courseRepository.getByInstructor(instructorId).map((course) => ({
                ...course,
                questionCount: questionRepository.getByCourse(course.id).length,
            })),
        );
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
            const patch: UpdateCourseRequest = {};

            if (request.title !== undefined) {
                const title = request.title.trim();
                if (!title) throw new Error(MESSAGES.course.titleRequired);
                patch.title = title;
            }

            if (request.description !== undefined) {
                const description = request.description.trim();
                if (!description) throw new Error(MESSAGES.course.titleRequired);
                patch.description = description;
            }

            return courseRepository.update(id, patch);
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
