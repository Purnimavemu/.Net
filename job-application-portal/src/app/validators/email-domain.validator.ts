import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function emailDomainValidator(allowedDomains: readonly string[]): ValidatorFn {
  const normalized = allowedDomains.map((d) => d.trim().toLowerCase());

  return (control: AbstractControl): ValidationErrors | null => {
    const raw = control.value;
    if (!raw || typeof raw !== 'string' || !raw.includes('@')) {
      return null;
    }

    const parts = raw.trim().toLowerCase().split('@');
    const domain = parts[parts.length - 1];
    if (!domain || !normalized.includes(domain)) {
      return { invalidDomain: { allowedDomains: normalized } };
    }

    return null;
  };
}
