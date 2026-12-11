import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { api } from "@/lib/api/client";
import { isApiMode } from "@/lib/api/mode";
import { queryClient } from "@/lib/query/queryClient";
import type { User, UserRole } from "../types/auth.types";
import { signalLogout } from "../utils/sessionSync";
import { STORAGE_KEYS } from "@/constants";

interface AuthStore {
    user: User | null;
    isAuthenticated: boolean;
    activeRole: UserRole | null;
    isInitialized: boolean;
    setUser: (user: User) => void;
    setActiveRole: (role: UserRole) => void;
    setInitialized: (value: boolean) => void;
    clearUser: () => void;
    logout: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            activeRole: null,
            isInitialized: false,

            setUser: (user) => {
                // Drop anything cached for a previous/anonymous session so the
                // new user never sees another account's data.
                queryClient.clear();

                set({
                    user,
                    isAuthenticated: true,
                    activeRole: user.roles[0] ?? null,
                    isInitialized: true,
                });
            },

            setActiveRole: (role) => {
                const user = get().user;

                if (!user?.roles.includes(role)) return;

                set({ activeRole: role });
            },

            setInitialized: (value) => set({ isInitialized: value }),

            clearUser: () =>
                set({
                    user: null,
                    isAuthenticated: false,
                    activeRole: null,
                }),

            logout: async () => {
                try {
                    if (isApiMode) await api.post<void>("/auth/logout");
                } catch {
                    // Cookie may already be gone; clear local state regardless.
                } finally {
                    queryClient.clear();
                    set({ user: null, isAuthenticated: false, activeRole: null, isInitialized: true });
                    signalLogout();
                }
            },
        }),
        {
            name: STORAGE_KEYS.auth,
            storage: createJSONStorage(() => localStorage),
            version: 3,
            migrate: (persistedState, version) => {
                // Earlier versions stored a single `role`; promote it to `roles`.
                if (version < 2) {
                    const legacyUser = (persistedState as { user?: User & { role?: UserRole } } | undefined)?.user;

                    if (!legacyUser) {
                        return { user: null, isAuthenticated: false, activeRole: null };
                    }

                    const roles = legacyUser.roles ?? (legacyUser.role ? [legacyUser.role] : []);

                    return {
                        user: { ...legacyUser, roles },
                        isAuthenticated: roles.length > 0,
                        activeRole: roles[0] ?? null,
                    };
                }

                return persistedState as AuthStore;
            },
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
                activeRole: state.activeRole,
            }),
        },
    ),
);