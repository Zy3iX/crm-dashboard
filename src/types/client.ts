type ClientType = personBasicInfo & {
  email?: string;
  preferredLanguage: string;
  fromCountry: string;
  notes: string;
  birthDate: Date;
  status: "New" | "Contacted" | "Customer" | "Lost" | "Qualified";
  source:
    | "Instagram"
    | "Facebook"
    | "Whatsapp"
    | "Website"
    | "Referral"
    | "Other";
  activeManager: ManagerType | null;
  createdAt: Date;
  updatedAt: Date;
};
