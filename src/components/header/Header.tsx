export function Header() {
  const navigation = [
    {
      name: "Support",
      link: "#support",
    },
    {
      name: "Volunteer",
      link: "#support",
    },
    {
      name: "Impact",
      link: "#impact-on-life",
    },
    {
      name: "FAQ",
      link: "#faq",
    },
  ];
  return (
    <header className="border-border flex h-18 w-full items-center justify-around border-b">
      <section className="flex h-full w-62 items-center justify-center gap-2 font-serif">
        <div className="text-md bg-primary text-background flex h-8 w-8 items-center justify-center rounded-md font-bold">
          J
        </div>
        <h3 className="text-md font-semibold text-nowrap">Jarurat Care</h3>
      </section>
      <section className="flex h-full w-62 items-center justify-center">
        <nav className="gap flex list-none gap-4">
          {navigation.map((list, index) => (
            <li key={index}>
              <a className="text-accent hover:text-foreground" href={list.link}>
                {list.name}
              </a>
            </li>
          ))}
        </nav>
      </section>
      <section className="flex h-full w-62 items-center justify-center">
        <button className="text-md bg-accent text-background h-8 rounded-md px-4 font-semibold transition hover:opacity-90">
          Get help
        </button>
      </section>
    </header>
  );
}
