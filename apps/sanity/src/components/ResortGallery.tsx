"use client";

import { useState } from "react";
import Image from "next/image";

type GalleryGroup = "Rooms" | "Dining" | "Spaces";
type GalleryFilter = "All" | GalleryGroup;

const photos: {
  number: number;
  src: string;
  label: string;
  group: GalleryGroup;
  alt: string;
}[] = [
  {
    number: 1,
    src: "/5d95e584-replacement-image-1.jpg",
    label: "Conference Room",
    group: "Rooms",
    alt: "Conference tables and chairs overlooking greenery.",
  },
  {
    number: 5,
    src: "/cda127a5-replacement-image-1.jpg",
    label: "Conference Room",
    group: "Rooms",
    alt: "Wine bottles and glasses on a teal-covered table by a window.",
  },
  {
    number: 22,
    src: "/5d95e584-replacement-image-3.jpg",
    label: "Conference Room",
    group: "Rooms",
    alt: "Conference room with tables arranged for a meeting.",
  },
  {
    number: 17,
    src: "/gallery/photo-17.jpg",
    label: "Dining Area",
    group: "Dining",
    alt: "A small dining area with a teal-clothed table beside large windows.",
  },
  {
    number: 32,
    src: "/gallery/photo-32.jpg",
    label: "Restaurant",
    group: "Dining",
    alt: "Chef preparing food in the resort kitchen.",
  },
  {
    number: 45,
    src: "/gallery/photo-45.jpg",
    label: "Food",
    group: "Dining",
    alt: "Freshly prepared fish served with greens and a side dish.",
  },
  {
    number: 40,
    src: "/gallery/photo-40.jpg",
    label: "Reception Area",
    group: "Spaces",
    alt: "A softly furnished sitting area with a sofa and side table.",
  },
  {
    number: 51,
    src: "/bbeecfa6-replacement-image-1.jpg",
    label: "Waiting and/or Relaxing Area",
    group: "Spaces",
    alt: "A seating area with barrel tables and red-cushioned chairs by large windows.",
  },
  {
    number: 61,
    src: "/gallery/photo-61.jpg",
    label: "Balcony & Waiting Area",
    group: "Spaces",
    alt: "Outdoor seating on the resort balcony with black chairs and wooden tables.",
  },
];

const filters: { value: GalleryFilter; label: string }[] = [
  { value: "All", label: "All photos" },
  { value: "Rooms", label: "Conference Rooms" },
  { value: "Dining", label: "Dining & Restaurant" },
  { value: "Spaces", label: "Events Spaces" },
];

export default function ResortGallery() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const matchingPhotos = filter === "All" ? photos : photos.filter((photo) => photo.group === filter);

  return (
    <section className="gallery-section section-pad" id="gallery" aria-labelledby="gallery-title">
      <div className="section-kicker"><span>THE GRAND ALTON, IN VIEW</span><span>ROOMS · DINING · GATHERING</span></div>
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">A LOOK AROUND</p>
          <h2 id="gallery-title">A little more <em>to discover.</em></h2>
        </div>
        <p>Explore the rooms, shared tables, and welcoming spaces that make every stay feel like your own.</p>
      </div>
      <div className="gallery-toolbar">
        <div className="gallery-filters" role="group" aria-label="Filter gallery photos">
          {filters.map((option) => (
            <button
              className="gallery-filter"
              type="button"
              key={option.value}
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className="gallery-count" aria-live="polite">{matchingPhotos.length} photos</span>
      </div>
      <div className="gallery-grid" id="gallery-grid">
        {matchingPhotos.map((photo) => (
          <figure className="gallery-card" key={photo.src}>
            <a className="gallery-photo" href={photo.src} target="_blank" rel="noreferrer" aria-label={`Open photo ${photo.number}: ${photo.label}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 900px) 33vw, 25vw"
              />
            </a>
            <figcaption className="gallery-caption">
              <span>{photo.label}</span>
              <span aria-hidden="true">{String(photo.number).padStart(2, "0")}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
