

import { Component, OnInit, HostListener, ElementRef } from '@angular/core';

import { Router } from '@angular/router';

import { AuthService } from 'src/app/services/auth.service';

@Component({

  selector: 'app-usernav',

  templateUrl: './usernav.component.html',

  styleUrls: ['./usernav.component.css']

})

export class UsernavComponent implements OnInit {

  public userName: string = '';

  public aService: AuthService;

  isLoggedIn: boolean = false;

  showLogoutModal: boolean = false;

  role: string = '';

  isFeedbackOpen: boolean = false;

  constructor(

    private router: Router,

    private authService: AuthService,

    private eRef: ElementRef

  ) {

    this.aService = authService;

    this.isLoggedIn = this.authService.isLoggedIn();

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

  goToProfile() {
    this.router.navigate(['/user/profile']);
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

    this.closeFeedbackDropdown();

  }

  toggleFeedbackDropdown(): void {

    this.isFeedbackOpen = !this.isFeedbackOpen;

  }

  closeFeedbackDropdown(): void {

    this.isFeedbackOpen = false;

  }

  @HostListener('document:click', ['$event'])

  clickOutside(event: Event) {

    if (this.isFeedbackOpen && !this.eRef.nativeElement.contains(event.target)) {

      this.closeFeedbackDropdown();

    }

  }

}

