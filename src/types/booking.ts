type BookingType = {
  title: string;
  description: string;
  duration: string;
  startLocation: string;
  endLocation: string;
  status: string;
  price: number;
  photos: object[];
  date: Date;
  guide: GuideType;
  participants: ClientType[];
  activeManager: ManagerType;
};
