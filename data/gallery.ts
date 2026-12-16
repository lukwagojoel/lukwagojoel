export type GallerySize = "sm" | "wide" | "tall" | "lg";
export type GalleryCategory = "Cars" | "Nature" | "Myself" | "Gym" | "Buildings";

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  alt: string;
  category: GalleryCategory;
  size: GallerySize;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "kampala-charm-towers",
    src: "/gallery/kampala%20-%20charmtowers.jpg",
    title: "Charm Towers, Kampala",
    alt: "Charm Towers rising above the streets of Kampala",
    category: "Buildings",
    size: "lg",
  },
  {
    id: "kampala-charm-towers-two",
    src: "/gallery/kampala%20charmtowers%202.jpg",
    title: "Charm Towers in Kampala",
    alt: "A second view of Charm Towers in Kampala",
    category: "Buildings",
    size: "sm",
  },
  {
    id: "kampala-dtb-bank",
    src: "/gallery/kampala%20dtb%20bank.jpg",
    title: "DTB Bank, Kampala",
    alt: "The DTB Bank building in Kampala",
    category: "Buildings",
    size: "tall",
  },
  {
    id: "kireka-gym",
    src: "/gallery/kireka%20gym.jpg",
    title: "Inside Kireka Gym",
    alt: "A view inside a gym in Kireka",
    category: "Gym",
    size: "tall",
  },
  // {
  //   id: "bicep-flex",
  //   src: "/gallery/me%20flexing%20my%20bicep.jpg",
  //   title: "Bicep Flex",
  //   alt: "A close-up of me flexing my bicep",
  //   category: "Gym",
  //   size: "wide",
  // },
  {
    id: "programming",
    src: "/gallery/me%20programming.jpg",
    title: "At My Desk",
    alt: "Me working on a programming project at my desk",
    category: "Myself",
    size: "lg",
  },
  {
    id: "bottle",
    src: "/gallery/my%20bottle.jpg",
    title: "My Bottle",
    alt: "A personal bottle from my everyday essentials",
    category: "Myself",
    size: "sm",
  },
  {
    id: "patek",
    src: "/gallery/my%20patek.jpg",
    title: "My Patek",
    alt: "My Patek watch",
    category: "Myself",
    size: "sm",
  },
  {
    id: "sky",
    src: "/gallery/sky.jpg",
    title: "Open Sky",
    alt: "A view of the open sky",
    category: "Nature",
    size: "sm",
  },
  {
    id: "night-car-dealership",
    src: "/gallery/night%20car%20delership.jpg",
    title: "Cars at Night",
    alt: "Cars displayed outside a dealership at night",
    category: "Cars",
    size: "wide",
  },
  
  {
    id: "night-sky",
    src: "/gallery/night%20sky.jpg",
    title: "Night Sky",
    alt: "The sky after dark",
    category: "Nature",
    size: "tall",
  },
  {
    id: "sky-two",
    src: "/gallery/sky2.jpg",
    title: "Sky in the Evening",
    alt: "A second view of the sky",
    category: "Nature",
    size: "tall",
  },
];
