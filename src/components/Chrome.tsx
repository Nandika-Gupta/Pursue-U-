"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Chrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const bare = path === "/login" || path === "/signup";
  if (bare) return <>{children}</>;
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
