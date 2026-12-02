"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ResortGallery from "./ResortGallery";

const bookingLink = "https://wa.me/254794000020";
const airportPickupLink = `${bookingLink}?text=${encodeURIComponent("Hello, I would like to enquire about airport pickup.")}`;
const getNextDate = (date: string) => {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + 1)).toISOString().slice(0, 10);
};
const formatBookingDate = (date: string) =>
  new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00Z`));

const rooms = [
  {
    name: "Standard",
    detail: "Cozy, comfortable accommodation equipped with essential modern resort amenities.",
    image:
      "/b00831e3-replacement-image-2.jpg",
    alt: "Standard room with white bedding, purple accent pillows, and a timber bed frame.",
  },
  {
    name: "Deluxe",
    detail: "Upgraded comfort featuring a double sized bed, private balcony with scenic views.",
    image:
      "/19bd4cca-replacement-image-1.jpg",
    alt: "Deluxe room with white bedding, teal cushions, and dark curtains.",
  },
  {
    name: "Family",
    detail: "Expansive layout with two beds and dual wardrobes for families.",
    image:
      "/19bd4cca-replacement-image-2.jpg",
    alt: "Guest room with a wooden bed frame, white linens, and teal cushions",
  },
];

const experiences = [
  {
    number: "01",
    title: "Event Spaces",
    category: "DINING",
    text: "Celebrate life's milestones in our versatile indoor and outdoor venues, designed to accommodate everything from corporate team-building retreats, birthday parties, baby showers, anniversaries, bridal showers, graduation parties, and family & friend get-togethers.",
    image:
      "/bba5c8fd-replacement-image-1.jpg",
    alt: "An event space with a buffet and tables overlooking greenery.",
  },
  {
    number: "02",
    title: "Fresh food always",
    category: "KITCHEN",
    text: "Sourced from local markets, impacting their socio-economic status positively.",
    image:
      "/bba5c8fd-replacement-image-2.jpg",
    alt: "A conference room arranged with tables, chairs, and bottled water.",
  },
];

export default function ResortHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2 guests");
  const [selectedRoom, setSelectedRoom] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    const now = new Date();
    setToday(
      new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
        .toISOString()
        .slice(0, 10),
    );
  }, []);

  const checkAvailability = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const note = [
      "Hello, I'd like to check availability at The Grand Alton Resort.",
      `Room: ${selectedRoom}`,
      `Check-in: ${formatBookingDate(arrival)}`,
      `Check-out: ${formatBookingDate(departure)}`,
      `Guests: ${guests}`,
      "Please confirm availability and share the rate.",
    ].join("\n");
    window.open(`${bookingLink}?text=${encodeURIComponent(note)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="The Grand Alton Resort home">
          <Image className="brand-logo" src="/grand-alton-logo.png" alt="The Grand Alton Resort — Grand moments start here" width={1334} height={768} priority />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span><span aria-hidden="true">{menuOpen ? "×" : "＋"}</span>
        </button>
        <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#stay" onClick={() => setMenuOpen(false)}>Booking/Rooms</a>
          <a href="#gather" onClick={() => setMenuOpen(false)}>Conference</a>
          <a href="#experiences" onClick={() => setMenuOpen(false)}>Restaurant</a>
          <a href="#transport" onClick={() => setMenuOpen(false)}>Transport</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          <a className="nav-book" href={bookingLink} target="_blank" rel="noreferrer">Enquire &nbsp;↗</a>
        </nav>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-image" role="img" aria-label="Exterior view of The Grand Alton Resort beneath a blue sky." />
        <div className="hero-shade" />
        <div className="hero-content">
          <h1 id="hero-title">Creating an Unforgettable Experience</h1>
          <a className="button button-red" href="#availability">Book NOW <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-bottom"><span>5 MINUTES FROM KISUMU INTERNATIONAL AIRPORT</span><a href="#story">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a></div>
        <div className="hero-side-note">WESTERN KENYA&nbsp; / &nbsp;00°06′S 34°45′E</div>
      </section>

      <section className="booking-wrap" id="availability" aria-label="Check availability">
        <form className="booking-bar" onSubmit={checkAvailability}>
          <div className="booking-intro"><span className="eyebrow">MAKE YOURSELF AT HOME</span><strong>Plan your stay</strong></div>
          <label className="booking-field"><span>ROOM</span><select aria-label="Room type" required value={selectedRoom} onChange={(event) => setSelectedRoom(event.target.value)}><option value="" disabled>Choose a room</option>{rooms.map((room) => <option key={room.name} value={room.name}>{room.name}</option>)}</select></label>
          <label className="booking-field"><span>CHECK IN</span><input aria-label="Check-in date" type="date" min={today || undefined} required value={arrival} onChange={(event) => { const nextArrival = event.target.value; setArrival(nextArrival); if (departure && departure <= nextArrival) setDeparture(""); }} /></label>
          <label className="booking-field"><span>CHECK OUT</span><input aria-label="Check-out date" type="date" min={arrival ? getNextDate(arrival) : today || undefined} required value={departure} onChange={(event) => setDeparture(event.target.value)} /></label>
          <label className="booking-field booking-guests"><span>GUESTS</span><select aria-label="Number of guests" value={guests} onChange={(event) => setGuests(event.target.value)}><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5 guests</option><option>6 guests</option></select></label>
          <button className="button button-dark" type="submit">Check availability <span aria-hidden="true">↗</span></button>
        </form>
      </section>

      <section className="story section-pad" id="story">
        <div className="section-kicker"><span>01 / A SENSE OF PLACE</span><span>Korando, Riat Airport</span></div>
        <div className="story-grid">
          <div className="story-heading"><p className="eyebrow">THE GRAND ALTON RESORT</p><h2>A little closer<br />to <em>what matters.</em></h2></div>
          <div className="story-copy"><p className="lead">Just five minutes from the airport, a different pace is waiting.</p><p>At The Grand Alton Resort, the warmth of Kenyan hospitality comes naturally. Come for a restful night, a table shared with friends, or a celebration worth remembering. Stay for the feeling of being looked after.</p><a className="text-link" href="https://maps.google.com/?q=The+Grand+Alton+Resort+Kisumu" target="_blank" rel="noreferrer">Find us in Kisumu <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="story-visuals">
          <figure className="story-photo story-photo-main"><Image src="/d8f96c76-replacement-image-1.jpg" alt="The Grand Alton Resort exterior illuminated at night" fill sizes="(max-width: 640px) 65vw, 60vw" /><figcaption>YOUR OWN QUIET CORNER</figcaption></figure>
          <figure className="story-photo story-photo-detail"><Image src="/d8f96c76-replacement-image-2.jpg" alt="The resort reception desk decorated with white flowers" fill sizes="(max-width: 640px) 40vw, 30vw" /></figure>
          <div className="story-note"><span className="note-mark">GA</span><p>Thoughtfully hosted.<br /><em>Wonderfully Kisumu.</em></p><span className="note-rule" /></div>
        </div>
        <div className="stat-row"><div><strong>5 <small>min</small></strong><span>from Kisumu International Airport</span></div><div><strong>5</strong><span>conference facilities available</span></div><div><strong>2024</strong><span>welcoming guests since</span></div><a className="text-link" href="tel:+254794000020">Talk to our team <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="stay-section section-pad" id="stay">
        <div className="section-kicker"><span>02 / REST EASY</span><span>ROOMS &amp; SUITES</span></div>
        <div className="section-heading-row"><div><p className="eyebrow">YOUR ROOM IS READY</p><h2>Stay a little <em>longer.</em></h2></div><p>Spacious, luxurious, designed for effortless comfort and well aerated.<br /><br />Each suite is fitted with plush bedding, generous wardrobe space, in-room entertainment, a dedicated workstation, and complimentary wash amenities for a seamless stay.</p></div>
        <div className="room-grid">{rooms.map((room, index) => <article className="room-card" key={room.name}><a className="room-image" href="#availability" onClick={() => setSelectedRoom(room.name)} aria-label={`Choose dates for the ${room.name}`}><Image src={room.image} alt={room.alt} fill sizes="(max-width: 640px) 100vw, 33vw" /><span className="image-index">0{index + 1}</span><span className="image-arrow" aria-hidden="true">↗</span></a><div className="room-card-content"><div className="room-title-row"><h3>{room.name}</h3></div><p>{room.detail}</p><div className="room-bottom"><a href="#availability" onClick={() => setSelectedRoom(room.name)} aria-label={`Choose dates for the ${room.name}`}>CHECK DATES <span aria-hidden="true">↗</span></a></div></div></article>)}</div>
      </section>

      <section className="gather-section" id="gather"><div className="gather-image" role="img" aria-label="A bright dining room with turquoise tablecloths and wooden chairs" /><div className="gather-shade" /><div className="gather-content"><p className="eyebrow eyebrow-light">RESTAURANT &amp; DINING</p><h2>Some moments<br />deserve <em>a little more.</em></h2><p>Indulge in a rich culinary experience featuring a diverse menu of local specialties and international favorites, freshly prepared by our expert chefs.<br />Whether you are enjoying a relaxed breakfast, a hearty lunch, a romantic dinner, a quick refreshment, or group meals our dining spaces offer the perfect ambiance for every meal.</p><a className="button button-light" href="mailto:thegrandaltonresort@gmail.com?subject=Event%20enquiry">Let&apos;s plan something <span aria-hidden="true">↗</span></a></div></section>

      <section className="experience-section section-pad" id="experiences">
        <div className="section-kicker"><span>03 / MORE TO EXPERIENCE</span><span>MADE FOR YOUR MOMENT</span></div>
        <div className="experience-heading"><p className="eyebrow">Good days come naturally with Conference &amp; Event Facility</p><h2>Conference &amp; Event Facility</h2><p>Host seamless business gatherings in our spacious, well-equipped conference rooms tailored for both intimate and large-scale meetings. We provide essential presentation materials alongside diverse, customizable meal and refreshment packages to keep your delegates energized and productive.</p></div>
        <div className="experience-grid">{experiences.map((experience) => <article className="experience-card" key={experience.number}><a href={experience.category === "DINING" ? "tel:+254794000020" : "mailto:thegrandaltonresort@gmail.com"} aria-label={`Enquire about ${experience.number === "01" ? "event spaces" : "conference facilities"}`} className="experience-image"><Image src={experience.image} alt={experience.alt} fill sizes="(max-width: 640px) 100vw, 50vw" /><span>{experience.number}</span></a>{experience.number === "01" && <div className="experience-caption"><div><h3>{experience.title}</h3><p>{experience.text}</p></div><a className="round-link" href="tel:+254794000020" aria-label="Contact us about event spaces">↗</a></div>}</article>)}</div>
      </section>

      <section className="transport-section" id="transport" aria-labelledby="transport-title">
        <div className="transport-content">
          <p className="eyebrow eyebrow-light">ARRIVE WITH EASE</p>
          <h2 id="transport-title">Your journey<br />starts <em>here.</em></h2>
          <p>Ask our team about an airport pick-up or local transfer, and arrange your ride directly on WhatsApp.</p>
          <a className="button button-light" href={airportPickupLink} target="_blank" rel="noreferrer">Book your transfer on WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
        <div className="transport-image" role="img" aria-label="Two vehicles parked outside the resort with staff nearby" />
      </section>

      <ResortGallery />

      <footer className="site-footer">
        <div className="footer-top"><div><a className="brand footer-brand" href="#home" aria-label="The Grand Alton Resort home"><Image className="brand-logo" src="/grand-alton-footer-logo-white-source.webp" alt="The Grand Alton Resort — Grand moments start here" width={1334} height={768} /></a></div><div className="footer-column"><span className="eyebrow">LOCATION</span><p>Korando, Riat Airport, behind Kodiaga Prison<br />Kisumu, Western Kenya</p><a href="https://maps.google.com/?q=The+Grand+Alton+Resort+Kisumu" target="_blank" rel="noreferrer">GET DIRECTIONS ↗</a></div><div className="footer-column"><span className="eyebrow">ENQUIRE</span><a className="footer-contact-link" href="tel:+254794000020"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72l.4 2.8a2 2 0 0 1-.57 1.67L7.1 9a16 16 0 0 0 6 6l1.81-1.81a2 2 0 0 1 1.67-.57l2.8.4A2 2 0 0 1 22 16.92Z" /></svg><span>+254 794 000 020</span></a><a className="footer-contact-link" href="mailto:thegrandaltonresort@gmail.com"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg><span>thegrandaltonresort<wbr />@gmail.com</span></a><span className="eyebrow">FOLLOW</span><div className="footer-social-links"><a href="https://www.instagram.com/thegrandaltonresort/" target="_blank" rel="noreferrer"><Image className="social-platform-icon" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/instagram/mono.svg" alt="" width={16} height={16} />Instagram ↗</a><a href="https://web.facebook.com/profile.php?id=61560455583316" target="_blank" rel="noreferrer"><Image className="social-platform-icon" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/facebook/mono.svg" alt="" width={16} height={16} />Facebook ↗</a><a href="https://www.tiktok.com/@thegrandaltonresort" target="_blank" rel="noreferrer"><Image className="social-platform-icon" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/tiktok/mono.svg" alt="" width={16} height={16} />TikTok ↗</a></div></div><a className="footer-book" href={bookingLink} target="_blank" rel="noreferrer">Your Kisumu<br /><em>stay starts here.</em><span aria-hidden="true">↗</span></a></div>
        <div className="footer-bottom"><span>© THE GRAND ALTON RESORT</span><a href="https://crowdol.com" target="_blank" rel="noreferrer">MADE WITH CARE IN KISUMU, KENYA</a><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
