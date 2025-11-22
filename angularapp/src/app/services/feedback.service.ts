import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Feedback } from '../models/feedback.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('jwtToken');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // // Get all feedback
  // getAllFeedback(): Observable<Feedback[]> {
  //   return this.http.get<Feedback[]>(`${this.apiUrl}/api/Feedback`, {headers:this.getAuthHeaders()}).pipe(
  //     catchError(this.handleError)
  //   );

  // }

  getAllFeedback(): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(`${this.apiUrl}/api/feedback`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }


  // Get feedback by ID
  // Get feedback by UserId
  getFeedbackByUserId(userId: number): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(`${this.apiUrl}/api/Feedback/user/${userId}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(this.handleError)
    );
  }

  // // Create new feedback
  // createFeedback(feedback: Feedback): Observable<Feedback> {
  //   return this.http.post(`${this.apiUrl}/api/Feedback`, feedback, {
  //     headers: this.getAuthHeaders(),
  //     responseType: 'text' as 'json'
  //   });
  // }

  // Update feedback
  updateFeedback(id: number, feedback: Feedback): Observable<Feedback> {
    return this.http.put<Feedback>(`${this.apiUrl}/api/Feedback/${id}`, feedback, { headers: this.getAuthHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  // Delete feedback
  deleteFeedback(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/api/Feedback/${id}`, { headers: this.getAuthHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  // Handle API errors
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unexpected error occurred!';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client-side error: ${error.error.message}`;
    } else {
      // Server-side error
      switch (error.status) {
        case 400:
          errorMessage = 'Validation failed. Please check your input.';
          break;
        case 404:
          errorMessage = 'Feedback not found.';
          break;
        case 500:
          errorMessage = 'Internal server error. Please try again later.';
          break;
        default:
          errorMessage = `Error ${error.status}: ${error.message}`;
      }
    }
    console.error('Error logged:', errorMessage); // For debugging/logging
    return throwError(() => errorMessage);
  }

  sendFeedback(feedback: Feedback): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/api/Feedback`,
      feedback,
      {
        headers: this.getAuthHeaders()
      }
    );
  }

  createFeedback(feedback: Feedback): Observable<string> {
    return this.http.post(`${this.apiUrl}/api/Feedback`, feedback, {
      headers: this.getAuthHeaders(),
      responseType: 'text' // ✅ Important
    }).pipe(
      catchError(this.handleError)
    );
  }
}