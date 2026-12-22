const sections = [
  {
    name: "Gallery",
    description: "Browse every avatar part, by category.",
  },
  {
    name: "Builder",
    description: "Pick parts layer by layer and export a PNG.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-4 py-16 sm:px-8 sm:py-24">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Avatar Studio
        </h1>
        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Build a layered avatar from CC0 parts and download it as a PNG.
        </p>
      </header>

      {/* Plain cards, not links: /gallery and /builder would 404 until Phase 2. */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sections.map((section) => (
          <li
            key={section.name}
            className="flex flex-col gap-2 rounded-2xl border border-black/10 p-6 dark:border-white/15"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-semibold">{section.name}</h2>
              <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                Coming soon
              </span>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400">
              {section.description}
            </p>
          </li>
        ))}
      </ul>

      <a
        href="https://github.com/HernaniPereira/avatar-studio"
        className="self-start rounded-md font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500"
      >
        View source on GitHub
      </a>
    </main>
  );
}
