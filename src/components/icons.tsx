
"use client";

import {
  type LucideProps,
} from "lucide-react";
import React from "react";
import Image from "next/image";

const createLogoComponent = (src: string, alt: string, width: number, height: number) => {
    const Component = (props: LucideProps) => (
        <div className={props.className}>
            <Image src={src} alt={alt} width={width} height={height} quality={100} className="object-contain" />
        </div>
    );
    Component.displayName = alt;
    return Component;
};

export const Icons = {
  Instagram: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1763657779/Instagram_Logo_4_mogkdl.png", "Instagram", 120, 40),
  Youtube: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765721612/yt_logo_fullcolor_white_digital_d6vxgj.png", "Youtube", 120, 30),
  Tiktok: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765720754/TikTok-logo-RGB-Horizontal-white_vh4efn.png", "Tiktok", 120, 40),
  Soundcloud: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765721100/686243c90161ea53ca36dd68_01-primary-white-transparent-p-1600_y4btv4.png", "Soundcloud", 160, 30),
  Apple: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1766429704/Apple_Music_logo_a4tdhy.png", "Apple Music", 120, 40),
  Spotify: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Full_Logo_RGB_Green_aphxmv.png", "Spotify", 120, 36),
  Facebook: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1765889247/AZsnL4dMdfGc81To27QzCg-AZsnL4dMtdFVyuKofEOY6Q_20251216_154319_0000_nq9hvp.png", "Facebook", 120, 30),
  X: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1763590344/X_idVRwaKp9b_4_vpw8j2.png", "X", 30, 30),
  Mixcloud: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1767368053/6e028600-2341-4632-9e46-78fffdae5809_20260102_183329_0000_araocz.png", "Mixcloud", 120, 40),
  FamilyRadio: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1767881854/c4af9bc6-b80c-4f5a-8774-86f14e02e3ed_20260108_171416_0000_gmbve1.png", "Family Radio", 140, 30),
  TruthFM: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1767881853/6c561a15-e999-47fa-8b12-6b6784dc4697_20260108_171638_0000_jsm0ft.png", "Truth FM", 140, 40),
  CapitalFM: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1763588378/capital-fm-kenya-seeklogo_sdttin.png", "Capital FM", 120, 40),
  KBC: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1763588323/img_2_1763587997117_dnvptc.jpg", "KBC", 120, 40),
  NTV: createLogoComponent("https://res.cloudinary.com/da5j0zjok/image/upload/v1763588323/NTV_Kenya_idIsitgckX_1_n5sful.png", "NTV", 120, 40),
};

export type IconName = keyof typeof Icons;
