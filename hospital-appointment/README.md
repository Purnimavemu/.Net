# Hospital Appointment Booking Application (Angular)

An Angular + Bootstrap application demonstrating **all four types of data binding**, **template-driven forms (`FormsModule`, `ngForm`, `ngModel`)** with validations, and **component communication (`@Input()`, `@Output()` + `EventEmitter`, and `@ViewChild`)**.

## Components (8)

- `Header` — Bootstrap navbar with hospital name (interpolation) and `RouterLink` navigation
- `Home` (`/home`) — hospital overview, campus image (property binding), and **Book Appointment** button
- `Appointments` (`/appointments`) — parent component managing appointments array, cancellation, and `@ViewChild` actions (**Focus Patient Name**, **Clear Appointment Form**)
- `AppointmentForm` — template-driven form with all 11 validated fields, dynamic doctor dropdown per department, live patient name preview, and public `resetAppointmentForm()` / `focusPatientName()` methods
- `AppointmentList` — `@Input()` appointments list, search by patient name, filter by department, empty state, and `@Output()` cancellation forwarding
- `AppointmentCard` — reusable card displaying appointment details, `ngClass` status badge, disabled cancel button via property binding, and `@Output()` cancellation emitter
- `AppointmentSummary` — `@Input()` KPI cards (Total, Confirmed, Cancelled)
- `Footer` — persistent contact details and copyright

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
