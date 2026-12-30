const url = import.meta.env.VITE_BASE_URL;

export const urlObject = {
    "login": {
        "method": "POST",
        "url": url + "/auth/login",
        "requiresAuth": false
    },
    "getTasks": {
        "method": "GET",
        "url": url + "/todos/user"
    },
    "addTask": {
        "method": "POST",
        "url": url + "/todos/add"
    },
    "updateTask": {
        "method": "PUT",
        "url": url + "/todos"
    },
    "deleteTask": {
        "method": "DELETE",
        "url": url + "/todos"
    }
} as const

export type EndpointName = keyof typeof urlObject;