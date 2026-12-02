import { useNavigate } from "react-router";
import { useAuthStore } from "../stores/authStore";
import { getDashboardPath } from "../utils/roleRoutes";
import type { UserRole } from "../types/auth.types";
import { LABELS, USER_ROLE_VALUES } from "@/constants";

export default function RoleSwitcher() {
    const user = useAuthStore((state) => state.user);
    const activeRole = useAuthStore((state) => state.activeRole);
    const setActiveRole = useAuthStore((state) => state.setActiveRole);
    const navigate = useNavigate();

    const roles = USER_ROLE_VALUES.filter((role) => user?.roles.includes(role));

    // A single-role user has nothing to switch between.
    if (roles.length < 2) return null;

    function handleRoleSwitch(role: UserRole) {
        setActiveRole(role);
        navigate(getDashboardPath(role));
    }

    return (
        <div className="flex items-center gap-2">
            {roles.map((role) => (
                <button
                    key={role}
                    type="button"
                    onClick={() => handleRoleSwitch(role)}
                    className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                        activeRole === role ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                >
                    {LABELS.userRole[role]}
                </button>
            ))}
        </div>
    );
}
