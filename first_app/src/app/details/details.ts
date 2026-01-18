import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousingService } from '../housing.service';
import { HousingLocation } from '../housinglocation';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-details',
  imports: [ReactiveFormsModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class DetailsComponent implements OnInit {
  route = inject(ActivatedRoute);
  housingService = inject(HousingService);
  
  housingLocation = signal<HousingLocation | undefined>(undefined);
  isLoading = signal(true);
  isSubmitting = signal(false);
  submitSuccess = signal(false);

  applyForm = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email])
  });

  ngOnInit() {
    const housingLocationId = Number(this.route.snapshot.params['id']);
    
    // Fetch housing location from JSON server
    this.housingService.getHousingLocationById(housingLocationId).subscribe({
      next: (location) => {
        this.housingLocation.set(location);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading housing location:', err);
        this.isLoading.set(false);
      }
    });
  }

  submitApplication() {
    if (this.applyForm.valid && this.housingLocation()) {
      this.isSubmitting.set(true);
      
      this.housingService.submitApplication(
        this.applyForm.value.firstName ?? '',
        this.applyForm.value.lastName ?? '',
        this.applyForm.value.email ?? '',
        this.housingLocation()!.id
      ).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.submitSuccess.set(true);
          this.applyForm.reset();
          
          // Hide success message after 5 seconds
          setTimeout(() => this.submitSuccess.set(false), 5000);
        },
        error: (err) => {
          console.error('Error submitting application:', err);
          this.isSubmitting.set(false);
          alert('Failed to submit application. Please try again.');
        }
      });
    }
  }
}