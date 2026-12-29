const API_BASE_URL = import.meta.env.VITE_API_URL ?? "/api";

let token = null;

// JWT token management
export function setToken(accessToken) {
    token = accessToken;
}

export function clearToken() {
    token = null;
}

// Centralized API requests
export async function apiFetch(path, options = {}) {
    if (!path.startsWith("/") || path.startsWith("//")) {
        throw new Error("Invalid API path");
    }

    const headers = new Headers(options.headers);

    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers
    });

    if (response.status === 401) {
        clearToken();
    }

    return response;
}