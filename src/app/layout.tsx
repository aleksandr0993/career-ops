import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppShell } from "@/components/layout/app-shell";
import { getCurrentUser } from "@/lib/auth";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Career-Ops — AI Job Evaluator for Data & ML Professionals",
  description:
    "Оценка вакансий, ATS-совместимость и подготовка к интервью для Data / ML / Analytics специалистов.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <html lang="ru">
      <body className={`${inter.variable} font-sans antialiased`}>
        <AppShell userEmail={user?.email}>{children}</AppShell>
      </body>
    </html>
  );
}
