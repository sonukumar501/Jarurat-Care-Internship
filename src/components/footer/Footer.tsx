const navigation = [
  { label: "Support", href: "#support" },
  { label: "Volunteer", href: "#volunteer" },
  { label: "Our impact", href: "#impact-on-life" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="border-border bg-surface border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 font-serif">
            <span className="bg-primary text-background flex h-8 w-8 items-center justify-center rounded-md text-sm font-bold">
              J
            </span>
            <span className="font-semibold">Jarurat Care</span>
          </div>
          <p className="text-muted mt-2 text-sm">Care and connection for every neighbor.</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <a className="text-accent hover:text-foreground transition" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-border text-muted border-t px-6 py-4 text-center text-xs">
        © {new Date().getFullYear()} Jarurat Care. Made with care for our community.
      </div>
    </footer>
  );
}
