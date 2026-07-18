import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-profile',

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl: './student-profile.html',
  styleUrl: './student-profile.css'
})
export class StudentProfile {

  profileForm: FormGroup;

  skills = [
    'Java',
    'Spring Boot',
    'Angular',
    'React',
    'MySQL',
    'Git',
    'HTML',
    'CSS'
  ];

  selectedResumeName = '';
  selectedResumeSize = 0;
  resumeError = '';

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router
  ) {

    this.profileForm = this.fb.group({

      fullName: ['', Validators.required],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: ['', Validators.required],

      phone: ['', Validators.required],

      college: ['', Validators.required],

      branch: ['', Validators.required],

      currentYear: ['', Validators.required],

      cgpa: [
        '',
        [
          Validators.required,
          Validators.min(0),
          Validators.max(10)
        ]
      ],

      preferredRole: ['', Validators.required],

      preferredLocation: ['', Validators.required],

      workMode: ['', Validators.required],

      workAuthorization: ['', Validators.required],

      skills: [[]]
      
      

    });

    const savedStudent = this.studentService.getStudent();

if (savedStudent) {

  this.profileForm.patchValue(savedStudent);

  this.selectedResumeName =
    savedStudent.resumeName || '';

  this.selectedResumeSize =
    savedStudent.resumeSize || 0;
}
  }

  onSkillChange(event: Event): void {

    const checkbox = event.target as HTMLInputElement;

    const selectedSkills: string[] =
      this.profileForm.get('skills')?.value || [];

    if (checkbox.checked) {

      if (!selectedSkills.includes(checkbox.value)) {
        selectedSkills.push(checkbox.value);
      }

    } else {

      const skillIndex = selectedSkills.indexOf(checkbox.value);

      if (skillIndex !== -1) {
        selectedSkills.splice(skillIndex, 1);
      }

    }

    this.profileForm.get('skills')?.setValue([
      ...selectedSkills
    ]);
  }

  isSkillSelected(skill: string): boolean {

    const selectedSkills: string[] =
      this.profileForm.get('skills')?.value || [];

    return selectedSkills.includes(skill);
  }

  onResumeSelected(event: Event): void {

  const input = event.target as HTMLInputElement;

  const file = input.files?.[0];

  this.resumeError = '';

  if (!file) {
    return;
  }

  const allowedTypes = [
    'application/pdf'
  ];

  const maximumSize = 2 * 1024 * 1024;

  if (!allowedTypes.includes(file.type)) {

    this.resumeError =
      'Only PDF resume files are allowed.';

    input.value = '';

    return;
  }

  if (file.size > maximumSize) {

    this.resumeError =
      'Resume size must be less than 2 MB.';

    input.value = '';

    return;
  }

  this.selectedResumeName = file.name;
  this.selectedResumeSize = file.size;
}

removeResume(): void {

  this.selectedResumeName = '';
  this.selectedResumeSize = 0;
  this.resumeError = '';
}

  saveProfile(): void {

    if (this.profileForm.invalid) {

      this.profileForm.markAllAsTouched();

      alert('Please fill all required fields correctly.');

      return;
    }

    const student: Student = {

  ...this.profileForm.value,

  currentYear: Number(
    this.profileForm.value.currentYear
  ),

  cgpa: Number(
    this.profileForm.value.cgpa
  ),

  resumeName: this.selectedResumeName,

  resumeSize: this.selectedResumeSize,

  resumeType:
    this.selectedResumeName
      ? 'application/pdf'
      : ''
};

    this.studentService.setStudent(student);

    alert('Profile saved successfully.');

    this.router.navigate(['/jobs']);
  }
}