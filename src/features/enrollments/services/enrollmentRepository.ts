import { storage } from "@/lib/storage/storage";
import type { Enrollment, EnrollmentRequest } from "../types/enrollment.types";
import { courseRepository } from "@/features/courses/services/courseRepository";
import { MESSAGES, STORAGE_KEYS } from "@/constants";

const STORAGE_KEY = STORAGE_KEYS.enrollments;

function initializeEnrollments(): Enrollment[] {
    return storage.get<Enrollment[]>(STORAGE_KEY, []);
}

function persistEnrollments(enrollments: Enrollment[]): void {
    storage.set(STORAGE_KEY, enrollments);
}

export const enrollmentRepository = {
    getAll(): Enrollment[] {
        return initializeEnrollments();
    },

    getByStudent(studentId: string): Enrollment[] {
        return this.getAll().filter((enrollment) => enrollment.studentId === studentId);
    },

    getByCourse(courseId: string): Enrollment[] {
        return this.getAll().filter((enrollment) => enrollment.courseId === courseId);
    },

    isEnrolled(courseId: string, studentId: string): boolean {
        return this.getAll().some(
            (enrollment) => enrollment.courseId === courseId && enrollment.studentId === studentId,
        );
    },

    enroll(request: EnrollmentRequest): Enrollment {
        const enrollments = this.getAll();

        if (this.isEnrolled(request.courseId, request.studentId)) {
            throw new Error(MESSAGES.enrollment.alreadyEnrolled);
        }

        const course = courseRepository.getById(request.courseId);

        if (!course) throw new Error(MESSAGES.common.courseNotFound);
        if (!course.isActive) throw new Error(MESSAGES.enrollment.inactive);
        if (course.instructorId === request.studentId) throw new Error(MESSAGES.enrollment.instructorCannotEnroll);

        const enrollment: Enrollment = {
            id: crypto.randomUUID(),
            courseId: request.courseId,
            studentId: request.studentId,
            enrolledAt: new Date().toISOString(),
        };

        enrollments.push(enrollment);
        persistEnrollments(enrollments);

        return enrollment;
    },

    unenroll(courseId: string, studentId: string): void {
        const enrollments = this.getAll();
        const updatedEnrollments = enrollments.filter(
            (enrollment) => !(enrollment.courseId === courseId && enrollment.studentId === studentId),
        );

        if (enrollments.length === updatedEnrollments.length) throw new Error(MESSAGES.enrollment.notFound);

        persistEnrollments(updatedEnrollments);
    },
};
