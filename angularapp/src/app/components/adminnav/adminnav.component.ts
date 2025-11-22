import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
 
@Component({
  selector: 'app-adminnav',
  templateUrl: './adminnav.component.html',
  styleUrls: ['./adminnav.component.css']
})
export class AdminnavComponent implements OnInit {
  public userName: string = '';
  isLoggedIn: boolean = false;
  showLogoutModal: boolean = false;
  role: string = '';
  public aService: AuthService;
  logo: string = 'assets/images/159_20250829_165936_7064426-80x80.webp'; // ✅ Same logo as home nav
 
  constructor(private router: Router, private authService: AuthService) {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.aService = authService;
  }
 
  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      if (user) {
        this.userName = user.Username;
        this.role = user.UserRole;
        this.isLoggedIn = true;
      } else {
        this.isLoggedIn = false;
      }
    });
  }
 
  logout(): void {
    this.showLogoutModal = true;
  }
 
  confirmLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.showLogoutModal = false;
  }
 
  cancelLogout(): void {
    this.showLogoutModal = false;
  }
 
  navigateWithLoader(route: string): void {
    this.router.navigate([route]);
  }
}
 