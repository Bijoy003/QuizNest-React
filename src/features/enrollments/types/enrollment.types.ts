export interface Enrollment {
    id: string;
    courseId: string;
    studentId: string;
    enrolledAt: string;
}

export interface EnrollmentRequest {
    courseId: string;
    studentId: string;
}
