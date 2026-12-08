import type { UserRole } from "@/constants";

export type { UserRole };

export interface User {
    id: string;
    name: string;
    email: string;
    roles: UserRole[];
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    roles: UserRole[];
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    activeRole: UserRole | null;
}
