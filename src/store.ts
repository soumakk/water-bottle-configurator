import type { ClassValue } from "clsx";
import clsx from "clsx";
import { atomWithStorage } from "jotai/utils";
import { twMerge } from "tailwind-merge";

export const BOTTLE_CONFIG: IColor[] = [
  {
    name: "Sky Blue",
    baseColor: "#9DD9F3",
    lightVersion: "#DDF5FF",
    accentColor: "#FF7A00",
  },
  {
    name: "Butter Cream",
    baseColor: "#FFF2B2",
    lightVersion: "#FFF9DB",
    accentColor: "#5A5A00",
  },
  {
    name: "Steel Cyan",
    baseColor: "#3E556B",
    lightVersion: "#8FAFC4",
    accentColor: "#00FFFF",
  },
  {
    name: "Peach Soft",
    baseColor: "#FFE2CC",
    lightVersion: "#FFF4EB",
    accentColor: "#008080",
  },
  {
    name: "Olive Sunset",
    baseColor: "#6F8A3A",
    lightVersion: "#B4D06B",
    accentColor: "#FF7F50",
  },
  {
    name: "Arctic",
    baseColor: "#F5F8FA",
    accentColor: "#007AFF",
    lightVersion: "#FFFFFF",
  },
  {
    name: "Charcoal Orange",
    baseColor: "#4A4A4A",
    lightVersion: "#7A7A7A",
    accentColor: "#FF6A00",
  },
  {
    name: "Mint Fresh",
    baseColor: "#B7FFB7",
    lightVersion: "#E8FFE8",
    accentColor: "#FF4D6D",
  },
  {
    name: "Dusty Blue",
    baseColor: "#B7C9E2",
    lightVersion: "#E6EEF9",
    accentColor: "#1B3A57",
  },
  {
    name: "Terracotta",
    baseColor: "#D1874A",
    accentColor: "#283618",
    lightVersion: "#E8B07A",
  },
  {
    name: "Ice Grey",
    baseColor: "#E8E8E8",
    lightVersion: "#FAFAFA",
    accentColor: "#1A1A1A",
  },
  {
    name: "Lavender Dream",
    baseColor: "#F0F0FF",
    lightVersion: "#FFFFFF",
    accentColor: "#6A0DAD",
  },
  {
    name: "Sand",
    baseColor: "#E3D8CF",
    accentColor: "#D00000",
    lightVersion: "#F8F1EA",
  },
  {
    name: "Glacier Teal",
    baseColor: "#CFF5F2",
    lightVersion: "#EFFFFD",
    accentColor: "#006D77",
  },

  {
    name: "Blush",
    baseColor: "#F2A58A",
    accentColor: "#83C5BE",
    lightVersion: "#FFE5DC",
  },
  {
    name: "Ivory Gold",
    baseColor: "#FFFDF5",
    lightVersion: "#FFFFFF",
    accentColor: "#C9A200",
  },
  {
    name: "Sage",
    baseColor: "#8FAF8E",
    accentColor: "#F3E5AB",
    lightVersion: "#C7D9C4",
  },
  {
    name: "Baby Pink",
    baseColor: "#FFD1DC",
    lightVersion: "#FFF0F5",
    accentColor: "#4B0082",
  },
];

interface IColor {
  name: string;
  baseColor: string;
  accentColor: string;
  lightVersion: string;
}

export const activeStyleStore = atomWithStorage("style", 0);
export const activeColorStore = atomWithStorage<IColor | null>(
  "color",
  BOTTLE_CONFIG[0],
);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
