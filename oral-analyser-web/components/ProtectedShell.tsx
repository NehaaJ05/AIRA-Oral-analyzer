"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentWorker } from "@/lib/auth";
import { AshaWorker } from "@/lib/types";
import NavBar from "./NavBar";

export default function ProtectedShell({
  children,
}: {
  children: (worker: AshaWorker) => React.ReactNode;
}) {
  const router = useRouter();
  const [worker, setWorker] = useState<AshaWorker | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const current = getCurrentWorker();
    if (!current) {
      router.replace("/login");
    } else {
      setWorker(current);
    }
    setChecked(true);
  }, [router]);

  if (!checked) return null;
  if (!worker) return null;

  return (
    <>
      <NavBar />
      <main className="page">{children(worker)}</main>
    </>
  );
}
