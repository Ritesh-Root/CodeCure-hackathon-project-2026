export interface Availability {
  day: string;
  startTime: string;
  endTime: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  department: string;
  avatar: string;
  availability: Availability[];
  rating: number;
}

export const doctors: Doctor[] = [
  {
    id: "D001",
    name: "Dr. Raghav Menon",
    specialty: "Cardiology",
    department: "Cardiac Sciences",
    avatar: "RM",
    availability: [
      { day: "Monday", startTime: "09:00", endTime: "17:00" },
      { day: "Wednesday", startTime: "09:00", endTime: "17:00" },
      { day: "Friday", startTime: "09:00", endTime: "13:00" },
    ],
    rating: 4.8,
  },
  {
    id: "D002",
    name: "Dr. Sneha Kulkarni",
    specialty: "Neurology",
    department: "Neurosciences",
    avatar: "SK",
    availability: [
      { day: "Monday", startTime: "10:00", endTime: "18:00" },
      { day: "Tuesday", startTime: "10:00", endTime: "18:00" },
      { day: "Thursday", startTime: "10:00", endTime: "18:00" },
    ],
    rating: 4.7,
  },
  {
    id: "D003",
    name: "Dr. Anil Bhatt",
    specialty: "Orthopedics",
    department: "Musculoskeletal Sciences",
    avatar: "AB",
    availability: [
      { day: "Tuesday", startTime: "08:00", endTime: "16:00" },
      { day: "Thursday", startTime: "08:00", endTime: "16:00" },
      { day: "Saturday", startTime: "08:00", endTime: "12:00" },
    ],
    rating: 4.5,
  },
  {
    id: "D004",
    name: "Dr. Kavitha Ramesh",
    specialty: "Pediatrics",
    department: "Child Health",
    avatar: "KR",
    availability: [
      { day: "Monday", startTime: "09:00", endTime: "15:00" },
      { day: "Wednesday", startTime: "09:00", endTime: "15:00" },
      { day: "Friday", startTime: "09:00", endTime: "15:00" },
    ],
    rating: 4.9,
  },
  {
    id: "D005",
    name: "Dr. Praveen Saxena",
    specialty: "General Medicine",
    department: "Internal Medicine",
    avatar: "PS",
    availability: [
      { day: "Monday", startTime: "08:00", endTime: "17:00" },
      { day: "Tuesday", startTime: "08:00", endTime: "17:00" },
      { day: "Wednesday", startTime: "08:00", endTime: "17:00" },
      { day: "Thursday", startTime: "08:00", endTime: "17:00" },
      { day: "Friday", startTime: "08:00", endTime: "17:00" },
    ],
    rating: 4.3,
  },
  {
    id: "D006",
    name: "Dr. Lakshmi Venkatesh",
    specialty: "Dermatology",
    department: "Skin & Cosmetic Sciences",
    avatar: "LV",
    availability: [
      { day: "Tuesday", startTime: "10:00", endTime: "16:00" },
      { day: "Thursday", startTime: "10:00", endTime: "16:00" },
      { day: "Saturday", startTime: "10:00", endTime: "13:00" },
    ],
    rating: 4.6,
  },
  {
    id: "D007",
    name: "Dr. Nitin Ahuja",
    specialty: "Psychiatry",
    department: "Behavioral Health",
    avatar: "NA",
    availability: [
      { day: "Monday", startTime: "11:00", endTime: "19:00" },
      { day: "Wednesday", startTime: "11:00", endTime: "19:00" },
      { day: "Friday", startTime: "11:00", endTime: "17:00" },
    ],
    rating: 4.4,
  },
  {
    id: "D008",
    name: "Dr. Anjali Deshpande",
    specialty: "Emergency Medicine",
    department: "Emergency & Trauma",
    avatar: "AD",
    availability: [
      { day: "Monday", startTime: "07:00", endTime: "19:00" },
      { day: "Tuesday", startTime: "07:00", endTime: "19:00" },
      { day: "Wednesday", startTime: "07:00", endTime: "19:00" },
      { day: "Thursday", startTime: "07:00", endTime: "19:00" },
      { day: "Friday", startTime: "07:00", endTime: "19:00" },
      { day: "Saturday", startTime: "07:00", endTime: "19:00" },
      { day: "Sunday", startTime: "07:00", endTime: "19:00" },
    ],
    rating: 4.7,
  },
];
