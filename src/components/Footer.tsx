import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0e0e0e] w-full py-12 px-8 border-t border-[#564052]/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-lg font-black text-[#ffabf3] font-headline">VELVET VAULT</span>
          <p className="text-[#dcbed4] font-body text-sm tracking-wide">© 2024 VELVET VAULT. MEMBERS ONLY.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {["Privacy Policy", "Terms of Service", "Support", "Affiliates"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-[#dcbed4] font-body text-sm tracking-wide hover:text-[#ffabf3] underline decoration-[#ff00ff] transition-opacity opacity-80 hover:opacity-100"
            >
              {item}
            </Link>
          ))}
        </div>
        <div className="flex gap-4">
          <span className="material-symbols-outlined text-[#dcbed4] cursor-pointer hover:text-[#ffabf3]">share</span>
          <span className="material-symbols-outlined text-[#dcbed4] cursor-pointer hover:text-[#ffabf3]">lock</span>
          <span className="material-symbols-outlined text-[#dcbed4] cursor-pointer hover:text-[#ffabf3]">verified_user</span>
        </div>
      </div>
    </footer>
  );
}
