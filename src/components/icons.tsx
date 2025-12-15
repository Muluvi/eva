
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

export const Icons = {
  Instagram: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1763657779/Instagram_Logo_4_mogkdl.png", "Instagram"),
  Youtube: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765721612/yt_logo_fullcolor_white_digital_d6vxgj.png", "Youtube"),
  Tiktok: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765720754/TikTok-logo-RGB-Horizontal-white_vh4efn.png", "Tiktok"),
  Soundcloud: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765721100/686243c90161ea53ca36dd68_01-primary-white-transparent-p-1600_y4btv4.png", "Soundcloud"),
  Apple: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765721099/Logo_1_trv9su.png", "Apple Music"),
  Spotify: createLogoComponent("https://storage.googleapis.com/pr-newsroom-wp/1/2018/11/Spotify_Logo_RGB_White.png", "Spotify"),
  Facebook: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765809831/Facebook_Logo_Secondary_2_klwznk.png", "Facebook"),
  X: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765809831/x-logo-white_fe2yf1.png", "X"),
};

export type IconName = keyof typeof Icons;
