import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
private baseUrl = 'http://localhost:8080/StudentForm/api/student';



  constructor(private http: HttpClient) {}

  saveStudent(student: any): Observable<any> {
    return this.http.post(this.baseUrl, student);
  }

  getStudent(id: string): Observable<any> {
    return this.http.get(this.baseUrl + '?id=' + id);
  }
}
