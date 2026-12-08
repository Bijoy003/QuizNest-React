import { api } from "@/lib/api/client";
import { isApiMode } from "@/lib/api/mode";
import { mockRequest } from "@/lib/mock-api/mockApi";
import { enrollmentRepository } from "./enrollmentRepository";
import type { Enrollment } from "../types/enrollment.types";
import type { Course } from "@/features/courses/types/course.types";
import { courseRepository } from "@/features/courses/services/courseRepository";

export const enrollmentService = {
    async getStudentEnrollments(studentId: string): Promise<Enrollment[]> {
        if (isApiMode) {
            return api.get<Enrollment[]>("/student/enrollments");
        }

        return mockRequest(() => enrollmentRepository.getByStudent(studentId));
    },

    async getCourseEnrollments(courseId: string): Promise<Enrollment[]> {
        if (isApiMode) {
            return api.get<Enrollment[]>(`/courses/${courseId}/enrollments`);
        }

        return mockRequest(() => enrollmentRepository.getByCourse(courseId));
    },

    async getEnrolledCourses(studentId: string): Promise<Course[]> {
        if (isApiMode) {
            return api.get<Course[]>("/student/courses");
        }

        return mockRequest(() => {
            const enrollments = enrollmentRepository.getByStudent(studentId);
            const courses = courseRepository.getAll();

            return enrollments
                .map((enrollment) => courses.find((course) => course.id === enrollment.courseId))
                .filter((course): course is Course => Boolean(course));
        });
    },

    async isEnrolled(courseId: string, studentId: string): Promise<boolean> {
        if (isApiMode) {
            const status = await api.get<{ isEnrolled: boolean }>(
                `/courses/${courseId}/enrollment-status`,
            );
            return status.isEnrolled;
        }

        return mockRequest(() => enrollmentRepository.isEnrolled(courseId, studentId));
    },

    async enroll(courseId: string, studentId: string): Promise<Enrollment> {
        if (isApiMode) {
            return api.post<Enrollment>(`/courses/${courseId}/enroll`);
        }

        return mockRequest(() => enrollmentRepository.enroll({ courseId, studentId }));
    },

    async unenroll(courseId: string, studentId: string): Promise<void> {
        if (isApiMode) {
            await api.delete<void>(`/courses/${courseId}/enroll`);
            return;
        }

        return mockRequest(() => enrollmentRepository.unenroll(courseId, studentId));
    },
};