export type WorkItem = {
  label: string;
  caption: string;
  type: "image" | "video";
  src: string;
};

export const workItems: WorkItem[] = [
  {
    label: "Mimosa",
    caption: "Portrait series, early spring.",
    type: "image",
    src: "/assets/hero image 2.jpg",
  },
  {
    label: "What I Do",
    caption: "Creative direction, fashion modeling & digital visual storytelling.",
    type: "video",
    src: "/assets/video hero 1.mp4",
  },
  {
    label: "Blue Sky",
    caption: "Everyday moments, shared with the community.",
    type: "image",
    src: "/assets/hero image 1.jpg",
  },
  {
    label: "Collaboration",
    caption: "Brand partnerships, commercial campaigns & editorial projects.",
    type: "video",
    src: "/assets/video hero 2.mp4",
  },
  {
    label: "About Nanako",
    caption: "A creative bridge between Japan and Indonesia.",
    type: "image",
    src: "/assets/about me.jpg",
  },
  {
    label: "Highlights",
    caption: "Runway appearances, media features & curated moments.",
    type: "video",
    src: "/assets/video hero 3.mp4",
  },
  {
    label: "First Snow",
    caption: "Winter diary.",
    type: "image",
    src: "/assets/hero image 3.jpg",
  },
];
