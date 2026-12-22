import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from '@angular/forms';

export const noDuplicateSkillsValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  if (!(control instanceof FormArray)) {
    return null;
  }

  const seen = new Set<string>();
  for (const group of control.controls) {
    const rawName = group.get('skillName')?.value;
    if (typeof rawName !== 'string') {
      continue;
    }
    const normalized = rawName.trim().toLowerCase();
    if (!normalized) {
      continue;
    }
    if (seen.has(normalized)) {
      return { duplicateSkill: true };
    }
    seen.add(normalized);
  }

  return null;
};

export function maxYearValidator(maxYear: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = Number(control.value);
    if (!control.value || Number.isNaN(value)) {
      return null;
    }
    return value <= maxYear ? null : { futureYear: { maxYear } };
  };
}

export const githubUrlValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const raw = control.value;
  if (!raw || typeof raw !== 'string' || !raw.trim()) {
    return null;
  }

  try {
    const url = new URL(raw.trim());
    const isValidProtocol = url.protocol === 'https:' || url.protocol === 'http:';
    const isGitHub = url.hostname === 'github.com' || url.hostname === 'www.github.com';
    return isValidProtocol && isGitHub ? null : { invalidGithubUrl: true };
  } catch {
    return { invalidGithubUrl: true };
  }
};
