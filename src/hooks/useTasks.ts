import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { apiRequest } from "../api/axiosInstance";

export type Task = {
    id: number;
    todo: string;
    completed: boolean;
    category: string;
};

type TaskChange = {
    action: "add" | "update" | "delete";
    task: Task;
};

export function useTasks(userId: number) {
    const client = useQueryClient();
    const queryKey = ["tasks", userId];

    const tasks = useQuery({
        queryKey,
        queryFn: async (): Promise<Task[]> => {
            const data = await apiRequest("getTasks", { pathVariable: "/" + userId, params: { limit: 0 } });
            return data.todos.map((task: Task) => ({ ...task, category: "General" }));
        },
        // DummyJSON simulates writes. Refetching would undo the user's edits.
        staleTime: Infinity,
        retry: 1,
    });

    const save = useMutation({
        mutationFn: async ({ action, task }: TaskChange) => {
            const { id, todo, completed } = task;
            const pathVariable = "/" + id;

            if (action === "add") return apiRequest("addTask", { body: { todo, completed, userId } });

            // DummyJSON never stores new tasks, so negative IDs exist only in the cache.
            if (id < 0) return;
            if (action === "delete") return apiRequest("deleteTask", { pathVariable });
            return apiRequest("updateTask", { pathVariable, body: { todo, completed } });
        },
        onSuccess: (_, { action, task }) => {
            client.setQueryData<Task[]>(queryKey, (current = []) => {
                if (action === "add") return [{ ...task, id: -Date.now() }, ...current];
                if (action === "delete") return current.filter(item => item.id !== task.id);
                return current.map(item => item.id === task.id ? task : item);
            });
            toast.success(action === "delete" ? "Task deleted" : "Task saved");
        },
        onError: error => toast.error(error.message || "Could not save changes"),
    });

    return { tasks, save };
}
