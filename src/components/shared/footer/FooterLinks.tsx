import Link from "next/link";

interface LinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

const linkGroups: LinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#hero" },
      { label: "About Us", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Solar Systems", href: "#services" },
      { label: "Wind Energy", href: "#services" },
      { label: "Energy Storage", href: "#services" },
      { label: "Consulting", href: "#services" },
      { label: "Maintenance", href: "#services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Case Studies", href: "#projects" },
      { label: "FAQs", href: "#" },
      { label: "Blog", href: "#blog" },
      { label: "Help Center", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Careers", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Press", href: "#" },
      { label: "Sustainability", href: "#" },
    ],
  },
];

export default function FooterLinks() {
  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-3">
      {linkGroups.map((group) => (
        <div key={group.title} className="flex flex-col gap-3.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
            {group.title}
          </h4>
          <ul className="flex flex-col gap-2.5">
            {group.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-xs text-neutral-500 transition-colors duration-150 hover:text-neutral-950"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
