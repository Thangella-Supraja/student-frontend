import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent {

  studentName = '';
  studentId = '';
  department = '';
  message = '';

  students: any[] = [];   // Main store
  searchedStudent: any | null = null; // Single search result
  searchId = '';
  notFoundMsg = '';

  save() {
    if (!this.studentName || !this.studentId || !this.department) {
      this.message = "⚠️ Please fill all fields!";
      return;
    }

    this.students.push({
      name: this.studentName,
      id: this.studentId,
      dept: this.department
    });

    this.message = "✅ Saved Successfully!";
    this.studentName = this.studentId = this.department = '';
  }

  search() {
    this.notFoundMsg = '';
    this.searchedStudent = this.students.find(s => s.id === this.searchId.trim());

    if (!this.searchedStudent) {
      this.notFoundMsg = "❌ No student found with this ID!";
    }
  }

  clearSearch() {
    this.searchId = '';
    this.searchedStudent = null;
    this.notFoundMsg = '';
  }
}
