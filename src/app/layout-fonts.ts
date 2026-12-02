import { Outfit, Plus_Jakarta_Sans } from "next/font/google"; const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });


const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const fontClassName = `${jakarta.variable} ${outfit.variable} font-sans antialiased`;
