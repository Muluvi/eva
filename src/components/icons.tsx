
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
  Tiktok: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765720754/TikTok-logo-RGB-Horizontal-white_vh4efn.png", "Tiktok"),
  Soundcloud: Soundcloud,
  Apple: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Symbol_5_s2idxq.png", "Apple Music"),
  Spotify: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Full_Logo_RGB_Green_aphxmv.png", "Spotify"),
};

export type IconName = keyof typeof Icons;
