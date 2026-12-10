import { api, ApiError } from "@/lib/api/client";
import { isApiMode } from "@/lib/api/mode";
import { mockRequest } from "../../../lib/mock-api/mockApi";
import { storage } from "../../../lib/storage/storage";
import type { LoginRequest, RegisterRequest, User } from "../types/auth.types";
import { DEMO_USERS, MESSAGES, STORAGE_KEYS, USER_ROLES } from "@/constants";
import { useAuthStore } from "../stores/authStore";

const DEMO_ACCOUNTS: User[] = [DEMO_USERS.instructor, DEMO_USERS.student, DEMO_USERS.mentor].map((user) => ({
    ...user,
    roles: [...user.roles],
}));

function normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
}

function readAccounts(): User[] {
    return storage.get<User[]>(STORAGE_KEYS.accounts, []);
}

function writeAccounts(accounts: User[]): void {
    storage.set(STORAGE_KEYS.accounts, accounts);
}

function findAccount(email: string): User | undefined {
    return [...readAccounts(), ...DEMO_ACCOUNTS].find((account) => normalizeEmail(account.email) === email);
}

function nameFromEmail(email: string): string {
    const [localPart = "Learner"] = email.split("@");

    return localPart
        .split(/[._-]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export const authService = {
    async login(request: LoginRequest): Promise<User> {
        if (isApiMode) {
            return api.post<User>("/auth/login", {
                email: request.email,
                password: request.password,
            });
        }

        return mockRequest(() => {
            const email = normalizeEmail(request.email);

            if (!email || !email.includes("@")) {
                throw new Error(MESSAGES.auth.invalidEmail);
            }

            const account = findAccount(email);

            if (account) {
                return { ...account, roles: [...account.roles] };
            }

            // Unknown emails behave like a freshly created student account.
            return {
                id: `user-${email}`,
                name: nameFromEmail(email),
                email,
                roles: [USER_ROLES.STUDENT],
            };
        });
    },

    async register(request: RegisterRequest): Promise<User> {
        if (isApiMode) {
            return api.post<User>("/auth/register", {
                name: request.name,
                email: request.email,
                password: request.password,
                roles: request.roles,
            });
        }

        return mockRequest(() => {
            const email = normalizeEmail(request.email);
            const name = request.name.trim();
            const roles = [...new Set(request.roles)];

            if (!email || !email.includes("@")) {
                throw new Error(MESSAGES.auth.invalidEmail);
            }

            if (name.length < 2) {
                throw new Error(MESSAGES.auth.nameMin);
            }

            if (roles.length === 0) {
                throw new Error(MESSAGES.auth.rolesRequired);
            }

            if (findAccount(email)) {
                throw new Error(MESSAGES.auth.emailTaken);
            }

            const user: User = {
                id: `user-${email}`,
                name,
                email,
                roles,
            };

            writeAccounts([...readAccounts(), user]);

            return { ...user, roles: [...user.roles] };
        });
    },

    async getCurrentUser(): Promise<User | null> {
        if (!isApiMode) return null;

        try {
            return await api.get<User>("/auth/me");
        } catch (error) {
            if (error instanceof ApiError && error.status === 401) {
                await authService.logout();
                return null;
            }

            throw error;
        }
    },

    async logout(): Promise<void> {
        await useAuthStore.getState().logout();
    }
};