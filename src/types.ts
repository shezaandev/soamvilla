/**
 * TypeScript type declarations for Soam Villa website
 */

export interface SpaceCard {
  id: string;
  name: string;
  photoUrl: string;
  badge: "GROUND FLOOR" | "UPPER FLOOR" | "ROOFTOP";
  detail: string;
  description: string;
}

export interface AmenityItem {
  id: number;
  name: string;
  description: string;
  category: "luxury" | "comfort" | "service" | "location";
}

export interface TrustItem {
  number: string;
  label: string;
  sub: string;
}

export interface DistanceChip {
  id: string;
  icon: string;
  label: string;
  value: string;
}

export interface HouseRule {
  id: string;
  title: string;
  detail: string;
  type: "allowed" | "forbidden" | "info";
}

export interface BookingFormData {
  checkIn: string;
  checkOut: string;
  guests: number;
  name: string;
  mobile: string;
  specialRequests: string;
}
