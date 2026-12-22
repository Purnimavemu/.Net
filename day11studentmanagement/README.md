# Student Management Application (Angular)

An Angular application demonstrating **component interlinking**, **reusable components**, and **static, dynamic, and query parameter routing** using static student data.

## Features

- **Persistent Layout:** `Header` and `Footer` components are visible across every page using `RouterOutlet`.
- **Reusable Component:** `StudentCard` displays each student's profile image, name, roll number, department, and a **View Details** button.
- **Static Data:** 8 fictional students across 5 engineering departments (`CSE`, `ECE`, `IT`, `MECH`, `EEE`) with local SVG avatars.
- **Routing Types:**
  - **Static Routes:** `/home`, `/about`, `/students`
  - **Dynamic Routes:** `/students/101`, `/students/102`, etc. (read via `ActivatedRoute.paramMap`)
  - **Query Parameter Routes:** `/students?department=CSE`, `/students?department=ECE`, `/students?department=IT` (read via `ActivatedRoute.queryParamMap`)
- **Fallback Handling:** Redirects `/` and unknown paths to `/home`, and renders friendly empty/not-found states for invalid departments or student IDs.

## Components

- `Header` (`src/app/components/header`)
- `Home` (`src/app/components/home`)
- `About` (`src/app/components/about`)
- `Students` (`src/app/components/students`)
- `StudentCard` (`src/app/components/student-card`)
- `StudentDetails` (`src/app/components/student-details`)
- `Footer` (`src/app/components/footer`)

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
