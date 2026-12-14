# HR Employee Management Dashboard

A frontend HR Employee Management Dashboard built with **Next.js (App Router)**, **Tailwind CSS**, and **`localStorage`** persistence, backed by DummyJSON user data for initial seeding and reset support.

**Live Demo:** https://employee-management-system-rust-five.vercel.app

## Features

- **Authentication Flow:** Login (`/login`) and sign-out support using `ems_auth` session storage/cookie state, with clean redirect and loading state handling.
- **Employee CRUD Management:**
    - **List (`/employees`):** Browse employees synced to `localStorage` (`ems_employees`).
    - **Create (`/employees/create`):** Add new employee records and persist them to `localStorage`.
    - **Details (`/employees/[id]`):** View individual employee information using an async Server Component wrapper with `<Suspense>` and a client view (`EmployeeDetailsClient`).
    - **Edit (`/employees/[id]/edit`):** Update existing employee records using an async Server Component wrapper with `<Suspense>` and a client form (`EditEmployeeClient`).
    - **Delete:** Remove employee records from `localStorage`.
- **Reset Data:** Header action with confirmation modal (`ConfirmationDialog`) that calls `fetchAndSyncEmployees({ forceRefresh: true })` to restore fresh DummyJSON data into `localStorage`.
- **Profile Page (`/profile`):** Displays logged-in HR/Admin account details and sign-out action.
- **Custom 404 Page (`not-found.jsx`):** Handles unmatched routes with links back to the dashboard and employee list.
- **Theme Toggle Support:** Light/dark mode toggle (`ThemeToggle`) persisted in `localStorage` (`ems_theme`) using Tailwind `dark:` utilities.

## Tech Stack

- **Framework:** Next.js (App Router, Turbopack, Cache Components enabled)
- **Styling:** Tailwind CSS
- **Persistence:** Browser `localStorage` (`ems_employees`, `ems_auth`, `ems_theme`)
- **Initial / Reset Data Source:** DummyJSON API (`lib/employees.js`)

## Project Structure (Key Files)

- `src/app/login/page.jsx` — Login page and authentication form
- `src/app/employees/page.jsx` — Employee directory / list page
- `src/app/employees/create/page.jsx` — Create new employee page
- `src/app/employees/[id]/page.jsx` — Employee details route (`<Suspense>` + `EmployeeDetailsClient`)
- `src/app/employees/[id]/edit/page.jsx` — Edit employee route (`<Suspense>` + `EditEmployeeClient`)
- `src/app/profile/page.jsx` — HR/Admin profile page
- `src/app/not-found.jsx` — Custom 404 Not Found page
- `src/components/layout/Header.jsx` — Top bar with theme toggle and Reset Data confirmation dialog
- `src/components/employees/EmployeeDetailsClient.jsx` — Client view for employee details
- `src/components/employees/EditEmployeeClient.jsx` — Client form for editing an employee
- `src/lib/employees.js` — Data mapping, `localStorage` CRUD helpers, and `fetchAndSyncEmployees({ forceRefresh })`

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install


## Screenshots

### HR Dashboard
![Dashboard](./public/ss/dashboard.png)

### Employee Table
![Table](./public/ss/table.png)

### Add Employee
![Add Employee](./public/ss/add-emp.png)

