import ComingSoonContent from "@/components/not-found/ComingSoonContent";
import HangingLamp from "@/components/not-found/HangingLamp";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-[calc(100vh-80px)] w-full flex-col items-center justify-center overflow-hidden bg-[#111113] px-4 pt-12 pb-16 text-white selection:bg-neutral-800 selection:text-white">
      <HangingLamp />
      <ComingSoonContent />
    </main>
  );
}
