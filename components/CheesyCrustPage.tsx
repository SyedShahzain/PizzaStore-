"use client";

import { useState } from "react";
import FloatingSamuelChatbot from "@/components/FloatingSamuelChatbot";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  alt: string;
}

interface CartItem extends MenuItem {
  qty: number;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "large-pepperoni",
    name: "Large Pepperoni",
    price: 15,
    description: "Classic pepperoni, rich tomato sauce, and melted mozzarella.",
    image: "/images/large-pepperoni.jpg",
    alt: "Large Pepperoni pizza with rich tomato sauce and melted mozzarella",
  },
  {
    id: "medium-veggie",
    name: "Medium Veggie",
    price: 12,
    description:
      "A delicious combination of fresh vegetables, mozzarella, and signature sauce.",
    image: "/images/medium-veggie.jpg",
    alt: "Medium Veggie pizza with fresh vegetables, mozzarella, and signature sauce",
  },
  {
    id: "garlic-bread",
    name: "Garlic Bread",
    price: 5,
    description:
      "Golden, buttery garlic bread with a deliciously crispy finish.",
    image: "/images/garlic-bread.jpg",
    alt: "Golden buttery garlic bread with a crispy finish",
  },
];

function PizzaSliceLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      className={`${className} text-secondary shrink-0`}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 4L31 28C23.5 31.5 12.5 31.5 5 28L18 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 23.5C14 26.5 22 26.5 28.5 23.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="15" r="2" fill="currentColor" />
      <circle cx="14.5" cy="20.5" r="1.75" fill="currentColor" />
      <circle cx="22" cy="20" r="1.75" fill="currentColor" />
    </svg>
  );
}

