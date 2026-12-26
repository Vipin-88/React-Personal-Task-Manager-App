const storage = {
    get: () => {
        let data = localStorage.getItem(import.meta.env.VITE_APP_CONSTANT) || "{}";
        return JSON.parse(data);
    },

    set: (masterData: Record<string, unknown>) => {
        localStorage.setItem(import.meta.env.VITE_APP_CONSTANT, JSON.stringify(masterData))
    }
}

export default storage;