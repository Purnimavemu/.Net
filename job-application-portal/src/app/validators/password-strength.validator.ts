import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const passwordStrengthValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const value = control.value;
  if (!value || typeof value !== 'string') {
    return null;
  }

  const errors: ValidationErrors = {};

  if (value.length < 6) {
    errors['passwordMinLength'] = true;
  }
  if (!/[A-Z]/.test(value)) {
    errors['missingUpper'] = true;
  }
  if (!/[a-z]/.test(value)) {
    errors['missingLower'] = true;
  }
  if (!/[0-9]/.test(value)) {
    errors['missingNumber'] = true;
  }
  if (!/[^A-Za-z0-9\s]/.test(value)) {
    errors['missingSpecial'] = true;
  }
  if (/\s/.test(value)) {
    errors['hasWhitespace'] = true;
  }

  return Object.keys(errors).length > 0 ? errors : null;
};
