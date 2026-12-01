const avatars = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80",
];

export default function SocialProof() {
  return (
    <div className="mt-6 flex items-center justify-center gap-2.5 text-xs text-neutral-400">
      <div className="flex -space-x-2">
        {avatars.map((avatar) => (
          <div
            className="size-5 rounded-full border border-neutral-900 bg-cover bg-center"
            key={avatar}
            style={{ backgroundImage: `url(${avatar})` }}
          />
        ))}
      </div>
      <span className="text-[11px] font-normal text-neutral-400 sm:text-xs">
        Join 10,000+ already onboard
      </span>
    </div>
  );
}
