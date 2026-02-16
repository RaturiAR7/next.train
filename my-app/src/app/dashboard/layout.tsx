import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "This is the dashboard of the application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header className="bg-yellow-300 w-full h-10">
        <h3>This is the dashboard layout</h3>
      </header>
      {children}
    </>
  );
}
