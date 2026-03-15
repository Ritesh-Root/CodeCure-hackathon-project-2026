export interface EmergencyContact {
  name: string;
  phone: string;
  relation: string;
}

export interface Insurance {
  provider: string;
  policyNumber: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  bloodType: "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
  phone: string;
  email: string;
  emergencyContact: EmergencyContact;
  conditions: string[];
  allergies: string[];
  insurance: Insurance;
}

export const patients: Patient[] = [
  {
    id: "P001",
    name: "Aarav Sharma",
    age: 45,
    gender: "Male",
    bloodType: "B+",
    phone: "+91 98765 43210",
    email: "aarav.sharma@email.com",
    emergencyContact: {
      name: "Priya Sharma",
      phone: "+91 98765 43211",
      relation: "Wife",
    },
    conditions: ["Type 2 Diabetes", "Hypertension"],
    allergies: ["Penicillin"],
    insurance: {
      provider: "Star Health Insurance",
      policyNumber: "SH-2024-78451",
    },
  },
  {
    id: "P002",
    name: "Meera Patel",
    age: 32,
    gender: "Female",
    bloodType: "O+",
    phone: "+91 87654 32109",
    email: "meera.patel@email.com",
    emergencyContact: {
      name: "Rajesh Patel",
      phone: "+91 87654 32110",
      relation: "Husband",
    },
    conditions: ["Asthma"],
    allergies: ["Sulfa drugs", "Dust"],
    insurance: {
      provider: "HDFC ERGO Health",
      policyNumber: "HE-2024-56230",
    },
  },
  {
    id: "P003",
    name: "Vikram Reddy",
    age: 58,
    gender: "Male",
    bloodType: "A+",
    phone: "+91 76543 21098",
    email: "vikram.reddy@email.com",
    emergencyContact: {
      name: "Sunitha Reddy",
      phone: "+91 76543 21099",
      relation: "Wife",
    },
    conditions: ["Coronary Artery Disease", "Hyperlipidemia"],
    allergies: ["Aspirin"],
    insurance: {
      provider: "Max Bupa Health",
      policyNumber: "MB-2023-91274",
    },
  },
  {
    id: "P004",
    name: "Ananya Iyer",
    age: 27,
    gender: "Female",
    bloodType: "AB+",
    phone: "+91 65432 10987",
    email: "ananya.iyer@email.com",
    emergencyContact: {
      name: "Suresh Iyer",
      phone: "+91 65432 10988",
      relation: "Father",
    },
    conditions: ["Migraine"],
    allergies: [],
    insurance: {
      provider: "ICICI Lombard Health",
      policyNumber: "IL-2024-34567",
    },
  },
  {
    id: "P005",
    name: "Rohan Gupta",
    age: 63,
    gender: "Male",
    bloodType: "O-",
    phone: "+91 54321 09876",
    email: "rohan.gupta@email.com",
    emergencyContact: {
      name: "Kavita Gupta",
      phone: "+91 54321 09877",
      relation: "Wife",
    },
    conditions: ["COPD", "Atrial Fibrillation"],
    allergies: ["Ibuprofen", "Latex"],
    insurance: {
      provider: "New India Assurance",
      policyNumber: "NI-2023-88912",
    },
  },
  {
    id: "P006",
    name: "Deepika Nair",
    age: 41,
    gender: "Female",
    bloodType: "B-",
    phone: "+91 43210 98765",
    email: "deepika.nair@email.com",
    emergencyContact: {
      name: "Arun Nair",
      phone: "+91 43210 98766",
      relation: "Brother",
    },
    conditions: ["Hypothyroidism", "Anxiety Disorder"],
    allergies: ["Codeine"],
    insurance: {
      provider: "Bajaj Allianz Health",
      policyNumber: "BA-2024-45678",
    },
  },
  {
    id: "P007",
    name: "Arjun Deshmukh",
    age: 8,
    gender: "Male",
    bloodType: "A-",
    phone: "+91 32109 87654",
    email: "seema.deshmukh@email.com",
    emergencyContact: {
      name: "Seema Deshmukh",
      phone: "+91 32109 87655",
      relation: "Mother",
    },
    conditions: ["Childhood Asthma"],
    allergies: ["Peanuts", "Eggs"],
    insurance: {
      provider: "Star Health Insurance",
      policyNumber: "SH-2024-23456",
    },
  },
  {
    id: "P008",
    name: "Fatima Khan",
    age: 35,
    gender: "Female",
    bloodType: "AB-",
    phone: "+91 21098 76543",
    email: "fatima.khan@email.com",
    emergencyContact: {
      name: "Imran Khan",
      phone: "+91 21098 76544",
      relation: "Husband",
    },
    conditions: ["Rheumatoid Arthritis"],
    allergies: ["Methotrexate"],
    insurance: {
      provider: "Religare Health",
      policyNumber: "RH-2024-67890",
    },
  },
  {
    id: "P009",
    name: "Sanjay Joshi",
    age: 52,
    gender: "Male",
    bloodType: "O+",
    phone: "+91 10987 65432",
    email: "sanjay.joshi@email.com",
    emergencyContact: {
      name: "Rekha Joshi",
      phone: "+91 10987 65433",
      relation: "Wife",
    },
    conditions: ["Type 2 Diabetes", "Chronic Kidney Disease Stage 3"],
    allergies: ["Contrast Dye"],
    insurance: {
      provider: "HDFC ERGO Health",
      policyNumber: "HE-2023-78901",
    },
  },
  {
    id: "P010",
    name: "Pooja Mehta",
    age: 29,
    gender: "Female",
    bloodType: "B+",
    phone: "+91 99876 54321",
    email: "pooja.mehta@email.com",
    emergencyContact: {
      name: "Amit Mehta",
      phone: "+91 99876 54322",
      relation: "Father",
    },
    conditions: ["Polycystic Ovary Syndrome", "Iron Deficiency Anemia"],
    allergies: [],
    insurance: {
      provider: "Max Bupa Health",
      policyNumber: "MB-2024-12345",
    },
  },
  {
    id: "P011",
    name: "Karthik Sundaram",
    age: 70,
    gender: "Male",
    bloodType: "A+",
    phone: "+91 88765 43210",
    email: "karthik.sundaram@email.com",
    emergencyContact: {
      name: "Lakshmi Sundaram",
      phone: "+91 88765 43211",
      relation: "Wife",
    },
    conditions: ["Parkinson's Disease", "Osteoarthritis", "Hypertension"],
    allergies: ["Sulfonamides"],
    insurance: {
      provider: "New India Assurance",
      policyNumber: "NI-2024-55678",
    },
  },
  {
    id: "P012",
    name: "Ritu Singh",
    age: 38,
    gender: "Female",
    bloodType: "O+",
    phone: "+91 77654 32109",
    email: "ritu.singh@email.com",
    emergencyContact: {
      name: "Manish Singh",
      phone: "+91 77654 32110",
      relation: "Husband",
    },
    conditions: ["Depression", "Insomnia"],
    allergies: ["Tramadol"],
    insurance: {
      provider: "ICICI Lombard Health",
      policyNumber: "IL-2024-90123",
    },
  },
];
