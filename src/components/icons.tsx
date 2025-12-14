
"use client";

import {
  type LucideProps,
} from "lucide-react";
import React from "react";
import Image from "next/image";

const createLogoComponent = (src: string, alt: string) => {
    const Component = (props: LucideProps) => (
        <div style={{ width: props.width, height: props.height }} className={props.className}>
            <Image src={src} alt={alt} width={Number(props.width) || 120} height={Number(props.height) || 40} />
        </div>
    );
    Component.displayName = alt;
    return Component;
};


const Tiktok = (props: LucideProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.84-.95-6.6-2.8-1.75-1.85-2.8-4.2-2.92-6.53-.02-2.95-.01-5.9.01-8.84.02-1.52.53-3.02 1.65-4.13 1.22-1.2 2.89-1.87 4.58-1.95 1.6-.08 3.2-.02 4.8-.02zM12.26 6.63c-1.37 0-2.73.02-4.1.02-1.1.02-2.18.44-2.98 1.25-.85.87-1.31 2.03-1.33 3.23-.03 2.95-.02 5.9.01 8.85.03 1.34.46 2.65 1.33 3.65.91 1.05 2.25 1.66 3.69 1.66 1.44 0 2.88.01 4.32.01 1.13 0 2.25-.43 3.05-1.25.86-.87 1.31-2.02 1.33-3.23.03-2.95.02-5.9-.01-8.85-.03-1.34-.46-2.65-1.33-3.65-.91-1.05-2.25-1.66-3.69-1.66-1.44 0-2.88-.01-4.32-.01z" />
  </svg>
);

const Soundcloud = (props: LucideProps) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor"
        {...props}
    >
        <path d="M7 17.998a4.5 4.5 0 1 1-4.5-4.5v-2.5h1V13.5a3.5 3.5 0 1 0 3.5 3.498zM23 13.498h1v-2.5h-1zM21 13.498h1v-2.5h-1zM19 13.498h1v-2.5h-1zM17 13.498h1v-2.5h-1zM5.5 13.498h-1V9.998a4.5 4.5 0 0 1 4.5-4.5 4.92 4.92 0 0 1 2.45.624 3.5 3.5 0 0 1 3.45-2.124 3.5 3.5 0 0 1 3.5 3.5v5.999h-1v-5.999a2.5 2.5 0 0 0-2.5-2.5 2.5 2.5 0 0 0-2.5 2.5v7.5h-1v-7.5a3.5 3.5 0 0 0-3.5-3.5 3.5 3.5 0 0 0-3.5 3.5z"/>
    </svg>
);

export const Icons = {
  Instagram: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1763657779/Instagram_Logo_4_mogkdl.png", "Instagram"),
  Youtube: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1764351541/YouTube_Logo_2_r3wox5.webp", "Youtube"),
  Tiktok: Tiktok,
  Soundcloud: Soundcloud,
  Apple: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Symbol_5_s2idxq.png", "Apple Music"),
  Spotify: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Full_Logo_RGB_Green_aphxmv.png", "Spotify"),
};

export type IconName = keyof typeof Icons;
