import { Navbar } from "@/components/shared/navbar";
import ComingSoonContent from "@/components/not-found/ComingSoonContent";
import HangingLamp from "@/components/not-found/HangingLamp";

export default function NotFoundPage() {
  return (
    <div className="min-h-dvh w-full bg-[#111113]">
      <Navbar />
      <main className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#111113] px-4 pt-24 pb-16 text-white selection:bg-neutral-800 selection:text-white">
        <HangingLamp />
        <ComingSoonContent />
      </main>
    </div>
  );
}
