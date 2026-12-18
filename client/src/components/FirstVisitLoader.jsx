"use client";

import { useEffect, useState } from "react";
import AtribsLoader from "@/components/AtribsLoader";

export default function FirstVisitLoader() {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("atribs_visited");

    if (!hasVisited) {
      sessionStorage.setItem("atribs_visited", "true");
      setShowLoader(true);
    }
  }, []);

  if (!showLoader) return null;

  return <AtribsLoader />;
}
