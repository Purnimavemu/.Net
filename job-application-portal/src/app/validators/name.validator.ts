import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const nameValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const raw = control.value;
  if (raw === null || raw === undefined || raw === '') {
    return null;
  }

  const value = String(raw);
  if (!value.trim() || !/^[A-Za-z\s]+$/.test(value)) {
    return { invalidName: true };
  }

  return null;
};
