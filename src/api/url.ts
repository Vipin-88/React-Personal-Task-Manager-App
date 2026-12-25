const url = import.meta.env.VITE_BASE_URL;

export const urlObject = {
    "login": {
        "method": "POST",
        "url": url + "/auth/login",
        "requiresAuth": false
    }
} as const

export type EndpointName = keyof typeof urlObject;