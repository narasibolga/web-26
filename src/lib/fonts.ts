import { Noto_Serif } from "next/font/google";
import localFont from "next/font/local";

export const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const brandon = localFont({
  src: [
    {
      path: "../app/[locale]/fonts/BrandonGrotesque-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/[locale]/fonts/BrandonGrotesque-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../app/[locale]/fonts/BrandonGrotesque-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
});
