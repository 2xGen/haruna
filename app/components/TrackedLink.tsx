"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackHarunaEvent, type TrackData } from "@/app/lib/track-event";

type Props = {
  href: string;
  event: string;
  eventData?: TrackData;
  className?: string;
  children: ReactNode;
};

export default function TrackedLink({ href, event, eventData, className, children }: Props) {
  const onClick = () => trackHarunaEvent(event, eventData);
  if (href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
