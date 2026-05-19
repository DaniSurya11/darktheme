"use client";

import Image from "next/image";
import { Cinzel, Great_Vibes, Cormorant_Garamond, Marcellus } from "next/font/google";
import type { StaticImageData } from "next/image";
import { type CSSProperties, type ComponentProps } from "react";
import { motion } from "framer-motion";

import borderOne from "../assets/border1.svg";
import borderTwo from "../assets/border2.svg";
import flowerBottomLeft from "../assets/flower-bottom-left.svg";
import flowerBottomRight from "../assets/flower-bottom-right.svg";
import flowerTopLeft from "../assets/flower-top-left.svg";
import flowerTopRight from "../assets/flower-top-right.svg";
import ring from "../assets/ring.svg";
import shadowRing from "../assets/shadow-ring.svg";
import deviderTop from "../assets/devider-top.svg";
import deviderBottom from "../assets/devider-bottom.svg";
import referenceImg from "../assets/Black and Gold Elegant Wedding Invitation.png";

/* ─── Debug: set to true to show reference overlay ─── */
const SHOW_REFERENCE = false;

const floralConfig: Record<string, CSSProperties> = {
  topLeft: {
    width: "37.68%",
    top: "0%",
    left: "-9.05%",
    zIndex: 20,
  },
  topRight: {
    width: "59.17%",
    top: "0%",
    right: "-27.77%",
    zIndex: 20,
  },
  bottomLeft: {
    width: "60.38%",
    left: "-20.5%",
    top: "47.6%",
    zIndex: 20,
  },
  bottomRight: {
    width: "38.64%",
    right: "-11%",
    top: "56%",
    zIndex: 20,
  },
};

const frameConfig: Record<string, CSSProperties> = {
  borderOne: {
    width: "89%",
    left: "5.5%",
    top: "13%",
    zIndex: 10,
  },
  borderTwo: {
    width: "89.5%",
    left: "5%",
    top: "12%",
    zIndex: 10,
  },
};

const contentConfig: Record<string, CSSProperties> = {
  ringShadow: {
    width: "45%",
    top: "57%",
    left: "50%",

    zIndex: 10,
  },
  rings: {
    width: "22%",
    top: "56.3%",
    left: "52%",

    zIndex: 20,
  },
  saveTheDate: {
    top: "18%",
    left: "50%",

    zIndex: 40,
    fontSize: "clamp(0.8rem, 1.8cqw, 1rem)",
    letterSpacing: "0em",
  },
  namesBlock: {
    width: "80%",
    top: "23.2%",
    left: "50%",

    zIndex: 40,
  },
  nameSebastian: {
    fontSize: "clamp(1.75rem, 12.5cqw, 3.25rem)",
    lineHeight: "0.9",
    letterSpacing: "0.02em",
  },
  nameAnd: {
    fontSize: "clamp(0.6rem, 4.5cqw, 1.25rem)",
    lineHeight: "1",
    marginTop: "0%",
    letterSpacing: "0.05em",
  },
  nameCahayaDewi: {
    fontSize: "clamp(1.6rem, 11cqw, 2.6rem)",
    lineHeight: "0.9",
    marginTop: "-1.6%",
    letterSpacing: "0.02em",
  },
  dividerTop: {
    width: "60%",
    top: "35.8%",
    left: "50%",

    zIndex: 40,
  },
  dateRow: {
    top: "37.3%",
    left: "50%",

    zIndex: 40,
    gap: "clamp(0.75rem, 0cqw, 2rem)",
  },
  dateMonthDay: {
    fontSize: "clamp(0.4rem, 2.9cqw, 0.75rem)",
    fontWeight: 250,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
  },
  dateNumber: {
    fontSize: "clamp(1rem, 7.5cqw, 2.25rem)",
    lineHeight: "0.95",
    fontFamily: '"Glacial Indifference", sans-serif',
  },
  dividerBottom: {
    width: "60%",
    top: "40.9%",
    left: "50%",

    zIndex: 40,
  },
  quote: {
    width: "70%",
    top: "43.8%",
    left: "50%",

    zIndex: 40,
    fontSize: "clamp(0.47rem, 1.22cqw, 0.6rem)",
    fontFamily: '"Glacial Indifference", sans-serif',
    lineHeight: "1.1",
    letterSpacing: "0.03em",
  },
  rsvp: {
    top: "47%",
    left: "49.7%",

    zIndex: 40,
    fontSize: "clamp(0.47rem, 1.22cqw, 0.6rem)",
    fontFamily: '"Glacial Indifference", sans-serif',
    letterSpacing: "0.03em",
  },
  address: {
    top: "48.9%",
    left: "50%",

    zIndex: 40,
    fontSize: "clamp(0.67rem, 1.76cqw, 0.87rem)",
    fontFamily: '"Glacial Indifference", sans-serif',
    lineHeight: "1.1",
    letterSpacing: "0.03em",
  },
};

/* ─── Fonts ─── */
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

