import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MaxxEvo Tour",
  description: "Авторские автомобильные путешествия по городам и красивым местам России.",
  applicationName: "MaxxEvo Tour",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
