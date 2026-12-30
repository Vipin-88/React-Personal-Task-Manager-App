import { useDispatch, useSelector } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import { logout as logoutAction } from "../store/masterDataSlice";
import type { RootState } from "../store/store";
import { Icon } from "./Icon";

export function Header() {
    const dispatch = useDispatch();
    const queryClient = useQueryClient();
    const name = useSelector((state: RootState) => state.masterData.firstName);

    const logout = () => {
        dispatch(logoutAction());
        queryClient.clear();
    }

    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold sm:text-base">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white">
                        <Icon name="check" />
                    </span>
                    Personal Task Manager
                </div>
                <span className="ml-auto hidden text-sm text-slate-600 sm:block">{String(name ?? "")}</span>
                <button type="button" onClick={logout} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium whitespace-nowrap text-slate-600 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-indigo-600">
                    <Icon name="logout" /> Log out
                </button>
            </div>
        </header>
    );
}
