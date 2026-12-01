import Link from "next/link";

export default function ReturnHomeLink() {
  return (
    <div className="mt-8 sm:mt-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-white"
      >
        <span>← Return to Black Design Studio</span>
      </Link>
    </div>
  );
}