/* ─── Trimmed SVG asset helper ─── */
function TrimmedAsset({
  src,
  className,
  trim,
  priority,
  sizes,
  style,
  ...motionProps
}: {
  src: StaticImageData;
  className: string;
  trim: { x: number; y: number; width: number; height: number };
  priority?: boolean;
  sizes: string;
  style?: CSSProperties;
} & ComponentProps<typeof motion.div>) {
  const vb = [trim.x * 0.75, trim.y * 0.75, trim.width * 0.75, trim.height * 0.75]
    .map((v) => Number(v.toFixed(3)))
    .join(",");

  return (
    <motion.div className={`absolute overflow-hidden ${className}`} style={style} {...motionProps}>
      <Image
        src={`${src.src}#svgView(viewBox(${vb}))`}
        alt=""
        fill
        priority={priority}
        sizes={sizes}
        unoptimized
        className="object-fill"
      />
    </motion.div>
  );
}

export default function RoyalHero() {
  /*
    Divider SVG coordinate conversion:
    SVG viewBox is 0 0 750 750, TrimmedAsset applies ×0.75 to convert from 1000-space.
    devider-top.svg content in 750-space: x=243, y=109, w=264, h=18
      → in 1000-space: x=324, y=145.3, w=352, h=24
    devider-bottom.svg content in 750-space: x=222, y=121, w=265, h=19
      → in 1000-space: x=296, y=161.3, w=353.3, h=25.3
  */

  return (
    <section
      className="relative flex w-full items-center justify-center overflow-hidden bg-black text-white"
      style={{ minHeight: "100svh" }}
    >
      {/* ── Card canvas ──
          Reference image is portrait, approximately 828 × 1792.
          We use 100vw on mobile, capped at 430px on desktop to simulate a phone screen perfectly.
      */}
      <div 
        className="relative w-full max-w-[430px] overflow-hidden bg-black"
        style={{ aspectRatio: "828/1792", containerType: "inline-size" }}
      >

        {/* ═══ Reference overlay (debug) ═══ */}
        {SHOW_REFERENCE && (
          <div className="pointer-events-none absolute inset-0 z-[999]">
            <Image
              src={referenceImg}
              alt="Reference Overlay"
              fill
              sizes="100vw"
              className="object-contain opacity-30"
              priority
            />
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(rgba(255,215,0,0.32) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.32) 1px, transparent 1px)",
                backgroundSize:
                  "calc(100% / 20) calc(100% / 20), calc(100% / 20) calc(100% / 20), calc(100% / 4) calc(100% / 4), calc(100% / 4) calc(100% / 4)",
              }}
            />
            <div className="absolute left-3 top-3 rounded bg-black/70 px-2 py-1 font-mono text-[10px] leading-none text-white">
              REF 828x1792 | overlay 30% | grid 5% / 25%
            </div>
          </div>
        )}

        {/* ═══ Decorative / asset layer ═══ */}
        <div className="pointer-events-none absolute inset-0 select-none">

          {/* Border 1 — inner tilted gold rectangle */}
          <TrimmedAsset
            src={borderOne}
            priority
            trim={{ x: 151, y: 167, width: 529, height: 687 }}
            sizes="100vw"
            className="aspect-[529/687]"
            style={{ ...frameConfig.borderOne }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Border 2 — outer tilted gold rectangle */}
          <TrimmedAsset
            src={borderTwo}
            priority
            trim={{ x: 149, y: 155, width: 532, height: 689 }}
            sizes="100vw"
            className="aspect-[532/689]"
            style={{ ...frameConfig.borderTwo }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          />

          {/* Flower — top-left */}
          <TrimmedAsset
            src={flowerTopLeft}
            priority
            trim={{ x: 64, y: 0, width: 226, height: 276 }}
            sizes="34vw"
            className="aspect-[226/276]"
            style={{ ...floralConfig.topLeft, ...(SHOW_REFERENCE ? { outline: "1px solid red" } : {}) }}
            initial={{ opacity: 0, x: -30, y: -30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 2.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Flower — top-right */}
          <TrimmedAsset
            src={flowerTopRight}
            priority
            trim={{ x: 525, y: 0, width: 353, height: 365 }}
            sizes="45vw"
            className="aspect-[353/365]"
            style={{ ...floralConfig.topRight, ...(SHOW_REFERENCE ? { outline: "1px solid red" } : {}) }}
            initial={{ opacity: 0, x: 30, y: -30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 2.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Flower — bottom-left */}
          <TrimmedAsset
            src={flowerBottomLeft}
            trim={{ x: 0, y: 616, width: 354, height: 365 }}
            sizes="56vw"
            className="aspect-[354/365]"
            style={{ ...floralConfig.bottomLeft, ...(SHOW_REFERENCE ? { outline: "1px solid red" } : {}) }}
            initial={{ opacity: 0, x: -30, y: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 2.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Flower — bottom-right */}
          <TrimmedAsset
            src={flowerBottomRight}
            trim={{ x: 552, y: 724, width: 226, height: 276 }}
            sizes="35vw"
            className="aspect-[226/276]"
            style={{ ...floralConfig.bottomRight, ...(SHOW_REFERENCE ? { outline: "1px solid red" } : {}) }}
            initial={{ opacity: 0, x: 30, y: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 2.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Ring shadow */}
          <TrimmedAsset
            src={shadowRing}
            trim={{ x: 290, y: 737, width: 271, height: 78 }}
            sizes="30vw"
            className="aspect-[271/78]"
            style={{ ...contentConfig.ringShadow }}
            initial={{ opacity: 0, x: "-50%" }}
            animate={{ opacity: 1, x: "-50%" }}
            transition={{ duration: 2.5, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Rings */}
          <TrimmedAsset
            src={ring}
            trim={{ x: 367, y: 725, width: 125, height: 64 }}
            sizes="15vw"
            className="aspect-[125/64]"
            style={{ ...contentConfig.rings }}
            initial={{ opacity: 0, scale: 0.9, x: "-50%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%" }}
            transition={{ duration: 2.5, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* ═══ Text / content layer ═══
            All text is absolutely positioned from the top of the 828×1792 canvas.
            Using top-% values calibrated to the reference image.
        */}

        {/* ── SAVE THE DATE ── */}
        <motion.p
          className={`${cinzel.className} absolute text-center font-medium uppercase text-[#e8e4e1]`}
          style={{ ...contentConfig.saveTheDate }}
          initial={{ opacity: 0, y: 15, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          transition={{ duration: 1.2, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Save The Date
        </motion.p>

        {/* ── Names block ── */}
        <motion.div
          className={`${greatVibes.className} absolute flex flex-col items-center font-normal leading-[0.84] text-white`}
          style={{ ...contentConfig.namesBlock }}
          initial={{ opacity: 0, y: 15, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          transition={{ duration: 1.2, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span style={{ ...contentConfig.nameSebastian }}>
            Sebastian
          </span>
          <span className="leading-none" style={{ ...contentConfig.nameAnd }}>
            And
          </span>
          <span style={{ ...contentConfig.nameCahayaDewi }}>
            Cahaya Dewi
          </span>
        </motion.div>

        {/* ── Divider top ── */}
        <TrimmedAsset
          src={deviderTop}
          trim={{ x: 324, y: 145.3, width: 352, height: 24 }}
          sizes="60vw"
          className="aspect-[352/24]"
          style={{ ...contentConfig.dividerTop }}
          initial={{ opacity: 0, y: 15, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          transition={{ duration: 1.2, delay: 1.9, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* ── Date row ── */}
        <motion.div
          className="absolute flex items-center justify-center text-white"
          style={{ ...contentConfig.dateRow }}
          initial={{ opacity: 0, y: 15, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          transition={{ duration: 1.2, delay: 2.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={marcellus.className} style={{ ...contentConfig.dateMonthDay }}>
            October
          </span>
          <span style={{ ...contentConfig.dateNumber }}>
            23
          </span>
          <span className={marcellus.className} style={{ ...contentConfig.dateMonthDay }}>
            Monday
          </span>
        </motion.div>

        {/* ── Divider bottom ── */}
        <TrimmedAsset
          src={deviderBottom}
          trim={{ x: 296, y: 161.3, width: 353.3, height: 25.3 }}
          sizes="60vw"
          className="aspect-[353/25]"
          style={{ ...contentConfig.dividerBottom }}
          initial={{ opacity: 0, y: 15, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          transition={{ duration: 1.2, delay: 2.3, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* ── Quote ── */}
        <motion.p
          className={`${cormorant.className} absolute text-center font-light leading-[1.65] text-[#c8c3bf]`}
          style={{ ...contentConfig.quote }}
          initial={{ opacity: 0, y: 15, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          transition={{ duration: 1.2, delay: 2.5, ease: [0.16, 1, 0.3, 1] }}
        >
          I will marry my best friend, the person with whom I
          <br />
          laugh, live, dream, and love.
        </motion.p>

        {/* ── RSVP ── */}
        <motion.p
          className={`${cormorant.className} absolute whitespace-nowrap text-center font-light text-[#a9a4a0]`}
          style={{ ...contentConfig.rsvp }}
          initial={{ opacity: 0, y: 15, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          transition={{ duration: 1.2, delay: 2.7, ease: [0.16, 1, 0.3, 1] }}
        >
          RSVP before 15th October on +123-456-7890
        </motion.p>

        {/* ── Address ── */}
        <motion.p
          className="absolute text-center font-normal text-white"
          style={{ ...contentConfig.address }}
          initial={{ opacity: 0, y: 15, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          transition={{ duration: 1.2, delay: 2.9, ease: [0.16, 1, 0.3, 1] }}
        >
          123 Anywhere St., Any City,
          <br />
          ST 12345
        </motion.p>
      </div>
    </section>
  );
}
