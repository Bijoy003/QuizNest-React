import { storage } from "@/lib/storage/storage";
import type { Course, CreateCourseRequest, UpdateCourseRequest } from "../types/course.types";
import { MESSAGES, SEED_COURSES, STORAGE_KEYS } from "@/constants";

const STORAGE_KEY = STORAGE_KEYS.courses;

const seedCourses: Course[] = SEED_COURSES.map((course) => ({
    ...course,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isActive: true,
}));

function initializeCourses(): Course[] {
    if (storage.has(STORAGE_KEY)) return storage.get<Course[]>(STORAGE_KEY, []);

    storage.set(STORAGE_KEY, seedCourses);
    return seedCourses;
}

function persistCourses(courses: Course[]): void {
    storage.set(STORAGE_KEY, courses);
}

export const courseRepository = {
    getAll(): Course[] {
        return initializeCourses();
    },

    getById(id: string): Course | undefined {
        return this.getAll().find((course) => course.id === id);
    },

    getByInstructor(instructorId: string): Course[] {
        return this.getAll().filter((course) => course.instructorId === instructorId);
    },

    create(request: CreateCourseRequest, instructorId: string): Course {
        const courses = this.getAll();
        const now = new Date().toISOString();

        const course: Course = {
            id: crypto.randomUUID(),
            title: request.title,
            description: request.description,
            instructorId,
            createdAt: now,
            updatedAt: now,
            isActive: true,
        };

        courses.unshift(course);
        persistCourses(courses);

        return course;
    },

    update(id: string, request: UpdateCourseRequest): Course {
        const courses = this.getAll();
        const index = courses.findIndex((course) => course.id === id);

        if (index === -1) throw new Error(MESSAGES.common.courseNotFound);

        const updatedCourse: Course = {
            ...courses[index],
            ...request,
            updatedAt: new Date().toISOString(),
        };

        courses[index] = updatedCourse;
        persistCourses(courses);

        return updatedCourse;
    },

    delete(id: string): void {
        const courses = this.getAll();
        const updatedCourses = courses.filter((course) => course.id !== id);

        if (courses.length === updatedCourses.length) throw new Error(MESSAGES.common.courseNotFound);

        persistCourses(updatedCourses);
    },

    reset(): void {
        storage.remove(STORAGE_KEY);
        storage.set(STORAGE_KEY, seedCourses);
    },
};
