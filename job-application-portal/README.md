# Online Job Application Portal (Angular Reactive Forms)

An Angular + Bootstrap application built strictly with **Reactive Forms** (`FormControl`, `FormGroup`, `FormBuilder`, `FormArray`, nested `FormGroup`s, built-in validators, custom validators, and conditional validation).

## Routes

| Route | Component |
|-------|-----------|
| `/home` | Home |
| `/apply` | Job Application Form |
| `/applications` | Applications List (search & role filter via `FormControl`) |
| `/applications/:id` | Application Details |

## Custom Validators (`src/app/validators/`)

- `nameValidator` — alphabetic characters and spaces only (rejects whitespace-only)
- `emailDomainValidator` — parameterized (`gmail.com`, `outlook.com`, `yahoo.com`)
- `passwordStrengthValidator` — individual errors for length, uppercase, lowercase, number, special char, and whitespace
- `passwordMatchValidator` — `FormGroup`-level match check
- `minimumAgeValidator` — parameterized (minimum 18 years, no future dates)
- `usernameValidator` — starts with a letter; letters, numbers, and underscores only
- `noDuplicateSkillsValidator`, `maxYearValidator`, `githubUrlValidator`

## Dynamic FormArrays & Conditional Validation

- **Skills (`FormArray`):** Default 1 entry, Add/Remove, max 10 skills, no duplicate names.
- **Projects (`FormArray`):** Dynamic Add/Remove, title/tech required, min 20-char description, optional GitHub URL validation.
- **Experience Type:** Dynamically toggles validators for `previousCompany`, `yearsOfExperience`, and `noticePeriod` using `valueChanges`, `setValidators()`, `clearValidators()`, and `updateValueAndValidity()`.
- **Security Note:** `ApplicationService` explicitly strips `password` and `confirmPassword` before storing applications in memory.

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
