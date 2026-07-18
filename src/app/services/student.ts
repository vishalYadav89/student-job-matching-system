import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private readonly studentsKey = 'studentProfiles';
  private readonly activeStudentKey = 'activeStudentEmail';
  private readonly apiUrl = '/api';

  private students: Student[] = [];
  private activeStudent: Student | null = null;

  constructor(private http: HttpClient) {
    this.loadStudentsFromStorage();
    this.loadActiveStudentFromStorage();
  }

  setStudent(student: Student): void {
    this.saveOrUpdateStudent(student);
    this.activeStudent = student;

    const storage = this.getStorage();

    if (storage) {
      storage.setItem(this.studentsKey, JSON.stringify(this.students));
      storage.setItem(this.activeStudentKey, student.email);
    }

    if (typeof window !== 'undefined') {
      this.http.post<Student>(`${this.apiUrl}/students`, student).subscribe({
        error: () => {
          // keep local data if backend is unavailable
        }
      });
    }
  }

  getStudent(): Student | null {
    return this.activeStudent;
  }

  getStudentByEmail(email: string): Student | null {
    return this.students.find(student => student.email === email) || null;
  }

  login(email: string, password: string): boolean {
    const student = this.getStudentByEmail(email);

    if (!student || !student.password || student.password !== password) {
      return false;
    }

    this.activeStudent = student;

    const storage = this.getStorage();
    if (storage) {
      storage.setItem(this.activeStudentKey, student.email);
    }

    return true;
  }

  private saveOrUpdateStudent(student: Student): void {
    const existingIndex = this.students.findIndex(item => item.email === student.email);

    if (existingIndex >= 0) {
      this.students[existingIndex] = student;
    } else {
      this.students.push(student);
    }
  }

  private loadStudentsFromStorage(): void {
    const storage = this.getStorage();

    if (!storage) {
      return;
    }

    const savedStudents = storage.getItem(this.studentsKey);

    if (savedStudents) {
      this.students = JSON.parse(savedStudents);
    }
  }

  private loadActiveStudentFromStorage(): void {
    const storage = this.getStorage();

    if (!storage) {
      return;
    }

    const activeEmail = storage.getItem(this.activeStudentKey);

    if (activeEmail) {
      this.activeStudent = this.students.find(student => student.email === activeEmail) || null;
    }
  }

  private getStorage(): Storage | null {
    return typeof window !== 'undefined' && window.localStorage
      ? window.localStorage
      : null;
  }

  clearStudent(): void {
    this.activeStudent = null;

    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(this.activeStudentKey);
    }
  }

}
