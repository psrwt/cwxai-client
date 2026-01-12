"use client";

import React from "react";
import Link from "next/link";

const VentureNav = ({ ventureSlug }) => {
  return (
    <nav className="mb-4 overflow-x-auto">
      <Link href={`/ideas/${ventureSlug}/Executive-Overview`} className="mr-4">
        Executive Overview
      </Link>
      <Link href={`/ideas/${ventureSlug}/Strategic-Insights`} className="mr-4">
        Strategic Insights
      </Link>
      <Link href={`/ideas/${ventureSlug}/Competitive-Landscape`} className="mr-4">
        Competitive Landscape
      </Link>
      <Link href={`/ideas/${ventureSlug}/Strategy-and-Planning`} className="mr-4">
        Strategy &amp; Planning
      </Link>
      <Link href={`/ideas/${ventureSlug}/Product-Development`} className="mr-4">
        Product Development
      </Link>
      <Link href={`/ideas/${ventureSlug}/Financials`} className="mr-4">
        Financials
      </Link>
      <Link href={`/ideas/${ventureSlug}/Marketing-and-Customer-Acquisition`} className="mr-4">
        Marketing &amp; Customer Acquisition
      </Link>
      <Link href={`/ideas/${ventureSlug}/chat`} className="mr-4">
        Assistant
      </Link>
    </nav>

  );
};

const VentureLayout = ({ ventureSlug, children }) => {
  return (
    <div>
      <VentureNav ventureSlug={ventureSlug} />
      {children}
    </div>
  );
};

export default VentureLayout;
