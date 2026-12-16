import "./globals.css";

export const metadata = {
  title: "Akash Mokhle — Full-Stack Developer",
  description:
    "Portfolio of Akash Mokhle, a full-stack developer and UI/UX designer building modern web and mobile experiences.",
  keywords: ["Akash Mokhle", "Full-Stack Developer", "React", "Next.js", "Vue.js", "CodeIgniter", "Flutter"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}