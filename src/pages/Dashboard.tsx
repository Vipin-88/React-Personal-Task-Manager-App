import { useTasks, type Task } from "../hooks/useTasks";
import { useState } from "react";
import { AddTaskModal } from "../components/AddTaskModal";
import { Header } from "../components/Header";
import { Icon } from "../components/Icon";

const pageSize = 6;
const emptyTask: Task = { id: 0, todo: "", completed: false, category: "General" };
const categoryColors: Record<string, string> = {
    General: "bg-slate-100 text-slate-700",
    Work: "bg-indigo-50 text-indigo-700",
    Personal: "bg-amber-50 text-amber-800",
    Learning: "bg-teal-50 text-teal-800",
};

export function Dashboard({ userId }: { userId: number }) {
    const { tasks, save } = useTasks(userId);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<Task | null>(null);

    const allTasks = tasks.data ?? [];
    const searchText = search.trim().toLowerCase();
    const filtered = allTasks.filter(task => {
        const status = task.completed ? "Completed" : "Pending";
        return (filter === "All" || filter === status) && task.todo.toLowerCase().includes(searchText);
    });
    const pages = Math.ceil(filtered.length / pageSize);
    const currentPage = Math.min(page, pages || 1);
    const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const saveTask = (task: Task) => {
        const action = task.id ? "update" : "add";
        save.mutate({ action, task }, {
            onSuccess: () => {
                setSelected(null);
                if (action === "add") {
                    setPage(1);
                    setFilter("All");
                    setSearch("");
                }
            }
        });
    }

    const toggleTask = (task: Task) => {
        save.mutate({ action: "update", task: { ...task, completed: !task.completed } });
    }

    const deleteTask = (task: Task) => {
        if (window.confirm("Delete this task?")) {
            save.mutate({ action: "delete", task });
        }
    }

    return (
        <div className="text-slate-900">
            <Header />

            <main className="p-4">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-semibold">My tasks</h1>
                        <p className="text-sm text-slate-600">{allTasks.filter(task => task.completed).length} of {allTasks.length} completed</p>
                    </div>
                    <button type="button" onClick={() => setSelected(emptyTask)} disabled={!tasks.data || save.isPending} className="flex items-center gap-1 cursor-pointer rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white enabled:hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">
                        <Icon name="add" /> Add task
                    </button>
                </div>
                <div className="rounded-lg border border-slate-200">
                    <div className="flex flex-col-reverse gap-4 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div role="group" aria-label="Filter tasks" className="flex rounded-xl bg-slate-100 p-1 text-sm font-medium">
                            {["All", "Pending", "Completed"].map(status => (
                                <button key={status} type="button" onClick={() => { setFilter(status); setPage(1); }} aria-pressed={status === filter} className="flex-1 cursor-pointer rounded-lg px-2 py-1.5 aria-pressed:bg-white aria-pressed:text-indigo-700 aria-pressed:shadow-sm sm:px-4">
                                    {status}
                                </button>
                            ))}
                        </div>
                        <label className="flex cursor-text items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-slate-500 focus-within:border-indigo-500 sm:w-60">
                            <Icon name="search" />
                            <input type="search" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} aria-label="Search tasks" placeholder="Search tasks" className="min-w-0 flex-1 text-sm text-slate-900 outline-none" />
                        </label>
                    </div>
                    {tasks.isPending && <p role="status" className="p-6 text-center">Loading tasks...</p>}
                    {tasks.isError && (
                        <div role="alert" className="p-6 text-center">
                            Could not load tasks. <button onClick={() => tasks.refetch()} className="cursor-pointer text-indigo-700 underline">Retry</button>
                        </div>
                    )}
                    {tasks.isSuccess && !filtered.length && <p className="p-6 text-center text-slate-500">{allTasks.length ? "No matching tasks." : "Add your first task to get started."}</p>}
                    <ul className="divide-y divide-slate-100">
                        {visible.map(task => (
                            <li key={task.id} className="flex items-center gap-2 px-3 py-3 hover:bg-slate-50 sm:gap-5">
                                <div className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-1.5">
                                    <label className="flex w-full cursor-pointer items-center gap-3 sm:w-auto sm:flex-1">
                                        <input type="checkbox" checked={task.completed} disabled={save.isPending} onChange={() => toggleTask(task)} className="peer size-5 shrink-0 cursor-pointer accent-indigo-600" />
                                        <span className="break-words text-sm font-medium peer-checked:text-slate-500 peer-checked:line-through sm:text-base">{task.todo}</span>
                                    </label>
                                    <span className={`ml-8 rounded-full px-2.5 py-1 text-xs font-medium sm:ml-0 ${categoryColors[task.category]}`}>{task.category}</span>
                                </div>
                                <div className="flex">
                                    <button type="button" onClick={() => setSelected(task)} disabled={save.isPending} aria-label={`Edit ${task.todo}`} className="cursor-pointer rounded-lg p-2 text-slate-500 disabled:cursor-not-allowed disabled:opacity-50 hover:text-indigo-700"><Icon name="edit" /></button>
                                    <button type="button" onClick={() => deleteTask(task)} disabled={save.isPending} aria-label={`Delete ${task.todo}`} className="cursor-pointer rounded-lg p-2 text-slate-500 disabled:cursor-not-allowed disabled:opacity-50 hover:text-rose-700"><Icon name="delete" /></button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    {pages > 1 && (
                        <nav aria-label="Task pages" className="flex items-center justify-center gap-4 border-t border-slate-200 p-3 text-sm">
                            <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className="cursor-pointer text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">Previous</button>
                            <span>Page {currentPage} of {pages}</span>
                            <button disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)} className="cursor-pointer text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">Next</button>
                        </nav>
                    )}
                </div>
                {selected && <AddTaskModal task={selected} saving={save.isPending} onSave={saveTask} onClose={() => setSelected(null)} />}
            </main>
        </div>
    );
}
