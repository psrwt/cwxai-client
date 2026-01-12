import { Roboto } from "next/font/google";
import { Roboto_Slab } from "next/font/google";

export const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto",
  display: "swap",
});

export const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-roboto-slab",
  display: "swap",
}); 

