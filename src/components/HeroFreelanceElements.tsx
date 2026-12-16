'use client';

import { appSettings } from '../config/appSettings';

// Hero copy is full-time only. Freelance is on hold.

export function HeroAvailabilityBadge() {
  return (
    <div className="mb-6 inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200 backdrop-blur">
      Available for full-time mid-level roles
    </div>
  );
}

export function HeroHireButton() {
  return (
    <a
      href={`mailto:${appSettings.contact.email}`}
      className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
    >
      Contact Me
    </a>
  );
}

export function HeroOpenTo() {
  return (
    <p className="mt-1 font-medium text-white">
      Full-time mid-level full stack roles on enterprise and product teams
    </p>
  );
}
