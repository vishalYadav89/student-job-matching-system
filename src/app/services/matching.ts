import { Injectable } from '@angular/core';
import { Student } from '../models/student';
import { Job } from '../models/job';
import { MatchResult } from '../models/match-result';

@Injectable({
  providedIn: 'root'
})
export class MatchingService {

 calculateMatch(student: Student, job: Job): MatchResult {

  const matchedSkills = job.skills.filter(skill =>
    student.skills.includes(skill)
  );

  const skillScore =
    (matchedSkills.length / job.skills.length) * 100;

  const cgpaEligible =
    student.cgpa >= job.cgpa;

  const cgpaScore =
    cgpaEligible ? 100 : 0;

  const workAuthCompatible =
    !job.sponsorship ||
    student.workAuthorization !== 'Need Sponsorship';

  const workAuthScore =
    workAuthCompatible ? 100 : 0;

  const score = Math.round(

    skillScore * 0.60 +

    cgpaScore * 0.25 +

    workAuthScore * 0.15

  );

  const reasons: string[] = [];

  if (matchedSkills.length > 0) {
    matchedSkills.forEach(skill => {
      reasons.push(`${skill} matched`);
    });
  } else {
    reasons.push('No matching skills');
  }

  if (cgpaEligible) {
    reasons.push('CGPA Eligible');
  } else {
    reasons.push('CGPA below requirement');
  }

  if (workAuthCompatible) {
    reasons.push('Work Authorization Compatible');
  } else {
    reasons.push('Needs sponsorship to apply');
  }

  return {

    score,

    matchedSkills,

    reasons

  };

}
}