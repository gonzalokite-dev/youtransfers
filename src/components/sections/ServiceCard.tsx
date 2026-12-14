import Link from "next/link";
import { ArrowRight, Bike, Briefcase, Bus, Car, Flag, Heart, Hotel, Plane, Users } from "lucide-react";

const icons = { plane: Plane, car: Car, bus: Bus, users: Users, heart: Heart, hotel: Hotel, briefcase: Briefcase, flag: Flag, bike: Bike };

export function ServiceCard({ href, title, text, icon }: { href: string; title: string; text: string; icon: keyof typeof icons }) {
  const Icon = icons[icon];
  return (
    <li className="card relative flex flex-col p-5 transition-shadow hover:shadow-[var(--shadow-float)]">
      <Icon aria-hidden="true" size={26} strokeWidth={1.75} className="text-cobalt" />
      <h3 className="mt-3 font-display text-lg font-semibold">
        <Link href={href} className="after:absolute after:inset-0">{title}</Link>
      </h3>
      <p className="mt-1 flex-1 text-sm text-ink-soft">{text}</p>
      <ArrowRight aria-hidden="true" size={18} className="mt-3 text-cobalt" />
    </li>
  );
}
