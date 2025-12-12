"use client";

import {
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  type LucideProps,
} from "lucide-react";

export const Icons = {
  Twitter: Twitter,
  Facebook: Facebook,
  Instagram: Instagram,
  Youtube: Youtube,
};

export type IconName = keyof typeof Icons;
