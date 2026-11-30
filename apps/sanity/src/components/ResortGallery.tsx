"use client";

import { useState } from "react";
import Image from "next/image";

type GalleryGroup = "Rooms" | "Dining" | "Spaces";
type GalleryFilter = "All" | GalleryGroup;

const sections = [
  { start: 1, end: 16, label: "Family Room", group: "Rooms" },
  { start: 17, end: 21, label: "Deluxe Rooms", group: "Rooms" },
  { start: 22, end: 31, label: "Standard Rooms", group: "Rooms" },
  { start: 32, end: 39, label: "Restaurant", group: "Dining" },
  { start: 40, end: 44, label: "Reception Area", group: "Spaces" },
  { start: 45, end: 50, label: "Food", group: "Dining" },
  { start: 51, end: 60, label: "Conference Area", group: "Spaces" },
  { start: 61, end: 68, label: "Balcony & Waiting Area", group: "Spaces" },
] as const;

const photos = Array.from({ length: 68 }, (_, index) => {
  const number = index + 1;
  const section = sections.find(({ start, end }) => number >= start && number <= end)!;

  return {
    number,
    src: `/gallery/photo-${String(number).padStart(2, "0")}.jpg`,
    label: section.label,
    group: section.group as GalleryGroup,
    alt: `Photo ${number} from the ${section.label} at The Grand Alton Resort.`,
  };
});

const filters: { value: GalleryFilter; label: string }[] = [
  { value: "All", label: "All photos" },
  { value: "Rooms", label: "Rooms" },
  { value: "Dining", label: "Dining" },
  { value: "Spaces", label: "Spaces" },
];

export default function ResortGallery() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [showAll, setShowAll] = useState(false);
  const matchingPhotos = filter === "All" ? photos : photos.filter((photo) => photo.group === filter);
  const visiblePhotos = showAll ? matchingPhotos : matchingPhotos.slice(0, 12);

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
              onClick={() => {
                setFilter(option.value);
                setShowAll(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className="gallery-count" aria-live="polite">{matchingPhotos.length} photos</span>
      </div>
      <div className="gallery-grid" id="gallery-grid">
        {visiblePhotos.map((photo) => (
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
      {matchingPhotos.length > 12 && (
        <div className="gallery-more">
          <button className="gallery-toggle" type="button" aria-controls="gallery-grid" onClick={() => setShowAll((current) => !current)}>
            {showAll ? "Show fewer photos" : `View all ${matchingPhotos.length} photos`}
          </button>
        </div>
      )}
    </section>
  );
}
