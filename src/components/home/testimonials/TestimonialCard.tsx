"use client";

import Image from "next/image";
import { Star } from "lucide-react";

export interface TestimonialItem {
  id: string;
  company: string;
  brandType: "software" | "logoipsum" | "cloudly" | "ecoventure" | "solaria";
  rating: string;
  quote: string;
  author: string;
  location: string;
  avatar: string;
}

function BrandBadge({
  type,
  company,
}: {
  type: TestimonialItem["brandType"];
  company: string;
}) {
  switch (type) {
    case "software":
      return (
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded bg-orange-500 text-white">
            <span className="size-2 rounded-xs border-2 border-white" />
          </span>
          <span className="text-xs font-bold tracking-tight text-orange-500">
            {company}
          </span>
        </div>
      );
    case "logoipsum":
      return (
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-full bg-sky-500 text-white">
            <svg viewBox="0 0 20 20" fill="currentColor" className="size-3.5">
              <path d="M4 11c2.5-3 5-3 6.5 0s4 3 5.5 0v2c-2.5 3-5 3-6.5 0s-4-3-5.5 0v-2z" />
            </svg>
          </span>
          <span className="text-xs font-bold tracking-tight text-sky-900">
            {company}
          </span>
        </div>
      );
    case "cloudly":
      return (
        <div className="flex items-center gap-2">
          <span className="relative flex items-center">
            <span className="size-3.5 rounded-full bg-blue-600" />
            <span className="-ml-1.5 size-4 rounded-full bg-[#c0f339]" />
          </span>
          <span className="text-xs font-bold tracking-tight text-blue-600">
            {company}
          </span>
        </div>
      );
    case "ecoventure":
      return (
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-full bg-emerald-600 text-white">
            <span className="size-2 rounded-full bg-white" />
          </span>
          <span className="text-xs font-bold tracking-tight text-emerald-700">
            {company}
          </span>
        </div>
      );
    case "solaria":
      return (
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-violet-600 text-white">
            <span className="size-2 rotate-45 bg-white" />
          </span>
          <span className="text-xs font-bold tracking-tight text-violet-700">
            {company}
          </span>
        </div>
      );
  }
}

export default function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="flex w-[290px] sm:w-[325px] lg:w-[345px] shrink-0 flex-col justify-between border-r border-neutral-200/75 bg-white px-7 py-8 sm:px-8 sm:py-9 text-neutral-900">
      <div>
        {/* Top Row: Company Logo & Rating */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <BrandBadge type={item.brandType} company={item.company} />

          <div className="flex items-center gap-1 text-xs font-semibold text-neutral-900">
            <Star className="size-3.5 fill-neutral-950 text-neutral-950" />
            <span>{item.rating}</span>
          </div>
        </div>

        {/* Quote */}
        <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-700 font-normal">
          {item.quote}
        </p>
      </div>

      {/* Bottom Row: Author Info */}
      <div className="mt-8 flex items-center gap-3">
        <div className="relative size-9 sm:size-10 shrink-0 overflow-hidden rounded-full bg-neutral-100 border border-neutral-200">
          <Image
            src={item.avatar}
            alt={item.author}
            fill
            sizes="40px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h4 className="text-xs sm:text-[13px] font-bold text-neutral-950 truncate">
            {item.author}
          </h4>
          <p className="text-[11px] text-neutral-400 truncate">
            {item.location}
          </p>
        </div>
      </div>
    </article>
  );
}
