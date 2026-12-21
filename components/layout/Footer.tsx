import Link from "next/link";
import Logo from "@/components/ui/Logo";

const FOOTER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Story", href: "/story" },
  { label: "Team", href: "/team" },
  { label: "Join Smida", href: "/careers" },
];

export default function Footer() {
  return (
    <footer className="bg-smida-blue border-t border-white/8">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8">
            <Link href="/" aria-label="Smida home">
              <Logo variant="light" />
            </Link>

            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[14px] text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pt-8 border-t border-white/8">
            <div className="text-[13px] text-white/35 leading-relaxed">
              <p>Smida Oy &middot; Y-tunnus: 3620206-9</p>
              <p className="mt-2">Albertinkatu 44</p>
              <p>00180 Helsinki</p>
              <p>Finland</p>
              <p className="mt-2">contact@smida.co</p>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-3 text-[13px]">
              <Link
                href="/privacypolicy"
                className="text-white/35 hover:text-white/60 transition-colors"
              >
                Privacy Policy
              </Link>
              <p className="text-white/20">&copy; 2026 Smida Oy</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
