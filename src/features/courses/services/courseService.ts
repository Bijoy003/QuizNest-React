import { mockRequest } from "@/lib/mock-api/mockApi";
import { courseRepository } from "./courseRepository";
import type { Course, CreateCourseRequest, UpdateCourseRequest } from "../types/course.types";
import { MESSAGES } from "@/constants";

export const courseService = {
    getCourses(): Promise<Course[]> {
        return mockRequest(() => courseRepository.getAll());
    },

    getCoursesByInstructor(instructorId: string): Promise<Course[]> {
        return mockRequest(() => courseRepository.getByInstructor(instructorId));
    },

    getCourseById(id: string): Promise<Course> {
        return mockRequest(() => {
            const course = courseRepository.getById(id);

            if (!course) throw new Error(MESSAGES.common.courseNotFound);

            return course;
        });
    },

    createCourse(request: CreateCourseRequest, instructorId: string): Promise<Course> {
        return mockRequest(() => {
            const title = request.title.trim();
            const description = request.description.trim();

            if (!title || !description) throw new Error(MESSAGES.course.titleRequired);

            return courseRepository.create({ title, description }, instructorId);
        });
    },

    updateCourse(id: string, request: UpdateCourseRequest): Promise<Course> {
        return mockRequest(() => {
            const title = request.title.trim();
            const description = request.description.trim();

            if (!title || !description) throw new Error(MESSAGES.course.titleRequired);

            return courseRepository.update(id, { ...request, title, description });
        });
    },

    deleteCourse(id: string): Promise<void> {
        return mockRequest(() => courseRepository.delete(id));
    },
};
