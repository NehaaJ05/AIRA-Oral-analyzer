export interface HospitalRef {
  name: string;
  type: string;
  distanceKm: number;
  availability: "Open now" | "Limited today" | "Referral only";
}

// PROTOTYPE DATA: replace with a real nearest-facility lookup (e.g. a
// government health-facility API or Google Places) once there's a
// backend and a location permission flow. Kept intentionally small and
// readable so the visualisation logic is easy to swap over later.
export const NEARBY_HOSPITALS: HospitalRef[] = [
  { name: "Primary Health Centre, Kadaba", type: "PHC", distanceKm: 3.2, availability: "Open now" },
  { name: "Community Health Centre, Belthangady", type: "CHC", distanceKm: 8.7, availability: "Open now" },
  { name: "District Hospital, Mangaluru", type: "District Hospital", distanceKm: 21.4, availability: "Limited today" },
  { name: "Govt. Dental College & Hospital", type: "Dental / Oncology", distanceKm: 24.9, availability: "Referral only" },
  { name: "Sub-Centre, Kokkada", type: "Sub-Centre", distanceKm: 1.6, availability: "Open now" },
];
