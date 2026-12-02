export const queryKeys = {
    courses: {
        all: ["courses"] as const,
        detail: (id: string) => ["courses", "detail", id] as const,
        instructor: (instructorId: string) => ["courses", "instructor", instructorId] as const,
    },
    enrollments: {
        all: ["enrollments"] as const,
        student: (studentId: string) => ["enrollments", "student", studentId] as const,
        course: (courseId: string) => ["enrollments", "course", courseId] as const,
    },
    questions: {
        all: ["questions"] as const,
        course: (courseId: string) => ["questions", "course", courseId] as const,
        detail: (id: string) => ["questions", "detail", id] as const,
    },
    sessions: {
        all: ["sessions"] as const,
        detail: (id: string) => ["sessions", "detail", id] as const,
        course: (courseId: string) => ["sessions", "course", courseId] as const,
        instructor: (instructorId: string) => ["sessions", "instructor", instructorId] as const,
        student: (courseIds: string[]) => ["sessions", "student", [...courseIds].sort()] as const,
    },
    submissions: {
        all: ["submissions"] as const,
        session: (sessionId: string) => ["submissions", "session", sessionId] as const,
        student: (studentId: string) => ["submissions", "student", studentId] as const,
        studentSession: (studentId: string, sessionId: string) =>
            ["submissions", "student", studentId, "session", sessionId] as const,
    },
};
