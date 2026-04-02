"use client";
import { useState } from "react";
import Link from "next/link";

const actions = ["Lick/Suck", "Kiss", "Stroke", "Massage", "Caress/Tickle", "Provider Choice"];
const bodyParts = ["Lips & Neck", "Chest & Nipples", "Crotch", "Thighs & Butt", "Back & Butt", "Receiver Choice"];

const relatedGames = [
  {
    title: "Sex Roulette Wheel",
    subtitle: "Spin to Win",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBW9HsmOekulQqGuryLr-tW2kALVHeG4HGLgOeUfKPe-1NtfOzFMG2GmK_Tz7IqRdP1FTDZYSeT63RijYMk07WvGvzd5dc2tyKQVjuEVFDBeLS8vWPDtfBT0WvXebKgc2YxTD8TpPwuG7fAIVby-wFx3cFNlpcCn7riYxAKf-KM23DIs8uWiHTvvMbUpUsVK6aYMue8-bTHKjWeNEdxpIE6A378FpUvpawoielOGmPyYGbYNova23_8nCRBlhBf8ncQ7nnvX-la1g",
  },
  {
    title: "Truth or Dare",
    subtitle: "Extreme Edition",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4s7K9GaG4sLmFGBOF3J9m4iba4RVCuXBTlOy4p0izezLyx5MDHGM3kd74fydAcCc38aixD4lNS9G_HQF5ZPVXDolje0IxDkH2vOHzdoMYvhBT22Ew6rGbMmKEPD_6SVJ8PFTglXWk5Xb6hWRhCMokk1XXhz-sbdZZS9eo5kp3F4PtuCEsl0YIiM8dGwtcasl7cXj-lmAdDvIxU2KuXguA6ESSaoGID3cjFKZ9z2xz_cP7V80-jsv5QuHeSC-PTUBu6KVE_n0rV_Y",
  },
];

