"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RedirectToHome() {
  const router = useRouter();

  useEffect(() => {
    if (router && typeof window !== "undefined") {
      // Initial redirect if not on /home
      if (window.location.pathname !== "/home") {
        router.replace("/home");
      }
    }
  }, [router]);

  return null;
}
