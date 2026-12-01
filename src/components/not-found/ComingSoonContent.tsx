import ComingSoonMessage from "@/components/not-found/ComingSoonMessage";
import CountdownTimer from "@/components/not-found/CountdownTimer";
import ReturnHomeLink from "@/components/not-found/ReturnHomeLink";
import SocialProof from "@/components/not-found/SocialProof";
import WaitlistForm from "@/components/not-found/WaitlistForm";

export default function ComingSoonContent() {
  return (
    <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
      <ComingSoonMessage />
      <CountdownTimer />
      <WaitlistForm />
      <SocialProof />
      <ReturnHomeLink />
    </div>
  );
}
