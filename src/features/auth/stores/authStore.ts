import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User, UserRole } from "../types/auth.types";
import { STORAGE_KEYS } from "@/constants";

interface AuthStore {
    user: User | null;
    isAuthenticated: boolean;
    activeRole: UserRole | null;
    setUser: (user: User) => void;
    setActiveRole: (role: UserRole) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            activeRole: null,

            setUser: (user) => set({ user, isAuthenticated: true, activeRole: user.roles[0] ?? null }),

            setActiveRole: (role) => {
                const user = get().user;

                if (!user?.roles.includes(role)) return;

                set({ activeRole: role });
            },

            logout: () => set({ user: null, isAuthenticated: false, activeRole: null }),
        }),
        {
            name: STORAGE_KEYS.auth,
            storage: createJSONStorage(() => localStorage),
            version: 2,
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