export default function CheesyCrustPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cardQuantities, setCardQuantities] = useState<Record<string, number>>({
    "large-pepperoni": 1,
    "medium-veggie": 1,
    "garlic-bread": 1,
  });

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function updateCardQty(id: string, delta: number) {
    setCardQuantities((prev) => {
      const current = prev[id] ?? 1;
      const next = Math.min(20, Math.max(1, current + delta));
      return { ...prev, [id]: next };
    });
  }

  function handleAddToCart(item: MenuItem) {
    const qty = cardQuantities[item.id] ?? 1;
    setOrderPlaced(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { ...item, qty }];
    });
    setCardQuantities((prev) => ({ ...prev, [item.id]: 1 }));
    setCartOpen(true);
  }

  function updateCartQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.min(20, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeCartItem(id: string) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function handleCheckout() {
    if (cart.length === 0) return;
    setCart([]);
    setOrderPlaced(true);
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-primary-dark text-on-primary-dark border-b border-secondary/30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
          >
            <PizzaSliceLogo className="w-8 h-8" />
            <div className="flex flex-col leading-none">
              <span className="font-headline text-[22px] font-semibold tracking-wide text-on-primary-dark">
                CHEESY CRUST
              </span>
              <span className="font-label text-[12px] font-bold tracking-widest text-secondary uppercase">
                Artisan Pizzeria
              </span>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="font-label text-[14px] font-bold text-on-primary-dark hover:text-secondary transition-colors"
            >
              Home
            </a>
            <a
              href="#menu"
              className="font-label text-[14px] font-bold text-on-primary-dark hover:text-secondary transition-colors"
            >
              Our Menu
            </a>
            <a
              href="#about"
              className="font-label text-[14px] font-bold text-on-primary-dark hover:text-secondary transition-colors"
            >
              About Us
            </a>
            <a
              href="#contact"
              className="font-label text-[14px] font-bold text-on-primary-dark hover:text-secondary transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#menu"
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-secondary text-on-secondary font-label text-[14px] font-bold transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              Order Now
            </a>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping cart"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary border border-secondary/40 hover:bg-secondary hover:text-on-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                shopping_bag
              </span>
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-secondary text-on-secondary font-mono text-[13px] font-medium flex items-center justify-center tabular-nums">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary border border-secondary/40 hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-primary-dark border-t border-secondary/20 px-4 py-4">
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-[14px] font-bold text-on-primary-dark hover:text-secondary"
              >
                Home
              </a>
              <a
                href="#menu"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-[14px] font-bold text-on-primary-dark hover:text-secondary"
              >
                Our Menu
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-[14px] font-bold text-on-primary-dark hover:text-secondary"
              >
                About Us
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-[14px] font-bold text-on-primary-dark hover:text-secondary"
              >
                Contact
              </a>
              <a
                href="#menu"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-secondary text-on-secondary font-label text-[14px] font-bold"
              >
                Order Now
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="py-8 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <div className="inline-flex items-center gap-2">
                <span className="w-8 h-0.5 bg-secondary inline-block" aria-hidden="true" />
                <span className="font-label text-[12px] font-bold uppercase tracking-widest text-primary">
                  FRESHLY BAKED. ALWAYS CRAVE-WORTHY.
                </span>
              </div>

              <h1 className="font-display text-[36px] leading-[42px] md:text-[56px] md:leading-[62px] font-bold tracking-tight text-on-surface text-balance">
                A Little More Cheese. A Lot More Happiness.
              </h1>

              <p className="font-body text-[17px] leading-[26px] text-on-surface-variant max-w-prose text-pretty">
                Handcrafted pizzas, delicious ingredients, and flavors worth coming back for.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-primary text-on-primary font-label text-[14px] font-bold transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                >
                  <span>Explore Our Menu</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>

                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-primary bg-surface-container-low text-primary font-label text-[14px] font-bold transition-colors hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                >
                  <span>Order Now</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl bg-surface-container-low p-2 border border-outline-variant shadow-lg">
                <div className="aspect-[4/3] w-full rounded-lg overflow-hidden">
                  <img
                    src="/images/hero-pizza.jpg"
                    alt="Freshly baked pepperoni pizza with melted mozzarella and crispy golden crust"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Menu Section */}
        <section
          id="menu"
          className="py-8 md:py-16 border-t border-outline-variant bg-surface-container"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] font-bold uppercase tracking-widest text-primary">
                  Signature Selection
                </span>
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-bold text-on-surface text-balance">
                  Made to Make You Crave More
                </h2>
              </div>
              <p className="font-body text-[15px] leading-[22px] text-on-surface-variant max-w-md text-pretty">
                Baked to order in our stone-deck ovens with slow-fermented dough and whole-milk mozzarella. Delivery in 30–45 mins.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-6">
              {MENU_ITEMS.map((item) => {
                const qty = cardQuantities[item.id] ?? 1;
                return (
                  <article
                    key={item.id}
                    className="h-full bg-surface-container-low border border-outline-variant rounded-lg p-4 shadow-sm flex flex-col gap-4 transition-transform hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="aspect-[4/3] w-full rounded-md overflow-hidden bg-surface-container">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 flex flex-col gap-2">
                      <header className="flex items-baseline justify-between gap-2">
                        <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                          {item.name}
                        </h3>
                        <span className="font-title text-[20px] font-bold text-primary tabular-nums">
                          ${item.price}
                        </span>
                      </header>
                      <p className="font-body text-[15px] leading-[22px] text-on-surface-variant text-pretty">
                        {item.description}
                      </p>
                    </div>

                    <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-2">
                      <div
                        role="group"
                        aria-label={`Quantity for ${item.name}`}
                        className="inline-flex items-center rounded-md border border-outline-variant bg-surface"
                      >
                        <button
                          type="button"
                          onClick={() => updateCardQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="inline-flex items-center justify-center w-9 h-9 text-on-surface hover:bg-surface-container-high rounded-l-sm transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span className="w-8 text-center font-mono text-[13px] font-medium text-on-surface tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCardQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="inline-flex items-center justify-center w-9 h-9 text-on-surface hover:bg-surface-container-high rounded-r-sm transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(item)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-primary text-on-primary font-label text-[14px] font-bold transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary active:scale-[0.98] cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          add_shopping_cart
                        </span>
                        <span>Add to Cart</span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="about" className="py-8 md:py-16 border-t border-outline-variant bg-surface">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-[12px] font-bold uppercase tracking-widest text-primary">
                The Cheesy Crust Standard
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-bold text-on-surface text-balance">
                Crafted with Care from Oven to Table
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-outline-variant">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container border border-secondary/50 flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    spa
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-[22px] font-semibold text-on-surface">
                    Fresh Ingredients
                  </h3>
                  <p className="font-body text-[15px] text-on-surface-variant">
                    Quality ingredients in every bite.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container border border-secondary/50 flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    local_fire_department
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-[22px] font-semibold text-on-surface">
                    Made with Passion
                  </h3>
                  <p className="font-body text-[15px] text-on-surface-variant">
                    Freshly prepared for every order.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container border border-secondary/50 flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    local_shipping
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-[22px] font-semibold text-on-surface">
                    Delivered Fresh
                  </h3>
                  <p className="font-body text-[15px] text-on-surface-variant">
                    Hot and delicious food delivered to your doorstep in 30–45 mins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Special Brand Banner */}
        <section className="bg-primary text-on-primary py-8 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <span className="font-label text-[12px] font-bold uppercase tracking-widest text-secondary">
                Our Promise
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-bold text-on-primary text-balance">
                Good Food. Great Moments. Extra Cheese.
              </h2>
              <p className="font-body text-[17px] leading-[26px] text-on-primary-dark max-w-prose text-pretty">
                Make every meal a little more special with Cheesy Crust.
              </p>
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-secondary text-on-secondary font-label text-[14px] font-bold transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface"
              >
                <span>Order Your Pizza</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl bg-primary-dark p-2 border border-secondary/30 shadow-xl">
                <div className="aspect-video w-full rounded-lg overflow-hidden">
                  <img
                    src="/images/promise-pizza.jpg"
                    alt="Hot handcrafted pizza slice with melted mozzarella cheese pull"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-primary-dark text-on-primary-dark border-t border-secondary/30 pb-20"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-secondary/20">
            <div className="md:col-span-4 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <PizzaSliceLogo className="w-7 h-7" />
                <span className="font-headline text-[22px] font-semibold text-on-primary-dark">
                  CHEESY CRUST PIZZA
                </span>
              </div>
              <p className="font-body text-[15px] leading-[22px] text-on-primary-dark/80 max-w-sm text-pretty">
                Handcrafted artisan pizzas baked fresh to order with slow-fermented dough, rich tomato sauce, and signature melted mozzarella.
              </p>
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
              <h3 className="font-label text-[12px] font-bold uppercase tracking-widest text-secondary">
                Explore
              </h3>
              <ul className="flex flex-col gap-1">
                <li>
                  <a href="#home" className="font-body text-[15px] text-on-primary-dark/80 hover:text-secondary transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#menu" className="font-body text-[15px] text-on-primary-dark/80 hover:text-secondary transition-colors">
                    Our Menu
                  </a>
                </li>
                <li>
                  <a href="#about" className="font-body text-[15px] text-on-primary-dark/80 hover:text-secondary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#contact" className="font-body text-[15px] text-on-primary-dark/80 hover:text-secondary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 flex flex-col gap-2">
              <h3 className="font-label text-[12px] font-bold uppercase tracking-widest text-secondary">
                Featured Menu
              </h3>
              <ul className="flex flex-col gap-1">
                <li>
                  <a href="#menu" className="font-body text-[15px] text-on-primary-dark/80 hover:text-secondary transition-colors">
                    Large Pepperoni ($15)
                  </a>
                </li>
                <li>
                  <a href="#menu" className="font-body text-[15px] text-on-primary-dark/80 hover:text-secondary transition-colors">
                    Medium Veggie ($12)
                  </a>
                </li>
                <li>
                  <a href="#menu" className="font-body text-[15px] text-on-primary-dark/80 hover:text-secondary transition-colors">
                    Garlic Bread ($5)
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 flex flex-col gap-2">
              <h3 className="font-label text-[12px] font-bold uppercase tracking-widest text-secondary">
                Visit &amp; Contact
              </h3>
              <ul className="flex flex-col gap-1 font-body text-[15px] text-on-primary-dark/80">
                <li>742 Artisanal Way, Suite 100</li>
                <li>+1 (555) 234-8910</li>
                <li>hello@cheesycrustpizza.com</li>
                <li>Daily: 11:00 AM – 11:00 PM</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="font-body text-[13px] text-on-primary-dark/70">
              © 2026 Cheesy Crust Pizza. All rights reserved.
            </p>
            <p className="font-body text-[13px] text-on-primary-dark/70">
              Crafted for warm moments and extra cheese.
            </p>
          </div>
        </div>
      </footer>

      {/* Slide-out Shopping Cart Drawer */}
      {cartOpen && (
        <>
          <div
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-charcoal/60 transition-opacity"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            className="fixed top-0 right-0 z-50 h-screen w-full max-w-md bg-surface-container-low border-l border-outline-variant shadow-2xl flex flex-col"
          >
            <header className="px-6 py-4 border-b border-outline-variant bg-surface flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                  shopping_bag
                </span>
                <h2 id="cart-drawer-title" className="font-headline text-[22px] font-semibold text-on-surface">
                  Your Order
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {orderPlaced ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-8">
                  <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center text-success">
                    <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                      check_circle
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-[22px] font-semibold text-on-surface">
                      Order Received!
                    </h3>
                    <p className="font-body text-[15px] text-on-surface-variant">
                      Our kitchen is firing up the oven. Estimated delivery: 30–45 mins.
                    </p>
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-8">
                  <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                      shopping_bag
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-[22px] font-semibold text-on-surface">
                      Your cart is empty
                    </h3>
                    <p className="font-body text-[15px] text-on-surface-variant">
                      Add a freshly baked pizza or garlic bread to start your order.
                    </p>
                  </div>
                  <a
                    href="#menu"
                    onClick={() => setCartOpen(false)}
                    className="px-6 py-2.5 rounded-md bg-primary text-on-primary font-label text-[14px] font-bold hover:bg-primary-dark transition-colors"
                  >
                    Explore Our Menu
                  </a>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-2 rounded-lg bg-surface border border-outline-variant"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-md object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-title text-[17px] font-bold text-on-surface truncate">
                          {item.name}
                        </h4>
                        <span className="font-title text-[17px] font-bold text-primary tabular-nums">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-sm border border-outline-variant bg-surface-container-low">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container-high cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-7 text-center font-mono text-[13px] font-medium text-on-surface tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container-high cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCartItem(item.id)}
                          className="font-label text-[12px] font-bold text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <footer className="px-6 py-4 border-t border-outline-variant bg-surface flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-body text-[15px] text-on-surface-variant">
                  Subtotal
                </span>
                <span className="font-title text-[20px] font-bold text-on-surface tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                disabled={cart.length === 0}
                onClick={handleCheckout}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-on-primary font-label text-[14px] font-bold transition-colors hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Place Order</span>
              </button>
            </footer>
          </aside>
        </>
      )}

      {/* Floating Samuel Chatbot */}
      <FloatingSamuelChatbot />
    </div>
  );
}
