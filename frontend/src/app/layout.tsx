import type {Metadata} from "next";
import {Changa_One} from "next/font/google";
import "./globals.css";
import {Navbar} from "@/widgets/navbar";

const changaOne = Changa_One({
    weight: "400",
    display: "swap",
    variable: "--font-changa-one",
});

export const metadata: Metadata = {
    title: {
        default: "Red Web Movies",
        template: "%s | Red Web Movies",
    },
    description: "Movie platform",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={changaOne.variable}>
        <body className='w-full min-h-screen bg-black text-gray-300 overflow-y-auto'>
        <Navbar/>
        {children}
        </body>
        </html>
    );
}