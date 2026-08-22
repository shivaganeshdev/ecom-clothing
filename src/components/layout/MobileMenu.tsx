"use client";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const links = ["Home", "Collections", "Bestsellers", "Offers"];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-dark transition-transform duration-500 ease-in-out ${
        isOpen ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <nav className="flex flex-col items-center gap-8 p-10 text-center">
        {links.map((link) => (
          <a
            key={link}
            href="#"
            onClick={onClose}
            className="mobile-nav-link text-4xl font-bold uppercase tracking-tighter text-white transition-colors hover:text-brand-orange"
          >
            {link}
          </a>
        ))}
      </nav>
    </div>
  );
}
