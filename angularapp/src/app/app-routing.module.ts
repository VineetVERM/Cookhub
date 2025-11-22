import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { RegistrationComponent } from './components/registration/registration.component';
import { AdminaddclassComponent } from './components/adminaddclass/adminaddclass.component';
import { AdmineditclassComponent } from './components/admineditclass/admineditclass.component';
import { AdminnavComponent } from './components/adminnav/adminnav.component';
import { AdminviewappliedrequestComponent } from './components/adminviewappliedrequest/adminviewappliedrequest.component';
import { AdminviewclassComponent } from './components/adminviewclass/adminviewclass.component';
import { AdminviewfeedbackComponent } from './components/adminviewfeedback/adminviewfeedback.component';
import { UseraddfeedbackComponent } from './components/useraddfeedback/useraddfeedback.component';
import { UseraddrequestComponent } from './components/useraddrequest/useraddrequest.component';
import { UsernavComponent } from './components/usernav/usernav.component';
import { UserviewappliedrequestComponent } from './components/userviewappliedrequest/userviewappliedrequest.component';
import { UserviewclassComponent } from './components/userviewclass/userviewclass.component';
import { UserviewfeedbackComponent } from './components/userviewfeedback/userviewfeedback.component';
import { ErrorComponent } from './components/error/error.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CookingImpComponent } from './components/cooking-imp/cooking-imp.component';
import { AuthGuard } from './components/auth.guard';
import { UserProfileComponent } from './components/user/user-profile/user-profile.component';
import { AdminProfileComponent } from './components/admin/admin-profile/admin-profile.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegistrationComponent },
  { path: 'navbar', component: NavbarComponent },
  { path: 'impcooking', component:CookingImpComponent},

  // Admin routes
  { path: 'admin/add-class', component: AdminaddclassComponent, canActivate: [AuthGuard], data: { role: 'Admin' } },
  
  { path: 'admin/edit-class', component: AdmineditclassComponent, canActivate: [AuthGuard], data: { role: 'Admin' } },
  { path: 'admin/nav', component: AdminnavComponent, canActivate: [AuthGuard], data: { role: 'Admin' } },
  { path: 'admin/view-applied-request', component: AdminviewappliedrequestComponent},
  { path: 'admin/view-class', component: AdminviewclassComponent, canActivate: [AuthGuard], data: { role: 'Admin' } },
  { path: 'admin/view-feedback', component: AdminviewfeedbackComponent, canActivate: [AuthGuard], data: { role: 'Admin' } },
  
 { path: 'user/profile', component: UserProfileComponent },
 { path: 'admin/profile', component: AdminProfileComponent },


  // User routes
  { path: 'user/add-feedback', component: UseraddfeedbackComponent, canActivate: [AuthGuard],  data: { role: 'User' } },
  { path: 'user/add-request', component: UseraddrequestComponent, canActivate: [AuthGuard],  data: { role: 'User' } },
  { path: 'user/nav', component: UsernavComponent, canActivate: [AuthGuard],  data: { role: 'User' } },
  { path: 'user/view-applied-request', component: UserviewappliedrequestComponent, canActivate: [AuthGuard],  data: { role: 'User' } },
  { path: 'user/view-class', component: UserviewclassComponent, canActivate: [AuthGuard],  data: { role: 'User' } },
  { path: 'user/view-feedback', component: UserviewfeedbackComponent, canActivate: [AuthGuard], data: { role: 'User' } },

  // Error route
  { path: '**', component: ErrorComponent } // Wildcard for 404
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }