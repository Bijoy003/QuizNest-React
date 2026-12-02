import { useQuery } from "@tanstack/react-query";
import { sessionService } from "../services/sessionService";
import { queryKeys } from "@/lib/query/queryKeys";

export function useSession(id: string) {
    return useQuery({
        queryKey: queryKeys.sessions.detail(id),
        queryFn: () => sessionService.getSessionById(id),
        enabled: Boolean(id),
    });
}
