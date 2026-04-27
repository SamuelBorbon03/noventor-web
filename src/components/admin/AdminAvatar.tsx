import { cn } from "@/lib/cn";
import type { AdminProfile } from "@/lib/admin-auth";

interface AdminAvatarProps {
  profile: Pick<AdminProfile, "initials" | "avatarGradient">;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = {
  sm: "w-8 h-8 text-[11px]",
  md: "w-10 h-10 text-small",
  lg: "w-14 h-14 text-body",
  xl: "w-20 h-20 text-h3",
} as const;

const gradients = {
  "gold-warm": "bg-[linear-gradient(135deg,#E5CE9F_0%,#B89D70_55%,#8A7456_100%)]",
  "gold-cool": "bg-[linear-gradient(135deg,#F2DAA6_0%,#D8C29C_45%,#9E8763_100%)]",
} as const;

/**
 * AdminAvatar — círculo con iniciales en gradiente dorado premium.
 * Usa un "inner ring" tipo bisel para dar profundidad sutil.
 */
export function AdminAvatar({ profile, size = "md", className }: AdminAvatarProps) {
  return (
    <div
      className={cn(
        "relative rounded-full flex items-center justify-center font-bold tracking-wide select-none shadow-[0_4px_16px_rgba(216,194,156,0.22)]",
        "text-obsidian",
        sizes[size],
        gradients[profile.avatarGradient],
        className
      )}
      aria-hidden
    >
      {/* highlight diagonal sutil */}
      <span
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: "linear-gradient(135deg,rgba(255,255,255,0.35) 0%,rgba(255,255,255,0) 55%)",
        }}
      />
      {/* borde interior para darle bisel */}
      <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-obsidian/20 pointer-events-none" />
      <span className="relative z-10">{profile.initials}</span>
    </div>
  );
}
