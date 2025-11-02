// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [FormsModule],
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {
//   username = '';
//   password = '';
//   errorMessage = '';

//   constructor(private router: Router) {
    
//   }

//   login(){
//     if(this.username === 'admin' && this.password === 'admin'){
//       this.router.navigate(['/student']);
//     } else {
//       this.errorMessage = "Invalid Credentials!";
//     }
//   }
// }
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LoginService } from '../services/login.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [FormsModule, CommonModule]   
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private loginService: LoginService, private router: Router) {}

  onLogin() {
    this.loginService.login(this.username, this.password).subscribe(
      (response: any) => {
        if (response.success) {
          this.router.navigate(['/student']);    // ✅ Navigate success
        } else {
          this.errorMessage = response.message;
        }
      },
      () => {
        this.errorMessage = "Server Error. Please try again.";
      }
    );
  }
}


