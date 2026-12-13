const EMPLOYEES_STORAGE_KEY = "ems_employees";
const DUMMY_USERS_URL = "https://dummyjson.com/users?limit=50";

const DEPARTMENTS = [
    "Engineering",
    "Human Resources",
    "Product & Design",
    "Sales & Marketing",
    "Finance & Operations",
];

function mapDummyUserToEmployee(user, index) {
    const department = DEPARTMENTS[index % DEPARTMENTS.length];
    const status = index % 6 === 0 ? "inactive" : "active";

    return {
        id: user.id,
        name: `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Employee",
        email: user.email || "",
        phone: user.phone || "",
        department,
        role: user.company?.title || "Team Member",
        status,
        avatar: user.image || "",
        city: user.address?.city || "",
        companyName: user.company?.name || "Company",
        joinedAt: "2025-01-15",
        gender: user.gender || "other",
        age: Number(user.age) || 28,
        systemRole: user.role || "user",
    };
}

export function getStoredEmployees() {
    if (typeof window === "undefined") return [];

    try {
        const raw = localStorage.getItem(EMPLOYEES_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function saveEmployees(employees) {
    if (typeof window === "undefined") return;
    localStorage.setItem(EMPLOYEES_STORAGE_KEY, JSON.stringify(employees));
}

export async function fetchAndSyncEmployees({ forceRefresh = false } = {}) {
    if (!forceRefresh) {
        const existing = getStoredEmployees();
        if (existing.length > 0) {
            return existing;
        }
    }

    const response = await fetch(DUMMY_USERS_URL);
    if (!response.ok) {
        throw new Error("Failed to fetch employee records from API.");
    }

    const data = await response.json();
    const users = Array.isArray(data.users) ? data.users : [];
    const mapped = users.map((user, index) => mapDummyUserToEmployee(user, index));

    saveEmployees(mapped);
    return mapped;
}

export function getEmployeeById(id) {
    const employees = getStoredEmployees();
    return (
        employees.find((emp) => String(emp.id) === String(id)) || null
    );
}

export function createEmployee(payload) {
    const employees = getStoredEmployees();
    const maxId = employees.reduce(
        (max, item) => Math.max(max, Number(item.id) || 0),
        0
    );

    const newEmployee = {
        id: maxId + 1,
        name: payload.name.trim(),
        email: payload.email.trim(),
        phone: (payload.phone || "").trim(),
        department: payload.department,
        role: payload.role.trim(),
        status: payload.status === "inactive" ? "inactive" : "active",
        avatar: payload.avatar || "",
        city: (payload.city || "").trim(),
        companyName: (payload.companyName || "Company").trim(),
        joinedAt: payload.joinedAt || new Date().toISOString().slice(0, 10),
    };

    const updated = [newEmployee, ...employees];
    saveEmployees(updated);
    return newEmployee;
}

export function updateEmployee(id, updates) {
    const employees = getStoredEmployees();
    let updatedRecord = null;

    const updatedList = employees.map((emp) => {
        if (String(emp.id) !== String(id)) return emp;
        updatedRecord = {
            ...emp,
            ...updates,
            id: emp.id,
        };
        return updatedRecord;
    });

    saveEmployees(updatedList);
    return updatedRecord;
}

export function deleteEmployee(id) {
    const employees = getStoredEmployees();
    const filtered = employees.filter((emp) => String(emp.id) !== String(id));
    saveEmployees(filtered);
    return filtered;
}

export function getDepartmentOptions() {
    return DEPARTMENTS.map((dept) => ({ value: dept, label: dept }));
}