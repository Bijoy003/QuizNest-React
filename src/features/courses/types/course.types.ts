export interface Course {
    id: string;
    title: string;
    description: string;
    instructorId: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
    questionCount?: number;
}

export interface CreateCourseRequest {
    title: string;
    description: string;
}

export interface UpdateCourseRequest {
    title?: string;
    description?: string;
    isActive?: boolean;
}

export interface CourseFilters {
    searchTerm?: string;
    activeOnly?: boolean;
}