export default function SexyDicePage() {
  const [currentAction, setCurrentAction] = useState("Caress / Tickle");
  const [currentBody, setCurrentBody] = useState("Thighs & Butt");
  const [isRolling, setIsRolling] = useState(false);
  const [activeAction, setActiveAction] = useState("Caress/Tickle");
  const [activeBody, setActiveBody] = useState("Thighs & Butt");

  const rollDice = () => {
    setIsRolling(true);
    let count = 0;
    const interval = setInterval(() => {
      setCurrentAction(actions[Math.floor(Math.random() * actions.length)]);
      setCurrentBody(bodyParts[Math.floor(Math.random() * bodyParts.length)]);
      count++;
      if (count >= 10) {
        clearInterval(interval);
        const finalAction = actions[Math.floor(Math.random() * actions.length)];
        const finalBody = bodyParts[Math.floor(Math.random() * bodyParts.length)];
        setCurrentAction(finalAction);
        setCurrentBody(finalBody);
        setActiveAction(finalAction);
        setActiveBody(finalBody);
        setIsRolling(false);
      }
    }, 80);
  };

  return (
    <>
      {/* Header */}
      <header className="bg-neutral-950/80 backdrop-blur-xl sticky top-0 z-50 shadow-[0_4px_30px_rgba(255,0,255,0.1)]">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-fuchsia-400 to-fuchsia-600 bg-clip-text text-transparent font-headline"
          >
            Velvet Vault
          </Link>
          <nav className="hidden md:flex items-center gap-8 font-headline tracking-tight">
            {["Games", "Live", "VIP"].map((item) => (
              <a key={item} href="#" className="text-neutral-400 hover:text-neutral-200 transition-colors duration-300">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined text-neutral-400 hover:text-fuchsia-300 transition-colors">
              notifications
            </button>
            <button className="material-symbols-outlined text-neutral-400 hover:text-fuchsia-300 transition-colors">
              account_circle
            </button>
          </div>
        </div>
        <div className="bg-gradient-to-b from-neutral-900 to-transparent h-1" />
      </header>

      <main className="min-h-screen pb-32">
        {/* Hero Dice Section */}
        <section className="relative px-6 pt-12 pb-20 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary-container/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="max-w-4xl mx-auto relative z-10 text-center">
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 text-on-surface">
              Sexy Dice
            </h1>
            <p className="font-label text-on-surface-variant tracking-[0.2em] uppercase text-xs mb-12">
              Roll for your next pleasure
            </p>

            {/* Dice Display */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-16">
              <div
                className={`group relative w-48 h-48 md:w-56 md:h-56 bg-surface-container-high rounded-[2rem] flex items-center justify-center dice-glow transition-all duration-500 hover:scale-105 border border-outline-variant/10 ${isRolling ? "animate-pulse" : ""}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50 rounded-[2rem]" />
                <div className="text-center">
                  <span className="material-symbols-outlined text-6xl text-primary mb-4">auto_awesome</span>
                  <p className="font-headline text-2xl font-bold text-on-surface">Action</p>
                </div>
              </div>
              <div
                className={`group relative w-48 h-48 md:w-56 md:h-56 bg-surface-container-high rounded-[2rem] flex items-center justify-center dice-glow transition-all duration-500 hover:scale-105 border border-outline-variant/10 ${isRolling ? "animate-pulse" : ""}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary-container/20 to-transparent opacity-50 rounded-[2rem]" />
                <div className="text-center">
                  <span className="material-symbols-outlined text-6xl text-secondary mb-4">accessibility_new</span>
                  <p className="font-headline text-2xl font-bold text-on-surface">Body Part</p>
                </div>
              </div>
            </div>

            {/* Result Area */}
            <div className="mb-16 p-8 rounded-3xl bg-surface-container-low border border-outline-variant/20 max-w-2xl mx-auto">
              <div className="flex flex-col gap-2">
                <span className="text-primary font-headline text-3xl md:text-4xl font-extrabold uppercase italic tracking-tighter">
                  {currentAction}
                </span>
                <span className="text-on-surface-variant font-body text-lg italic">on</span>
                <span className="text-secondary font-headline text-3xl md:text-4xl font-extrabold uppercase italic tracking-tighter">
                  {currentBody}
                </span>
              </div>
            </div>

            {/* Roll Button */}
            <button
              onClick={rollDice}
              disabled={isRolling}
              className="px-12 py-5 bg-gradient-to-r from-primary to-primary-container rounded-xl text-on-primary font-headline font-extrabold text-xl tracking-tight shadow-[0_0_40px_rgba(255,0,255,0.3)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isRolling ? "Rolling..." : "Roll the Dice"}
            </button>
          </div>
        </section>

        {/* Secondary Controls */}
        <section className="px-6 mb-20">
          <div className="max-w-screen-xl mx-auto flex justify-center gap-4">
            {[
              { icon: "timer", label: "Set Timer" },
              { icon: "bookmark", label: "Bookmark" },
              { icon: "upload", label: "Import" },
            ].map((btn) => (
              <button
                key={btn.label}
                className="flex items-center gap-3 px-6 py-4 bg-surface-container-high rounded-xl text-on-surface-variant hover:text-on-surface transition-all border border-outline-variant/10"
              >
                <span className="material-symbols-outlined">{btn.icon}</span>
                <span className="font-label font-bold uppercase text-[10px] tracking-widest">{btn.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Dice Outcomes Grid */}
        <section className="px-6 mb-24">
          <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Actions Column */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-grow bg-gradient-to-r from-transparent to-primary/30" />
                <h3 className="font-headline font-bold text-2xl text-primary tracking-tight">Possible Actions</h3>
                <div className="h-px flex-grow bg-gradient-to-l from-transparent to-primary/30" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {actions.map((action) => (
                  <div
                    key={action}
                    onClick={() => setActiveAction(action)}
                    className={`p-6 rounded-2xl cursor-pointer transition-colors group ${
                      activeAction === action
                        ? "bg-primary/10 border border-primary/20"
                        : "bg-surface-container-low hover:bg-surface-container"
                    }`}
                  >
                    <span
                      className={`font-headline font-bold transition-colors ${
                        activeAction === action ? "text-primary" : "text-on-surface-variant group-hover:text-primary"
                      }`}
                    >
                      {action}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Body Parts Column */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-grow bg-gradient-to-r from-transparent to-secondary-container/30" />
                <h3 className="font-headline font-bold text-2xl text-secondary tracking-tight">Body Targets</h3>
                <div className="h-px flex-grow bg-gradient-to-l from-transparent to-secondary-container/30" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {bodyParts.map((part) => (
                  <div
                    key={part}
                    onClick={() => setActiveBody(part)}
                    className={`p-6 rounded-2xl cursor-pointer transition-colors group ${
                      activeBody === part
                        ? "bg-secondary-container/10 border border-secondary-container/20"
                        : "bg-surface-container-low hover:bg-surface-container"
                    }`}
                  >
                    <span
                      className={`font-headline font-bold transition-colors ${
                        activeBody === part ? "text-secondary" : "text-on-surface-variant group-hover:text-secondary"
                      }`}
                    >
                      {part}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Game Details & Related Games */}
        <section className="px-6">
          <div className="max-w-screen-xl mx-auto py-16 border-t border-outline-variant/10">
            <div className="flex flex-col md:flex-row justify-between items-start gap-12">
              <div className="max-w-sm">
                <h4 className="font-headline font-extrabold text-xl mb-4 text-on-surface">Game Details</h4>
                <p className="text-on-surface-variant mb-6 text-sm leading-relaxed">
                  Crafted by Velvet Vault Studios for couples seeking intimate exploration. This digital dice set ensures
                  every session is unpredictable and exciting.
                </p>
                <div className="flex gap-4">
                  {["18+ Only", "Couples"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-surface-container-highest rounded text-[10px] font-bold text-on-surface-variant uppercase tracking-widest"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex-grow w-full md:w-auto">
                <h4 className="font-headline font-extrabold text-xl mb-8 text-on-surface">More From The Vault</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedGames.map((game) => (
                    <div
                      key={game.title}
                      className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
                    >
                      <img
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        src={game.img}
                        alt={game.title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <p className="font-headline font-bold text-lg">{game.title}</p>
                        <p className="text-[10px] font-label font-bold uppercase tracking-widest text-primary">
                          {game.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Nav */}
      <footer className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-neutral-950/90 backdrop-blur-2xl border-t border-fuchsia-500/10 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] rounded-t-2xl">
        {[
          { icon: "home", label: "Home", active: false, href: "/" },
          { icon: "nightlife", label: "Lounge", active: false, href: "#" },
          { icon: "casino", label: "Sexy Dice", active: true, href: "/sexy-dice" },
          { icon: "favorite", label: "Couples", active: false, href: "#" },
          { icon: "lock", label: "Vault", active: false, href: "#" },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center justify-center px-4 py-2 active:scale-95 transition-all ${
              item.active ? "text-fuchsia-400 bg-fuchsia-500/10 rounded-xl" : "text-neutral-500 hover:bg-neutral-800/50"
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-body text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
          </Link>
        ))}
      </footer>

      {/* Desktop Footer */}
      <div className="hidden md:flex flex-col md:flex-row justify-between items-center px-8 gap-6 py-12 border-t border-neutral-900 bg-neutral-950">
        <span className="text-neutral-400 font-bold font-body text-[10px] tracking-[0.2em]">VELVET VAULT</span>
        <div className="flex gap-8">
          {["Privacy", "Terms", "Safety", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-neutral-600 hover:text-neutral-300 transition-colors font-body text-[10px] tracking-[0.2em] opacity-80 hover:opacity-100"
            >
              {item}
            </a>
          ))}
        </div>
        <span className="text-neutral-600 font-body text-[10px] tracking-[0.2em]">
          © 2024 VELVET VAULT • ELEGANCE IN DISCRETION
        </span>
      </div>
    </>
  );
}
