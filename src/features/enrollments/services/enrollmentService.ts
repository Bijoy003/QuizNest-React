import { mockRequest } from "@/lib/mock-api/mockApi";
import { enrollmentRepository } from "./enrollmentRepository";
import type { Enrollment } from "../types/enrollment.types";
import type { Course } from "@/features/courses/types/course.types";
import { courseRepository } from "@/features/courses/services/courseRepository";

export const enrollmentService = {
    getStudentEnrollments(studentId: string): Promise<Enrollment[]> {
        return mockRequest(() => enrollmentRepository.getByStudent(studentId));
    },

    getCourseEnrollments(courseId: string): Promise<Enrollment[]> {
        return mockRequest(() => enrollmentRepository.getByCourse(courseId));
    },

    getEnrolledCourses(studentId: string): Promise<Course[]> {
        return mockRequest(() => {
            const enrollments = enrollmentRepository.getByStudent(studentId);
            const courses = courseRepository.getAll();

            return enrollments
                .map((enrollment) => courses.find((course) => course.id === enrollment.courseId))
                .filter((course): course is Course => Boolean(course));
        });
    },

    isEnrolled(courseId: string, studentId: string): Promise<boolean> {
        return mockRequest(() => enrollmentRepository.isEnrolled(courseId, studentId));
    },

    enroll(courseId: string, studentId: string): Promise<Enrollment> {
        return mockRequest(() => enrollmentRepository.enroll({ courseId, studentId }));
    },

    unenroll(courseId: string, studentId: string): Promise<void> {
        return mockRequest(() => enrollmentRepository.unenroll(courseId, studentId));
    },
};
