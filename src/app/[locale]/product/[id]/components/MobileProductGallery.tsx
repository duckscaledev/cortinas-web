"use client";

import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "react-aria-components";

type MobileProductGalleryProps = {
  images: readonly string[];
  productName: string;
  selectedImage: number;
  onSelect: (index: number) => void;
  onZoom: () => void;
};

const positions = [
  { x: "0%", y: "0%", rotate: 0, scale: 1, opacity: 1 },
  { x: "-9%", y: "5%", rotate: -7, scale: 0.88, opacity: 1 },
  { x: "9%", y: "7%", rotate: 7, scale: 0.88, opacity: 1 },
  { x: "0%", y: "8%", rotate: 0, scale: 0.84, opacity: 0 },
];

const buttonClassName =
  "flex size-11 items-center justify-center rounded-full border border-[#0F0F0E]/15 bg-white text-[#0F0F0E] focus-visible:outline-2 focus-visible:outline-offset-2";

export const MobileProductGallery = ({
  images,
  productName,
  selectedImage,
  onSelect,
  onZoom,
}: MobileProductGalleryProps) => {
  const t = useTranslations("Product");
  const reduceMotion = useReducedMotion();
  const count = images.length;
  const next = () => onSelect((selectedImage + 1) % count);
  const previous = () => onSelect((selectedImage + count - 1) % count);

  return (
    <div className="lg:hidden" role="group" aria-label={t("gallery")}>
      <div className="relative mx-auto aspect-[4/5] w-[78%] max-w-80">
        {images.map((image, index) => {
          const depth = (index - selectedImage + count) % count;
          const active = depth === 0;

          return (
            <motion.div
              key={image}
              initial={false}
              animate={positions[Math.min(depth, positions.length - 1)]}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 26 }}
              style={{ zIndex: count - depth }}
              className={`absolute inset-0 ${active ? "" : "pointer-events-none"}`}
              aria-hidden={!active}
            >
              <motion.div
                drag={active ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={reduceMotion ? 0 : 0.7}
                dragMomentum={false}
                onDragEnd={(_, { offset, velocity }) => {
                  if (Math.abs(offset.x) > 70 || (Math.abs(offset.x) > 20 && Math.abs(velocity.x) > 550)) {
                    next();
                  }
                }}
                className="relative h-full touch-pan-y overflow-hidden rounded-lg bg-[#EEECE7] shadow-md"
              >
                <Image
                  src={image}
                  alt={active ? t("imageAlt", { name: productName, number: index + 1 }) : ""}
                  fill
                  unoptimized
                  draggable={false}
                  sizes="(max-width: 420px) 78vw, 320px"
                  className="pointer-events-none object-cover"
                />
              </motion.div>
            </motion.div>
          );
        })}
        <Button
          onPress={onZoom}
          aria-label={t("zoomImage")}
          className={`absolute top-2 right-2 z-10 ${buttonClassName}`}
        >
          <ZoomIn aria-hidden="true" size={18} />
        </Button>
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <Button onPress={previous} aria-label={t("previousImage")} className={buttonClassName}>
          <ChevronLeft aria-hidden="true" size={18} />
        </Button>
        <span aria-live="polite" className="min-w-12 text-center text-sm text-[#6A655E] tabular-nums">
          {selectedImage + 1} / {count}
        </span>
        <Button onPress={next} aria-label={t("nextImage")} className={buttonClassName}>
          <ChevronRight aria-hidden="true" size={18} />
        </Button>
      </div>
      <p className="mt-2 text-center text-xs text-[#6A655E]">{t("swipeImages")}</p>
    </div>
  );
};
