import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

 
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  logo = 'assets/images/159_20250829_165936_7064426-80x80.webp'; // Logo path
  isLoggedIn: boolean = false;
  public aService: AuthService;
 
  constructor(private authService: AuthService,private router:Router) {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.aService = authService;
  }
  
goToProfile(): void {
  const user = this.authService.currentUserValue;
  if (user?.UserRole === 'Admin') {
    this.router.navigate(['/admin/profile']);
  } else if (user?.UserRole === 'User') {
    this.router.navigate(['/user/profile']);
  } else {
    alert('User role not recognized.');
  }

}

}