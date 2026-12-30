import { useState } from 'react'
import { useMutation } from "@tanstack/react-query";
import toast from 'react-hot-toast';
import { apiRequest } from '../api/axiosInstance';
import loader from "../utils/loader";
import { useDispatch } from "react-redux";
import { setMasterData } from "../store/masterDataSlice";
import { useNavigate } from "react-router-dom";

const inputClass = 'w-full cursor-text rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 placeholder:text-slate-400 hover:border-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-100 motion-safe:transition-colors'

export function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [submit, setSubmit] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const loginSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        setSubmit(true);
        if (!username.trim() || !password.trim()) return;
        loader.start();
        const payload = { username, password };
        loginSave.mutate(payload);
    }

    const loginSave = useMutation({
        mutationFn: (payload: { username: string; password: string }) => apiRequest("login", {
            body: payload
        }),
        onSuccess: data => {
            const { id, username, firstName, lastName, email, image } = data;
            dispatch(setMasterData({ id, username, firstName, lastName, email, image }));
            navigate("/dashboard", { replace: true })
            toast.success(data?.firstName + " Welcome back!");
        },
        onError: error => {
            toast.error(error?.message || "Unable to login");
        },
        onSettled: () => {
            loader.stop();
        }
    })

    return (
        <main className="grid min-h-dvh place-items-center bg-linear-to-br from-indigo-100 via-slate-50 to-teal-50 px-4 py-10">
            <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-indigo-950/5 sm:p-10">
                <div className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                    <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-indigo-600">
                        <span className="h-4 w-2 -translate-y-0.5 rotate-45 border-r-[3px] border-b-[3px] border-white" />
                    </span>
                    Personal Task Manager
                </div>

                <h1 className="mt-8 text-3xl font-bold tracking-tight text-slate-950">Welcome back</h1>
                <p className="mt-2 text-slate-600">Log in to pick up where you left off.</p>

                <form onSubmit={loginSubmit} className="mt-8 space-y-5">
                    <div>
                        <label htmlFor="userName" className="mb-2 block w-fit cursor-pointer text-sm font-semibold text-slate-800">
                            UserName
                        </label>
                        <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" id="userName" autoComplete="username" placeholder="Enter your username" className={inputClass} />
                        {!username.trim() && submit && <p className="text-red-500">username is required</p>}
                    </div>
                    <div>
                        <label htmlFor="userPassword" className="mb-2 block w-fit cursor-pointer text-sm font-semibold text-slate-800">
                            Password
                        </label>
                        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" id="userPassword" autoComplete="current-password" placeholder="Enter your password" className={inputClass} />
                        {!password.trim() && submit && <p className="text-red-500">Password is required</p>}
                    </div>
                    <button type="submit" disabled={loginSave.isPending} className="mt-2 w-full cursor-pointer rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white shadow-sm enabled:hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 enabled:active:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 motion-safe:transition motion-safe:enabled:active:scale-[0.99]" >
                        Log in
                    </button>
                </form>
            </section>
        </main>
    )
}
