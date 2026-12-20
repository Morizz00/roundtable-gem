"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Universe = dynamic(() => import("./Universe"), { ssr: false });

export default function UniverseLoader() {
  const [off, setOff] = useState(false);
  useEffect(() => {
    setOff(new URLSearchParams(location.search).get("scene") === "off");
  }, []);
  if (off) return null;
  return <Universe />;
}
