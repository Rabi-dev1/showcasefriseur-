import Image from "next/image";
import Link from "next/link";
import { team } from "@/lib/team";
import { CalendarIcon } from "./icons";

export default function TeamGrid({ withBio = false }: { withBio?: boolean }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {team.map((member) => (
        <li key={member.id} className="flex flex-col overflow-hidden rounded-3xl bg-white/60">
          <div className="relative aspect-[6/7]">
            <Image
              src={member.image}
              alt={`${member.name} – ${member.role} bei HAARWERK Bielefeld (Beispielbild)`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-xl font-semibold text-olive-900">
              {member.name}
            </h3>
            <p className="text-sm font-medium text-terra-600">{member.role}</p>
            <p className="mt-1 text-sm text-warmgray-700">{member.speciality}</p>
            {withBio && (
              <p className="mt-3 text-sm leading-relaxed text-warmgray-700">
                {member.bio}
              </p>
            )}
            <Link
              href="/#termin"
              className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-olive-700/25 px-5 text-sm font-medium text-olive-900 transition-colors hover:bg-sage-100"
            >
              <CalendarIcon className="h-4 w-4" />
              Bei {member.name.split(" ")[0]} buchen
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
