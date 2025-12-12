"use client";

import {
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  type LucideProps,
} from "lucide-react";

export const Icons = {
  X: (props: LucideProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  ),
  Facebook: Facebook,
  Instagram: Instagram,
  Youtube: Youtube,
};

export type IconName = keyof typeof Icons;
