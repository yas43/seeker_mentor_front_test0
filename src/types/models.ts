export interface AvailabilityDTO {
  day: string;
  availableFrom: string;
  availableTo: string;
}

export interface MentorDTO {
  id?: number;
  firstname: string;
  lastname: string;
  gender: string;
  email: string;
  username: string;
  password: string;
  address: string;
  phone: string;
  description: string;
  languages: string[];
  availabilities: AvailabilityDTO[];
}

export interface SeekerDTO {
  id?: number;
  firstname: string;
  lastname: string;
  gender: string;
  email: string;
  username: string;
  password: string;
  address: string;
  phone: string;
  description: string;
  mentorId?: number;
  languages: string[];
  availabilities: AvailabilityDTO[];
}
