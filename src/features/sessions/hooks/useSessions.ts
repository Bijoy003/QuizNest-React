import { useQuery } from "@tanstack/react-query";
import { sessionService } from "../services/sessionService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useSessions() {
    return useQuery({
        queryKey: queryKeys.sessions.all,
        queryFn: () => sessionService.getAllSessions(),
    });
}

export function useCourseSessions(courseId: string) {
    return useQuery({
        queryKey: queryKeys.sessions.course(courseId),
        queryFn: () => sessionService.getSessionsByCourse(courseId),
        enabled: Boolean(courseId),
    });
}

export function useInstructorSessions(instructorId: string) {
    return useQuery({
        queryKey: queryKeys.sessions.instructor(instructorId),
        queryFn: () => sessionService.getSessionsByInstructor(instructorId),
        enabled: Boolean(instructorId),
    });
}

export function useStudentSessions(courseIds: string[]) {
    const sortedCourseIds = [...courseIds].sort();

    return useQuery({
        queryKey: queryKeys.sessions.student(sortedCourseIds),
        queryFn: () => sessionService.getSessionsByCourses(sortedCourseIds),
        enabled: courseIds.length > 0,
    });
}
