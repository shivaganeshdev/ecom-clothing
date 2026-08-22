"use client";

import { useState } from "react";
import { footerSections, paymentMethods } from "@/data/products";

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-brand-dark py-24 px-6 text-brand-beige md:px-10">
      <div className="mx-auto max-w-[1560px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-3xl font-bold uppercase tracking-tighter md:text-5xl">
              Join the <span className="text-brand-orange">Circle.</span>
            </h2>
            <p className="mb-8 max-w-md opacity-70">
              Get the latest on collections, flash sales, and exclusive member
              discounts delivered straight to your inbox.
            </p>
            <form
              className="flex flex-col gap-4 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <input
                type="email"
                placeholder="YOUR@EMAIL.COM"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow rounded-card border border-brand-beige/30 bg-transparent px-4 py-4 text-sm font-bold uppercase tracking-widest text-white outline-none transition-colors focus:border-brand-orange"
              />
              <button
                type="submit"
                className="rounded-card bg-brand-orange px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-brand-dark"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-2">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
                {section.title}
              </p>
              {section.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors hover:text-brand-orange"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Payment & Social */}
        <div className="mt-20 grid grid-cols-1 items-center gap-8 border-t border-brand-beige/10 pt-8 md:grid-cols-2">
          <div className="flex flex-wrap gap-2 opacity-60 md:gap-4">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="whitespace-nowrap rounded-sm border border-brand-beige/20 px-2 py-1 text-[9px] font-bold uppercase tracking-widest"
              >
                {method}
              </span>
            ))}
          </div>
          <div className="flex gap-8 md:justify-end">
            {["Instagram", "Twitter", "WhatsApp"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs uppercase tracking-widest opacity-50 transition-opacity hover:opacity-100"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] opacity-30">
            © 2024 CHAPTERS E-COMMERCE COLLECTIVE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
