import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Altaf Electronic | Chakwal",
 description: "Altaf Electronic — trusted electronics accessories in Urdu Bazar, Chakwal for 26 years."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}