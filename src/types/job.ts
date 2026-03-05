export interface Job {
  id: string; // This will be our generated UUID
  title: string;
  companyName: string;
  location: string;
  salary?: string;
  description?: string;
  jobUrl?: string;
  // Add other fields as they come from the API if needed, 
  // but these are the core ones for the requirement.
}
