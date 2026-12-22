# Role-Based Employee Management Application (Angular)

An Angular + Bootstrap application demonstrating **authentication**, **role-based protected routes (Route Guards)**, **localStorage session state**, and **structural directives (`*ngIf`, `*ngFor`, `ngSwitch`)**.

## Demo Credentials

| Email | Password | Role |
|-------|----------|------|
| `admin@gmail.com` | `Admin@123` | `ADMIN` |
| `employee@gmail.com` | `Employee@123` | `EMPLOYEE` |

> LocalStorage-based authentication uses static data for practice purposes only.

## Protected Routes

| Route | Access |
|-------|--------|
| `/login` | Public |
| `/admin/dashboard` | `ADMIN` only |
| `/admin/employees` | `ADMIN` only |
| `/employee/dashboard` | `EMPLOYEE` only |
| `/unauthorized` | Public |

## Structural Directives Used

- **`*ngIf`:** Invalid login error message, Login/Logout header controls, role-based navigation links, Add/Edit employee form, and unauthorized role details.
- **`*ngFor`:** Employee directory rows (6 initial employees) in the Admin Dashboard / Employee List and assigned tasks in the Employee Dashboard.
- **`ngSwitch`:** Task status badges (`Pending`, `In Progress`, `Completed`) in the Employee Dashboard.

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Build & Test

```bash
npm run build
npm test -- --watch=false
```
