export interface Specialty {
    id: string;
    name: string;
}

export interface TimeSlot {
    start: string;
    end: string;
}

export interface Availability {
    [key: string]: {
        enabled: boolean;
        slots: TimeSlot[];
    };
}

export interface Doctor {
  id: string;
  name: string;
  specialty: Specialty;
  rating: number;
  reviews: number;
  gender: 'Male' | 'Female';
  availability: Availability;
  insurances: string[];
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  bio: string;
  image_url: string;
  wilaya: string;
}