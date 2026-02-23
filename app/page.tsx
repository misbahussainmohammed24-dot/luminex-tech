"use client";

import { useState } from "react";
import Intro from "./components/Intro";
import Hero from "./components/Hero";

export default function Page() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && <Intro onFinish={() => setShowIntro(false)} />}
      {!showIntro && <Hero />}
    </>
  );
}
