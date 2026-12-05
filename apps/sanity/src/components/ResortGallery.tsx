"use client";

import { useState } from "react";
import Image from "next/image";

type GalleryGroup = "Conference Facilities" | "Events" | "Restaurant" | "Food" | "Balcony & Waiting Area";
type GalleryFilter = "All photos" | GalleryGroup;

const groups: { name: GalleryGroup; photos: { src: string; alt: string }[] }[] = [
  {
    name: "Conference Facilities",
    photos: [
      { src: "/gallery/document-01.jpg", alt: "Conference tables arranged in a U shape with teal tablecloths." },
      { src: "/gallery/document-02.jpg", alt: "Conference tables set beside windows overlooking greenery." },
      { src: "/gallery/document-03.jpg", alt: "A conference room prepared for a meeting." },
      { src: "/gallery/document-04.jpg", alt: "A teal-covered table in a conference room." },
    ],
  },
  {
    name: "Events",
    photos: [
      { src: "/gallery/document-05.jpg", alt: "Tables decorated with flowers and red petals for an event." },
      { src: "/gallery/document-06.jpg", alt: "Event tables set with water and flowers overlooking greenery." },
      { src: "/gallery/document-07.jpg", alt: "Wine and glasses on a teal-covered table by a window." },
      { src: "/gallery/document-08.jpg", alt: "Buffet and dining tables set up for an event." },
    ],
  },
  {
    name: "Restaurant",
    photos: [
      { src: "/gallery/document-09.jpg", alt: "Restaurant dining room with round tables and wooden chairs." },
      { src: "/gallery/document-10.jpg", alt: "A restaurant team member holding a menu." },
      { src: "/gallery/document-11.jpg", alt: "Restaurant tables set with teal tablecloths." },
    ],
  },
  {
    name: "Food",
    photos: [
      { src: "/gallery/photo-45.jpg", alt: "Fish served with greens, ugali and watermelon." },
      { src: "/gallery/photo-46.jpg", alt: "A breakfast tray with tea, toast and fruit." },
      { src: "/gallery/photo-50.jpg", alt: "Fish served with rice and lemon." },
      { src: "/gallery/photo-49.jpg", alt: "A bowl of cooked meat with green peppers." },
    ],
  },
  {
    name: "Balcony & Waiting Area",
    photos: [
      { src: "/gallery/photo-68.jpg", alt: "Barrel tables and red-cushioned chairs by the windows." },
      { src: "/gallery/document-17.jpg", alt: "A waiting area furnished with grey sofas." },
      { src: "/gallery/photo-62.jpg", alt: "A covered balcony with plants and tables." },
      { src: "/gallery/photo-61.jpg", alt: "Balcony tables and chairs overlooking greenery." },
    ],
  },
];

export default function ResortGallery() {
  const [filter, setFilter] = useState<GalleryFilter>("All photos");
  const visibleGroups = filter === "All photos" ? groups : groups.filter((group) => group.name === filter);
  const filters: GalleryFilter[] = ["All photos", ...groups.map((group) => group.name)];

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
              key={option}
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div id="gallery-grid">
        {visibleGroups.map((group) => (
          <section className="gallery-group" key={group.name} aria-label={group.name}>
            <h3 className="gallery-group-title">{group.name}</h3>
            <div className="gallery-grid">
              {group.photos.map((photo) => (
                <figure className="gallery-card" key={photo.src}>
                  <a className="gallery-photo" href={photo.src} target="_blank" rel="noreferrer" aria-label={`Open photo: ${photo.alt}`}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 50vw, (max-width: 900px) 33vw, 25vw" />
                  </a>
                  <figcaption className="gallery-caption"><span>{group.name}</span></figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
