const AUTH_STORAGE_KEY = "ems_auth_user";
const AUTH_COOKIE_NAME = "ems_auth";

export const DEMO_CREDENTIALS = {
    email: "hr@gmail.com",
    password: "12345",
    name: "HR Admin",
    role: "HR Administrator",
};

export function getAuthUser() {
    if (typeof window === "undefined") return null;

    try {
        const raw = localStorage.getItem(AUTH_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function loginUser({ email, password }) {
    const trimmedEmail = email.trim().toLowerCase();

    if (
        trimmedEmail !== DEMO_CREDENTIALS.email ||
        password !== DEMO_CREDENTIALS.password
    ) {
        return {
            ok: false,
            error: "Invalid email or password.",
        };
    }

    const user = {
        name: DEMO_CREDENTIALS.name,
        email: DEMO_CREDENTIALS.email,
        role: DEMO_CREDENTIALS.role,
        loggedInAt: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
        document.cookie = `${AUTH_COOKIE_NAME}=1; path=/; max-age=86400; SameSite=Lax`;
    }

    return { ok: true, user };
}

export function logoutUser() {
    if (typeof window !== "undefined") {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
    }
}