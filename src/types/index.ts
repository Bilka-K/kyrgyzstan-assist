export type PlaceCategory =
  | "hospital"
  | "surgery"
  | "dentistry"
  | "pharmacy"
  | "trauma"
  | "clinic";

export interface MedicalPlace {
  id: string;
  name: string;
  category: PlaceCategory;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  city: string;
  openNow: boolean;
  hours: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  description: string;
  color: "emergency" | "info" | "warning" | "success";
}

export interface FirstAidTopic {
  id: string;
  title: string;
  icon: string;
  summary: string;
  steps: string[];
  severity: "critical" | "urgent" | "moderate";
}
