export type ClientType = {
  firstName: string;
  secondName?: string;
  lastName: string;
  email?: string;
  phone: string;
  preferredLanguage: "English" | "Kazakh" | "Russian" | "Chinese";
  fromCountry: string;
  notes: string;
  birthDate: Date;
  status: "New" | "Contacted" | "Customer" | "Lost" | "Qualified";
  source: "Instagram" | "Facebook" | "Website" | "Referral" | "Other";
  activeManager: string | null;
  createdAt: Date;
  updatedAt: Date;
};
