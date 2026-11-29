"use client";

import type { ComponentProps } from "react";
import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";

const MotionLink = motion.create(Link);

type CollectionCarouselLinkProps = Pick<ComponentProps<typeof Link>, "href" | "className" | "children">;

export const CollectionCarouselLink = (props: CollectionCarouselLinkProps) => (
  <MotionLink
    {...props}
    initial={false}
    animate={{ "--collection-tap-scale": 1 }}
    whileTap={{ "--collection-tap-scale": 0.975 }}
    transition={{ duration: 0.15 }}
  />
);
