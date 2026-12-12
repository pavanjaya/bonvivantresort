// Stay details for the Rooms & Suites page.
//
// NOT YET CONFIRMED BY THE RESORT: these follow common hotel practice in India
// and are here for now. Check every line before launch.
export const INCLUDED = [
  { id: "breakfast", title: "Breakfast" },
  { id: "wifi", title: "Wi-Fi" },
  { id: "parking", title: "Parking" },
  { id: "pool", title: "Swimming pool" },
] as const;

export const ARRIVAL = {
  checkIn: "2 pm",
  checkOut: "11 am",
  note: "Early check-in and late check-out are subject to availability.",
};

export const GOOD_TO_KNOW = [
  {
    title: "Cancellation",
    detail:
      "Free cancellation up to 48 hours before arrival. Later cancellations and no-shows are charged one night. Festive and event dates may differ.",
  },
  {
    title: "Children and extra beds",
    detail:
      "Children up to 5 years stay free using existing beds. Extra beds are chargeable and subject to availability.",
  },
  {
    title: "ID at check-in",
    detail:
      "Every adult needs a valid government photo ID. Foreign nationals need a passport and visa.",
  },
  {
    title: "Payment",
    detail:
      "UPI, credit and debit cards and net banking. A refundable deposit may be taken at check-in.",
  },
  {
    title: "Pets",
    detail: "Pets are not allowed. Please contact us about service animals.",
  },
];

// Add the reservations phone number here; it stays hidden while null.
export const RESERVATIONS: { phone: string | null; email: string } = {
  phone: "+91 99700 77799",
  email: "reservations@bonvivantresort.com",
};
