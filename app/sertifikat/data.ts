export type SertifikatItem = {
  id: number;
  title: string;
  image: string;
};

export const sertifikatList: SertifikatItem[] = [
  {
    id: 1,
    title: "Frontend Web Development",
    image: "/sertifikat/frontend.jpg",
  },
  {
    id: 2,
    title: "Backend Development",
    image: "/sertifikat/backend.jpg",
  },
  {
    id: 3,
    title: "UI/UX Design",
    image: "/sertifikat/uiux.jpg",
  },
];
