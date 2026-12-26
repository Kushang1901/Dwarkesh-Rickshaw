"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { OWNER_INFO } from "@/data/toursData";
import { useBooking } from "@/context/BookingContext";
import {
  Phone,
  MessageCircle,
  Car,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Compass,
  Navigation,
} from "lucide-react";

const HERO_SLIDES = [
  {
    id: "dwarkadhish",
    image: "/hero-section/1.webp",
    alt: "Shree Dwarkadhish Temple (Jagat Mandir), Dwarka",
    objectPosition: "center 12%",
    badgeIcon: "car",
    badge: `Dwarkesh Riksha Service • Ashokbhai Chavda • ${OWNER_INFO.location}`,
    title: "Dwarkadhish Temple & Dwarka Darshan",
    subtitleHindi: "श्री द्वारकाधीश जगत मंदिर • द्वारका दर्शन (8 पवित्र स्थल)",
    description:
      "Begin your pilgrimage at the 2,200-year-old Jagat Mandir. Operated by Ashokbhai Chavda from Teen Batti Chowk, we cover all 8 sacred spots of Dwarka by auto-rickshaw or 4-wheeler car based on your group size.",
    bookingPackage: "Dwarka Darshan",
    primaryLabel: "Book on WhatsApp",
    secondaryType: "call",
    secondaryLabel: `Call ${OWNER_INFO.phoneFormatted}`,
  },
  {
    id: "rukmani-temple",
    image: "/hero-section/2.webp",
    alt: "Ancient Rukmani Temple, Dwarka",
    objectPosition: "center 20%",
    badgeIcon: "map",
    badge: "Dwarka Darshan • Heritage Temple Stop",
    title: "Rukmani Temple Heritage Darshan",
    subtitleHindi: "रुक्मणी मंदिर • 2,500 वर्ष प्राचीन शिल्प एवं आस्था",
    description:
      "Visit the revered 2,500-year-old shrine dedicated to Goddess Rukmini, admired for its intricate stone carvings and quiet coastal setting. Included comfortably in both our morning and afternoon Dwarka Darshan shifts.",
    bookingPackage: "Dwarka Darshan",
    primaryLabel: "Book Dwarka Darshan",
    secondaryType: "link",
    secondaryHref: "/dwarka-darshan",
    secondaryLabel: "View All 8 Places",
  },
  {
    id: "gopi-talav",
    image: "/hero-section/3.webp",
    alt: "Sacred Gopi Talav, Dwarka",
    objectPosition: "center 28%",
    badgeIcon: "compass",
    badge: "Dwarka Darshan • Sacred Lake & Gopi Chandan",
    title: "Sacred Gopi Talav Pilgrimage",
    subtitleHindi: "गोपी तालाब • रास लीला एवं पवित्र गोपी चंदन स्थल",
    description:
      "Experience the serene lake tied to Lord Krishna's Raas Leela, famed for its fragrant yellow Gopi Chandan clay. Our local drivers pace the journey between Nageshwar, Gopi Talav, and Bet Dwarka with zero rush.",
    bookingPackage: "Dwarka Darshan",
    primaryLabel: "Book Dwarka Darshan",
    secondaryType: "link",
    secondaryHref: "/dwarka-darshan",
    secondaryLabel: "View All 8 Places",
  },
  {
    id: "somnath-temple",
    image: "/hero-section/4.webp",
    alt: "Somnath Jyotirlinga Temple, Gujarat",
    objectPosition: "center 22%",
    badgeIcon: "navigation",
    badge: "Saurashtra Coastal Tour • Dwarka to Somnath",
    title: "Somnath Jyotirlinga Coastal Tour",
    subtitleHindi: "सोमनाथ ज्योतिर्लिंग • प्रथम ज्योतिर्लिंग एवं समुद्र दर्शन",
    description:
      "Travel along Gujarat's scenic coastal highway from Dwarka through Porbandar to the First Jyotirlinga at Prabhas Patan. Comfortable 4-wheeler cars and auto-rickshaws available based on your family or group size.",
    bookingPackage: "Somanath Darshan",
    primaryLabel: "Book Somnath Tour",
    secondaryType: "link",
    secondaryHref: "/somnath-darshan",
    secondaryLabel: "View Route Details",
  },
];

