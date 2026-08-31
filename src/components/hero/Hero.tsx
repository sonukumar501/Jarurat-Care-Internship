function Hero() {
  return (
    <section className="w-full">
      {/* Hero content */}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-16 md:flex-row">
        {/* Left: text */}
        <div className="flex-1 text-center md:text-left">
          <span className="bg-accent-soft text-accent mb-4 inline-block rounded-full px-3 py-1 text-sm font-medium">
            Community care, made steady
          </span>

          <h1 className="text-foreground mb-4 text-3xl leading-tight font-bold md:text-4xl lg:text-5xl">
            Caring for every neighbor, one honest conversation at a time.
          </h1>

          <p className="text-muted mb-8 max-w-xl text-base md:text-lg">
            Harbor Health is a nonprofit bringing free screenings, medication support, and friendly
            follow-up to families who need them most.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <button className="bg-accent text-background rounded-md px-6 py-3 font-medium transition hover:opacity-90">
              Request support
            </button>
            <button className="border-border text-foreground hover:bg-surface rounded-md border px-6 py-3 font-medium transition">
              Volunteer with us
            </button>
          </div>
        </div>

        {/* Right: image */}
        <div className="w-full flex-1">
          <img
            src="https://media.istockphoto.com/id/2245728471/photo/female-nurse-relaxing-and-breathing-fresh-air-outdoors.jpg?s=1024x1024&w=is&k=20&c=22uf5f6pkW-vWeLtJAEhSjkEwI1zLuuOkk4N0MCj7ns="
            alt="Warm reception desk of a Harbor Health community clinic in soft morning light"
            className="h-64 w-full rounded-xl object-cover shadow-sm md:h-80"
          />
        </div>
      </div>

      {/* Stats bar */}
      <div id="impact-on-life" className="">
        <div className="border-border bg-surface mx-auto grid max-w-6xl grid-cols-3 gap-4 rounded-2xl border px-6 py-8 text-center">
          <div className="border-border h-full border-r">
            <div className="text-foreground text-2xl font-bold md:text-3xl">4,200+</div>
            <div className="text-muted mt-1 text-sm">Families seen last year</div>
          </div>
          <div className="border-border h-full border-r">
            <div className="text-foreground text-2xl font-bold md:text-3xl">18</div>
            <div className="text-muted mt-1 text-sm">Neighborhood clinics</div>
          </div>
          <div>
            <div className="text-foreground text-2xl font-bold md:text-3xl">350</div>
            <div className="text-muted mt-1 text-sm">Active volunteers</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
