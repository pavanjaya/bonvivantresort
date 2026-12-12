// Address and enquiry links. The address needs confirming before launch.
export const ADDRESS = ["Gangapur–Savargaon Road", "Nashik, Maharashtra 422222"];

export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS.join(", "),
)}`;

export function mailto(subject: string, body = "") {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:reservations@bonvivantresort.com?${query.join("&")}`;
}