function BadgeIcon({ type }) {
  if (type === "map") return <MapPin size={14} color="#b45309" />;
  if (type === "compass") return <Compass size={14} color="#b45309" />;
  if (type === "navigation") return <Navigation size={14} color="#b45309" />;
  return <Car size={15} color="#b45309" />;
}

export default function HeroSlider() {
  const { openBooking } = useBooking();
  const total = HERO_SLIDES.length;
  // Append a clone of slide 0 at the end for seamless infinite right-to-left looping
  const extendedSlides = [...HERO_SLIDES, HERO_SLIDES[0]];

  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const isJumpingRef = useRef(false);

  const activeDot = index % total;

  const goNext = useCallback(() => {
    if (isJumpingRef.current) return;
    setIsTransitioning(true);
    setIndex((prev) => prev + 1);
  }, []);

  const goPrev = useCallback(() => {
    if (isJumpingRef.current) return;
    if (index === 0) {
      isJumpingRef.current = true;
      setIsTransitioning(false);
      setIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setIndex(total - 1);
          isJumpingRef.current = false;
        });
      });
    } else {
      setIsTransitioning(true);
      setIndex((prev) => prev - 1);
    }
  }, [index, total]);

  const goToSlide = (targetIdx) => {
    if (isJumpingRef.current || targetIdx === activeDot) return;
    setIsTransitioning(true);
    setIndex(targetIdx);
  };

  const handleTransitionEnd = () => {
    if (index >= total) {
      setIsTransitioning(false);
      setIndex(0);
    }
  };

  // Smooth auto-advance right-to-left every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 4500);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (delta > 50) goPrev();
    else if (delta < -50) goNext();
  };

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="hero-slider-section"
      aria-label="Featured pilgrimage destinations"
      style={{
        position: "relative",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Seamless Horizontal Right-to-Left Track */}
      <div
        onTransitionEnd={handleTransitionEnd}
        style={{
          display: "flex",
          width: "100%",
          transform: `translate3d(-${index * 100}%, 0, 0)`,
          transition: isTransitioning
            ? "transform 0.9s cubic-bezier(0.25, 0.8, 0.25, 1)"
            : "none",
          willChange: "transform",
        }}
      >
        {extendedSlides.map((slide, slideIdx) => {
          const isCurrent =
            slideIdx === index || (index === total && slideIdx === 0);

          return (
            <div
              key={`${slide.id}-${slideIdx}`}
              className="hero-slide-item"
              style={{
                position: "relative",
                flex: "0 0 100%",
                width: "100%",
                minWidth: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                paddingTop: "68px",
                paddingBottom: "92px",
                overflow: "hidden",
              }}
            >
              {/* Slide Background Image */}
              <img
                src={slide.image}
                alt={slide.alt}
                loading={slideIdx === 0 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={slideIdx === 0 ? "high" : "auto"}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: slide.objectPosition || "center",
                  pointerEvents: "none",
                  transform: isCurrent ? "scale(1.03)" : "scale(1)",
                  transition: "transform 6s ease-out",
                }}
              />

              {/* Soft Central Radial Halo for Crisp Text Contrast while keeping image vibrant */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(ellipse 72% 76% at 50% 48%, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.72) 48%, rgba(255, 255, 255, 0.24) 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Subtle bottom gradient for clean border blend */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: "90px",
                  background:
                    "linear-gradient(to top, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0) 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Slide Hero Content with smooth transition */}
              <div
                className="container"
                style={{
                  position: "relative",
                  zIndex: 2,
                  textAlign: "center",
                  opacity: isCurrent ? 1 : 0.25,
                  transform: isCurrent ? "translateY(0)" : "translateY(14px)",
                  transition:
                    "opacity 0.65s cubic-bezier(0.25, 0.8, 0.25, 1) 0.12s, transform 0.65s cubic-bezier(0.25, 0.8, 0.25, 1) 0.12s",
                }}
              >
                <div style={{ maxWidth: "860px", margin: "0 auto" }}>
                  {/* Badge */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 18px",
                      borderRadius: "9999px",
                      backgroundColor: "rgba(255, 251, 235, 0.96)",
                      border: "1px solid #fde68a",
                      fontSize: "0.875rem",
                      fontWeight: 700,
                      color: "#b45309",
                      marginBottom: "20px",
                      boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
                    }}
                  >
                    <BadgeIcon type={slide.badgeIcon} />
                    <span>{slide.badge}</span>
                  </div>

                  {/* Headline */}
                  <h1
                    style={{
                      fontSize: "clamp(2.2rem, 4.4vw, 3.5rem)",
                      fontWeight: 900,
                      color: "#0f172a",
                      lineHeight: 1.15,
                      letterSpacing: "-0.03em",
                      marginBottom: "14px",
                    }}
                  >
                    {slide.title}
                  </h1>

                  {/* Hindi Subheading */}
                  <div
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: "#b45309",
                      marginBottom: "18px",
                    }}
                  >
                    {slide.subtitleHindi}
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: "1.06rem",
                      color: "#334155",
                      lineHeight: 1.7,
                      maxWidth: "740px",
                      margin: "0 auto 30px",
                      fontWeight: 500,
                    }}
                  >
                    {slide.description}
                  </p>

                  {/* Action Buttons */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "center",
                      gap: "14px",
                      alignItems: "center",
                    }}
                  >
                    <button
                      onClick={() => openBooking(slide.bookingPackage)}
                      className="btn-whatsapp"
                      style={{
                        padding: "14px 30px",
                        fontSize: "1.02rem",
                        borderRadius: "12px",
                      }}
                    >
                      <MessageCircle size={19} />
                      {slide.primaryLabel}
                    </button>

                    {slide.secondaryType === "call" ? (
                      <a
                        href={`tel:+91${OWNER_INFO.phone.replace(/\s+/g, "")}`}
                        className="btn-outline"
                        style={{
                          padding: "13px 26px",
                          fontSize: "1.02rem",
                          borderRadius: "12px",
                          backgroundColor: "#ffffff",
                        }}
                      >
                        <Phone size={18} color="#2563eb" />
                        {slide.secondaryLabel}
                      </a>
                    ) : (
                      <Link
                        href={slide.secondaryHref}
                        className="btn-outline"
                        style={{
                          padding: "13px 26px",
                          fontSize: "1.02rem",
                          borderRadius: "12px",
                          backgroundColor: "#ffffff",
                        }}
                      >
                        <Compass size={17} color="#b45309" />
                        {slide.secondaryLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Left / Right Subtle Arrow Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hero-nav-arrow"
        style={{ left: "18px" }}
      >
        <ChevronLeft size={22} color="#0f172a" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hero-nav-arrow"
        style={{ right: "18px" }}
      >
        <ChevronRight size={22} color="#0f172a" />
      </button>

      {/* Bottom Slide Indicators */}
      <div
        role="tablist"
        aria-label="Hero slides"
        style={{
          position: "absolute",
          bottom: "22px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 5,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(6px)",
          padding: "7px 12px",
          borderRadius: "9999px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
        }}
      >
        {HERO_SLIDES.map((s, i) => {
          const isActive = i === activeDot;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show ${s.title}`}
              onClick={() => goToSlide(i)}
              style={{
                width: isActive ? "26px" : "9px",
                height: "9px",
                borderRadius: "9999px",
                backgroundColor: isActive ? "#d97706" : "#cbd5e1",
                transition: "all 0.3s ease",
                padding: 0,
              }}
            />
          );
        })}
      </div>

      <style jsx>{`
        .hero-slider-section,
        .hero-slide-item {
          min-height: 540px;
        }
        @media (min-width: 860px) {
          .hero-slider-section,
          .hero-slide-item {
            min-height: clamp(600px, calc(100svh - 98px), 840px);
          }
        }
        .hero-nav-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 5;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.9);
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .hero-nav-arrow:hover {
          background-color: #fffbeb;
          border-color: #fde68a;
          transform: translateY(-50%) scale(1.06);
        }
        @media (max-width: 768px) {
          .hero-nav-arrow {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
