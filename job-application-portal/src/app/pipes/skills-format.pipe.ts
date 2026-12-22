import { Pipe, PipeTransform } from '@angular/core';
import { SkillEntry } from '../models/job-application.model';

@Pipe({
  name: 'skillsFormat',
})
export class SkillsFormatPipe implements PipeTransform {
  transform(skills: readonly SkillEntry[] | null | undefined): string {
    if (!skills || skills.length === 0) {
      return 'None listed';
    }
    return skills.map((s) => `${s.skillName} (${s.proficiency})`).join(', ');
  }
}
