export interface HousingLocation {
  id: number;
  name: string;
  city: string;
  state: string;
  photo: string;
  availableUnits: number;
  wifi: boolean;
  laundry: boolean;
}

export interface Application {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  locationId: number;
  appliedAt: string;
}