import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MaxxEvo Tour — путешествия начинаются с дороги",
  description:
    "Клуб авторских автомобильных путешествий. Маршруты, красивые автомобили и время, чтобы не торопиться.",
  applicationName: "MaxxEvo Tour",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
