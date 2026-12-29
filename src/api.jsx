let token = null;

export function setToken(accessToken) {
    token = accessToken;
    console.log("Token received:", Boolean(token));
}

export function clearToken() {
    token = null;
    console.log("Token cleared");
}

export async function apiFetch(url, options = {}) {
    const headers = new Headers(options.headers);

    if (token && (
        new URL(url).origin === "http://localhost:8000" ||
        new URL(url).origin === "http://127.0.0.1:8000"
    )) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    console.log("Request URL:", url);
    console.log("Token available:", Boolean(token));
    console.log("Authorization attached:", headers.has("Authorization"));

    const response = await fetch(url, {
        ...options,
        headers
    });

    console.log("Response status:", response.status);

    if (response.status === 401) {
        console.warn("Unauthorized request:", url);
        clearToken();
    }

    return response;
}
