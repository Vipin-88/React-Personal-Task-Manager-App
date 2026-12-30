import { useState } from "react";
import type { Task } from "../hooks/useTasks";

interface Props {
    task: Task;
    saving: boolean;
    onSave: (task: Task) => void;
    onClose: () => void;
}

const openDialog = (dialog: HTMLDialogElement | null) => {
    dialog?.showModal();
}

export function AddTaskModal({ task, saving, onSave, onClose }: Props) {
    const [title, setTitle] = useState(task.todo);
    const [category, setCategory] = useState(task.category);

    const taskSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!title.trim() || saving) return;
        onSave({ ...task, todo: title.trim(), category });
    }

    return (
        <dialog ref={openDialog} onClose={onClose} aria-labelledby="task-title" className="m-auto w-11/12 max-w-md rounded-xl p-5 backdrop:bg-black/30">
            <form onSubmit={taskSubmit} className="space-y-4">
                <h2 id="task-title" className="text-lg font-semibold">{task.id ? "Edit task" : "Add task"}</h2>
                <label className="block text-sm font-medium">
                    Task name
                    <input value={title} onChange={e => setTitle(e.target.value)} required placeholder="What needs to be done?" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-indigo-600" />
                </label>
                <label className="block text-sm font-medium">
                    Category
                    <select value={category} onChange={e => setCategory(e.target.value)} className="mt-1 w-full cursor-pointer rounded-lg border border-slate-300 px-3 py-2 focus:outline-indigo-600">
                        {["General", "Work", "Personal", "Learning"].map(name => <option key={name}>{name}</option>)}
                    </select>
                </label>
                <div className="flex justify-end gap-2 text-sm">
                    <button type="button" onClick={event => event.currentTarget.closest("dialog")?.close()} className="cursor-pointer rounded-lg px-3 py-2 hover:bg-slate-100">Cancel</button>
                    <button type="submit" disabled={saving || !title.trim()} className="cursor-pointer rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white enabled:hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">{saving ? "Saving..." : "Save task"}</button>
                </div>
            </form>
        </dialog>
    );
}
