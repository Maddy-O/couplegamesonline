import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const categories = [
  { icon: "favorite", title: "Vanilla", desc: "Soft, romantic, and playful connections." },
  { icon: "auto_awesome", title: "PG", desc: "Light teasing and fun challenges." },
  { icon: "local_fire_department", title: "XXX", desc: "Intense, explicit, and adventurous." },
  { icon: "token", title: "Kinky Levels", desc: "For those who want to push boundaries." },
];

const secondaryGames = [
  { icon: "casino", title: "SUPER SEX DICE", desc: "Customizable actions and locations for the ultimate random thrill." },
  { icon: "timer", title: "SEXY TIMER", desc: "Race against time to complete daring tasks before the bell rings." },
  { icon: "liquor", title: "SPIN THE BOTTLE", desc: "The classic game reimagined for a new era of digital intimacy." },
];

const highlights = [
  { icon: "security", title: "Zero-Log Privacy", desc: "Your play history is yours alone. We never store session data." },
  { icon: "devices", title: "Multi-Device Sync", desc: "Start on your phone, finish on your smart TV. Seamless play." },
  { icon: "stars", title: "VIP Exclusive Content", desc: "Unlock premium card decks and elite game modes every week." },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex flex-col items-center justify-center text-center px-4 hero-gradient overflow-hidden">
          <div
            className="absolute inset-0 z-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBGzPzzzzShkDUuIYTuWtRBaIRtrdezoLfEETeMXUvNj3dedm9P9ImlGVPSNn4fPB705cqs5SgVsnzk10CB0ehSOaCN-H3vKx2qTJpOMDMR8A3jnXukZe_CGSMrOf3RDKmfziw8wZ8scqisVbigURqKs2QASBGk4ffDCFey13exYIr1-bEDEqaWhLEswciER1mYt0oXn0JZb0UU1L6g_4LQppzEpNwzJ2sJ7B_bO0j2auxNyiTT-e9XXdoXWqWmgRbkwudaz9Xwano')",
            }}
          />
          <div className="relative z-10 max-w-5xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tighter text-on-surface leading-[0.95]">
              ONLINE SEX GAMES <br />
              <span className="bg-gradient-to-r from-primary via-primary-container to-secondary text-transparent bg-clip-text">
                FOR NAUGHTY COUPLES
              </span>
            </h1>
            <p className="text-on-surface-variant text-xl md:text-2xl max-w-2xl mx-auto font-medium">
              Break the routine and explore your wildest fantasies in the most exclusive adult digital playground.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link
                href="/sexy-dice"
                className="px-10 py-5 rounded-xl text-lg font-bold bg-gradient-to-r from-primary to-primary-container text-on-primary shadow-[0_0_40px_rgba(255,0,255,0.3)] hover:shadow-[0_0_60px_rgba(255,0,255,0.5)] transition-all"
              >
                START PLAYING NOW
              </Link>
              <button className="px-10 py-5 rounded-xl text-lg font-bold border border-primary/30 bg-surface-variant/20 backdrop-blur-md text-primary hover:bg-surface-variant/40 transition-all">
                EXPLORE GAMES
              </button>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <span className="material-symbols-outlined text-primary text-4xl">keyboard_double_arrow_down</span>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-24 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-sm font-black tracking-[0.3em] text-primary uppercase mb-12 text-center">
              CHOOSE YOUR INTENSITY
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.title}
                  className="glass-card p-8 rounded-xl flex flex-col items-center text-center gap-4 border border-outline-variant/10 hover:border-primary/40 transition-all cursor-pointer group"
                >
                  <span className="material-symbols-outlined text-5xl text-on-surface-variant group-hover:text-primary transition-colors">
                    {cat.icon}
                  </span>
                  <h3 className="font-headline font-bold text-xl">{cat.title}</h3>
                  <p className="text-on-surface-variant text-sm">{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Games Grid */}
        <section className="py-32 px-8 bg-surface">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-16">
              <div>
                <h2 className="text-5xl font-black font-headline tracking-tighter">
                  FEATURED <span className="text-primary-container">GAMES</span>
                </h2>
                <p className="text-on-surface-variant mt-4 text-lg">
                  Dive into our curated selection of provocative experiences.
                </p>
              </div>
              <a className="text-primary font-bold hover:underline hidden md:block" href="#">
                VIEW ALL GAMES
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Sexy Dice - large */}
              <Link
                href="/sexy-dice"
                className="md:col-span-8 group relative overflow-hidden rounded-2xl aspect-[16/9] md:aspect-auto md:h-[500px] bg-surface-container-high border border-outline-variant/20 block"
              >
                <img
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRTjr5qikYrrCqI7bVhaWpLB_OxhmG4wO3cCY0UXISSkJooJe9pr_TEAAFVq3o95tH3qZ6GvvdgyI0g1yy-nJkcl6kAzDs86FhmXRHrviNSegBgNfOw6oQDjHgBvYpc1aZmSMEwQpwKcu8uaTYZQc_wkeR-BST_XK-ydeY1lbs9xO_nNxA2i8yceMRo1dS9N-8hypefOs1AWh-o2nRDlI4GYfTTRELKfRbUTNtJJrVOZxmizmG638PF6qqJK7GD_1HsEKxW90uKHQ"
                  alt="Sexy Dice"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-0 p-10 space-y-4">
                  <span className="bg-primary-container text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest text-on-primary">
                    Most Played
                  </span>
                  <h3 className="text-4xl font-headline font-black uppercase">SEXY DICE</h3>
                  <button className="bg-primary text-on-primary px-8 py-3 rounded-lg font-bold active:scale-95 transition-all">
                    ROLL NOW
                  </button>
                </div>
              </Link>

              {/* Sex Roulette */}
              <div className="md:col-span-4 group relative overflow-hidden rounded-2xl h-[500px] bg-surface-container-high border border-outline-variant/20">
                <img
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZLFZJ_8J8RuBmpGxKPDws6hwSH81CojwrF9qAuXp6LHMleL3oQoFfgyOcDQUi2jDeBd3brCgaBFCRlqMEGEbqu0wWUS863Jbux1zM7mib7Rdnw8hEWBNl3TRtSWOKdJfijCOjOe1mAym_wd_XnjW_d_A8D1dUDLIlijgUhrLoZnJAp4oedglzyHavcvi1E0YhNqV2HQ35UpWGAwPEJ-8s0Y1PTkyWWV2dnJ0uzm1cCdXPIQh-le--5zLEdF557FfGPZgBhr-8P6Y"
                  alt="Sex Roulette"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-0 p-8 space-y-4">
                  <h3 className="text-3xl font-headline font-black uppercase leading-tight">SEX ROULETTE WHEEL</h3>
                  <button className="border border-primary text-primary px-6 py-2 rounded-lg font-bold hover:bg-primary hover:text-on-primary transition-all">
                    SPIN TO WIN
                  </button>
                </div>
              </div>

              {/* Truth or Dare */}
              <div className="md:col-span-3 group relative overflow-hidden rounded-2xl h-[400px] bg-surface-container-high border border-outline-variant/20">
                <img
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYX14OnA3en3I2rGN_5m1-bm2tKQjy0x0RuFO2ll8sp05TRG3_WDSr2v6-_sHUyqA3wcADlndq19HGmYpr2cRZQNoJJhNm0PaEYw-gdsCpt0RxgHJlpmyt8rF5Rh0MBtPW9tHUKTf1BAiV8wUQzXE_8Z28BIkTEA7sc_zD0wHZ0YHU86B-vzPHO_CaOaqjhfofRjyItW2QNEtI6eOpDTUgr6oyrcemHg3NgM4ne0DDMcB38VTpfT71FRf9q4euR3HWscoJhxnLL4M"
                  alt="Truth or Dare"
                />
                <div className="absolute bottom-0 p-6">
                  <h3 className="text-xl font-headline font-bold uppercase mb-4">TRUTH OR DARE</h3>
                  <button className="w-full py-3 bg-surface-bright/50 backdrop-blur-md rounded-lg font-bold text-sm">
                    PLAY GAME
                  </button>
                </div>
              </div>

              {/* Kama Sutra */}
              <div className="md:col-span-3 group relative overflow-hidden rounded-2xl h-[400px] bg-surface-container-high border border-outline-variant/20">
                <img
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5V8KlXHpBcR9U__5t2B-5ZZ3VSo-btfN3izBw_t6A8mlgJQWd5er08hG_n8vr_0Bo-PP3W-GiXM0e5y7vXwRp1vUCAQJtv1iVKbqtw57e1HK_Rmqnelo2_Ll1Fn_QKO6Ku2ktNJzjoae-VK1LYBuA1oe_yxuPD9d8mevT4jq66rairIh92vj1XPvsY0TwO7C7WDEARRuuIMXH6J74-cixo7Vg78A4NrBW1h5e6iMPWo7HP7qOeTRQ3_fP7XqpL5NVN9G4jF_-3sQ"
                  alt="Kama Sutra Cards"
                />
                <div className="absolute bottom-0 p-6">
                  <h3 className="text-xl font-headline font-bold uppercase mb-4">KAMA SUTRA CARDS</h3>
                  <button className="w-full py-3 bg-surface-bright/50 backdrop-blur-md rounded-lg font-bold text-sm">
                    DRAW A CARD
                  </button>
                </div>
              </div>

              {/* Party Games */}
              <div className="md:col-span-6 group relative overflow-hidden rounded-2xl h-[400px] bg-surface-container-high border border-outline-variant/20">
                <img
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl1Vq1MsYljDgTzukJFJee2xb3ARdViRwqbA8QhBKUbEqxdqeG9sOOm2NElP1KIcQVEci068OicKevTJ35Li4pTMutPM-fFkkFi1ctQ8VkWvPEZZfkr4x4Jm4VlzaW6hTH5UgXPTEYf_xKOwZjN5Ds4cM8IgRRE3jaVCFhOncnCvA4352y3P_-QyWFzpKBgjb4NkruYcyOIclO5dyOyGT7RIL4rRKaBU5wkpYP6qsr7JUAVlC9B-h27eK7GErNtcMODYfH7IbRCVM"
                  alt="Party Games"
                />
                <div className="absolute bottom-0 p-10">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-0.5 rounded">
                      TV-14
                    </span>
                    <h3 className="text-2xl font-headline font-bold uppercase">PARTY GAMES</h3>
                  </div>
                  <p className="text-on-surface-variant mb-4 max-w-sm">
                    Bring the heat to your social gatherings with moderated fun.
                  </p>
                  <button className="px-8 py-3 bg-secondary text-on-secondary rounded-lg font-bold">
                    START PARTY
                  </button>
                </div>
              </div>
            </div>

            {/* Secondary Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              {secondaryGames.map((game) => (
                <div
                  key={game.title}
                  className="glass-card p-1 relative overflow-hidden rounded-2xl group border border-outline-variant/10"
                >
                  <div className="p-8 space-y-4">
                    <span className="material-symbols-outlined text-primary text-4xl">{game.icon}</span>
                    <h3 className="text-2xl font-headline font-extrabold uppercase">{game.title}</h3>
                    <p className="text-on-surface-variant text-sm">{game.desc}</p>
                    <button className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                      PLAY NOW{" "}
                      <span className="material-symbols-outlined">arrow_right_alt</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Descriptive Sections */}
        <section className="py-32 px-8 bg-surface-container-low overflow-hidden">
          <div className="max-w-7xl mx-auto space-y-32">
            {/* Spice it Up */}
            <div className="flex flex-col md:flex-row items-center gap-20">
              <div className="flex-1 space-y-6">
                <h2 className="text-6xl font-black font-headline tracking-tighter leading-none">
                  SPICE <br /> IT UP
                </h2>
                <div className="w-20 h-2 bg-primary" />
                <p className="text-xl text-on-surface-variant leading-relaxed">
                  Our games aren&apos;t just about winning; they&apos;re about exploring. Designed by intimacy experts,
                  we provide the spark that helps couples rediscover each other in exciting new ways.
                </p>
                <ul className="space-y-4 font-bold text-on-surface">
                  {["Customizable intimacy levels", "Expert-curated challenges", "Secure & Private platform"].map(
                    (item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">check_circle</span> {item}
                      </li>
                    )
                  )}
                </ul>
              </div>
              <div className="flex-1 relative">
                <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full" />
                <img
                  className="relative z-10 rounded-3xl grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9bvR1KYN_aX0g0ZA2Vrn52GENnM688HUpc9N7_EvQFQu_FtJRGeyQI9_uTtM7fKcOmVNj3qcwdOAxx4mGZMx4evqjK8R4rGw23fCTI-w7xGdlXwMKurd7gaksIqSIIB4NoMqbZF4_uF2lsFnf5KjlMoLCcWsBR_040kn8gfC-V7Mrn8Fsdb8KASqORXuUhvaFKQflBFyExxiob0h2NFy6AGEQJCxhZudfkCJQ94MKmGUrnpbcpKInEZBREdTbpsKRbZQbHjsmw-A"
                  alt="Spice it up"
                />
              </div>
            </div>

            {/* Pavlovian */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-20">
              <div className="flex-1 space-y-6 text-right">
                <h2 className="text-6xl font-black font-headline tracking-tighter leading-none">
                  PAVLOVIAN <br /> CONDITIONING
                </h2>
                <div className="w-20 h-2 bg-secondary ml-auto" />
                <p className="text-xl text-on-surface-variant leading-relaxed">
                  Experience the psychology of pleasure. Our reward-based mechanics create lasting memories and deep
                  connections through positive reinforcement and playful anticipation.
                </p>
                <div className="flex justify-end gap-4 pt-4">
                  <div className="bg-surface-container-high px-6 py-4 rounded-xl border border-secondary/20">
                    <span className="block text-3xl font-black text-secondary">98%</span>
                    <span className="text-xs uppercase tracking-widest">Success Rate</span>
                  </div>
                  <div className="bg-surface-container-high px-6 py-4 rounded-xl border border-secondary/20">
                    <span className="block text-3xl font-black text-secondary">10k+</span>
                    <span className="text-xs uppercase tracking-widest">Active Users</span>
                  </div>
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="absolute -inset-4 bg-secondary/20 blur-3xl rounded-full" />
                <img
                  className="relative z-10 rounded-3xl shadow-2xl border border-secondary/10"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3j-xSY2D8ZdO9HbIO0C44lTIBcY1Fkjk-qL9l0q3WU5XRMEhjvn_uuJcsrUsrTnyG3Wm7PTIMuDB1VV7K4W1GNQm-X3RrALDo39-hzUzAE53j6w8YkN6PgnTsaIvNBa_vxlmZYxXCAGqKs_oOFZ6gAKj0O0wk-9AFkGq_uw1uVNqvc1zlmP6AK8IS_hiNhDzcyTdlLh7Xb7WRT69coEHJBnsQujirGhyqoTMnuzPbn6L9xQem8EqEYLUK2Ifb-sAlVp79Wgl62Vg"
                  alt="Pavlovian conditioning"
                />
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-16">
              <h2 className="text-center text-4xl font-headline font-black uppercase">PLATFORM HIGHLIGHTS</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {highlights.map((h) => (
                  <div key={h.title} className="text-center space-y-4">
                    <div className="w-20 h-20 bg-surface-bright rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="material-symbols-outlined text-primary text-4xl">{h.icon}</span>
                    </div>
                    <h3 className="text-2xl font-bold font-headline">{h.title}</h3>
                    <p className="text-on-surface-variant">{h.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-8 bg-surface">
          <div className="max-w-4xl mx-auto glass-card rounded-[2rem] p-16 text-center space-y-8 border border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-9xl text-primary">favorite</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tight">READY TO PLAY?</h2>
            <p className="text-xl text-on-surface-variant">
              Join thousands of couples enhancing their relationships tonight.
            </p>
            <div className="pt-4">
              <Link
                href="/sexy-dice"
                className="inline-block px-12 py-5 rounded-xl text-xl font-bold bg-gradient-to-r from-primary to-primary-container text-on-primary shadow-[0_0_30px_rgba(255,0,255,0.4)]"
              >
                JOIN THE VAULT NOW
              </Link>
            </div>
            <p className="text-sm text-on-surface-variant opacity-60">No credit card required to explore the lobby.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
