import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
    title: "Solenya - Your Privacy Dashboard",
    description: "India's Premier Consent Manager - Manage your digital privacy under DPDP Act 2023",
    keywords: ["privacy", "consent manager", "DPDP", "data protection", "India"],
    authors: [{ name: "Solenya" }],
    viewport: "width=device-width, initial-scale=1",
    themeColor: "#0a0a0f",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
