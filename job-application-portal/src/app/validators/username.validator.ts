import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const usernameValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const raw = control.value;
  if (!raw || typeof raw !== 'string') {
    return null;
  }

  if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(raw)) {
    return { invalidUsername: true };
  }

  return null;
};
