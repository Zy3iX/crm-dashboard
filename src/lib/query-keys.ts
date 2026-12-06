export type ClientFilters = {
  search: string;
  status: ClientType["status"] | "all";
  source: ClientType["source"] | "all";
};

export type BookingsFilters = {
  search: string;
  duration: BookingType["duration"] | "all";
  date: BookingType["date"] | "all";
  price: BookingType["price"] | "all";
};

export const queryKeys = {
  dashboard: {
    summary: ["dashboard", "summary"] as const,
  },
  clients: {
    all: ["clients"] as const,
    list: (filters: ClientFilters) => ["clients", "list", filters] as const,
    detail: (clientId: string) => ["clients", "detail", clientId] as const,
  },
  bookings: {
    all: ["bookings"] as const,
    list: (filters: BookingsFilters) => ["bookings", "list", filters] as const,
    detail: (bookingId: string) => ["bookings", "detail", bookingId] as const,
  },
};
