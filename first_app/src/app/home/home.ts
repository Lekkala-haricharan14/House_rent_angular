import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { HousingLocationComponent } from '../housing-location/housing-location';
import { HousingService } from '../housing.service';

@Component({
  selector: 'app-home',
  imports: [HousingLocationComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  housingService = inject(HousingService);
  
  searchText = signal('');
  isLoading = signal(true);
  
  filteredLocationList = computed(() => {
    const search = this.searchText().toLowerCase();
    const locations = this.housingService.housingLocations();
    
    if (!search) {
      return locations;
    }
    return locations.filter(
      location => location.city.toLowerCase().includes(search)
    );
  });

  ngOnInit() {
    // Load housing locations from JSON server
    this.housingService.loadHousingLocations().subscribe({
      next: () => this.isLoading.set(false),
      error: (err) => {
        console.error('Error loading housing locations:', err);
        this.isLoading.set(false);
      }
    });
  }

  filterResults(text: string) {
    this.searchText.set(text);
  }
}