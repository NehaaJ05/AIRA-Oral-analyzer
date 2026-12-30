"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCurrentWorker } from "@/lib/auth";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(getCurrentWorker() ? "/home" : "/login");
  }, [router]);

  return null;
}
