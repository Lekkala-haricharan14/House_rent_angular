import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HousingLocation, Application } from './housinglocation';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HousingService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000';
  
  // Signal to store housing locations
  private housingLocationList = signal<HousingLocation[]>([]);

  // Computed signal for immutability
  housingLocations = computed(() => this.housingLocationList());

  // Load all housing locations from JSON server
  loadHousingLocations(): Observable<HousingLocation[]> {
    return this.http.get<HousingLocation[]>(`${this.apiUrl}/locations`).pipe(
      tap(locations => this.housingLocationList.set(locations))
    );
  }

  // Get single housing location by ID
  getHousingLocationById(id: number): Observable<HousingLocation> {
    return this.http.get<HousingLocation>(`${this.apiUrl}/locations/${id}`);
  }

  // Submit application to JSON server
  submitApplication(
    firstName: string, 
    lastName: string, 
    email: string, 
    locationId: number
  ): Observable<Application> {
    const application: Application = {
      firstName,
      lastName,
      email,
      locationId,
      appliedAt: new Date().toISOString()
    };

    return this.http.post<Application>(`${this.apiUrl}/applications`, application).pipe(
      tap(() => {
        console.log(`Application submitted successfully for ${firstName} ${lastName}`);
      })
    );
  }

  // Get all applications (optional - for admin view)
  getAllApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/applications`);
  }
}
