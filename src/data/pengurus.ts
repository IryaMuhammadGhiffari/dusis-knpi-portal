export type Pengurus = {
  name: string;
  role: string;
  photo: string;
};

export const pengurus: Pengurus[] = [
  {
    name: "Rifki Fauzi, SE",
    role: "Ketua DPD KNPI Kabupaten Bandung",
    photo: "/pengurus/ketua-dpd.jpg",
  },
  {
    name: "Aldi Nurdiansyah",
    role: "Ketua PK KNPI Kecamatan Pasirjambu",
    photo: "/pengurus/ketua-pk.jpg",
  },
];

export function getInitials(name: string): string {
  const parts = name
    .replace(/\[[^\]]+\]/g, "")
    .replace(/[^A-Za-z\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const initials = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "");
  return initials.join("") || "KN";
}
