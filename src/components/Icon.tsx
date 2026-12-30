const icons = {
    logout: "M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5 M15 7l5 5-5 5 M8 12h12",
    add: "M12 5v14M5 12h14",
    search: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0ZM15 15l5 5",
    edit: "M4 20l4.5-1L20 7.5a2.5 2.5 0 0 0-3.5-3.5L5 15.5 4 20ZM14 6.5l3.5 3.5",
    delete: "M3 6h18M9 6V3h6v3M6 6l1 14h10l1-14M10 10v6m4-6v6",
    check: "M5 12l5 5L20 7",
};

export function Icon({ name }: { name: keyof typeof icons }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0">
            <path d={icons[name]} />
        </svg>
    );
}
