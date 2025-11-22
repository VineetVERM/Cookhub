import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CookingClass } from '../models/cooking-class.model';
import { CookingClassRequest } from '../models/cooking-class-request.model';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CookingClassService {
  public apiUrl=environment.apiUrl;

  constructor(public ser:HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('jwtToken');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getAllCookingClasses():Observable<CookingClass[]>{
    return this.ser.get<CookingClass[]>(`${this.apiUrl}/api/CookingClass`, {headers:this.getAuthHeaders()});
  }
  getCookingClassById(classId:string):Observable<CookingClass>{
    return this.ser.get<CookingClass>(`${this.apiUrl}/api/CookingClass/${classId}`, {headers:this.getAuthHeaders()});
  }
  addCookingClass(cooking:CookingClass):Observable<CookingClass>{
    return this.ser.post<CookingClass>(`${this.apiUrl}/api/CookingClass`, cooking, {headers:this.getAuthHeaders()});
  }
  updateCookingClass(classId:string,cooking:CookingClass):Observable<CookingClass>{
    return this.ser.put<CookingClass>(`${this.apiUrl}/api/CookingClass/${classId}`, cooking, {headers:this.getAuthHeaders()});
  }
 deleteCookingClass(classId:string):Observable<void>{
  return this.ser.delete<void>(`${this.apiUrl}/api/CookingClass/${classId}`, {headers:this.getAuthHeaders()});
  
 }

 getAllCookingRequests():Observable<CookingClassRequest[]>{
  return this.ser.get<CookingClassRequest[]>(`${this.apiUrl}/api/CookingClassRequest`, {headers:this.getAuthHeaders()})
}
 getCookingClassRequestsByUserId(userId:string):Observable<CookingClassRequest[]>{
    return this.ser.get<CookingClassRequest[]>(`${this.apiUrl}/api/CookingClassRequest/${userId}`, {headers:this.getAuthHeaders()});
  }
  addCookingClassRequest(request:CookingClassRequest):Observable<CookingClassRequest>{
    return this.ser.post<CookingClassRequest>(`${this.apiUrl}/api/CookingClassRequest`,request, {headers:this.getAuthHeaders()});
  }
  updateCookingClassRequest(requestId:string,request:CookingClassRequest):Observable<CookingClassRequest>{
    return this.ser.put<CookingClassRequest>(`${this.apiUrl}/api/CookingClassRequest/${requestId}`,request, {headers:this.getAuthHeaders()});
  }
  deleteCookingClassRequest(requestId:string):Observable<void>{
    return this.ser.delete<void>(`${this.apiUrl}/api/CookingClassRequest/${requestId}`, {headers:this.getAuthHeaders()});
  }
}
