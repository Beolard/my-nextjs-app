"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

import {
  FlaskConical,
  Pill,
  Syringe,
  HeartPulse,
  Thermometer,
  Leaf,
  Baby,
  Stethoscope,
  Milk,
  Apple,
  Package,
  Bug,        // ✅ For Antimalarials
       // ✅ For Antibiotics
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const pharmacyCategories = [
  { name: "Antimalarials", href: "/products/antimalarials", icon: Pill }, // ✅ Updated
  { name: "Pain Relief", href: "/products/pain-relief", icon: Pill },
  { name: "Nutritional Drinks", href: "/products/supplements", icon: Package },
  { name: "Antibiotics", href: "/products/antibiotics", icon: Pill }, // ✅ Updated
  { name: "Antihypertensives", href: "/products/antihypertensives", icon: HeartPulse },
  { name: "Allergy, Cough & Cold", href: "/products/cough-cold", icon: Thermometer },
  { name: "Herbal Supplements", href: "/products/herbal-supplements", icon: Leaf },
  { name: "Skin / Dermatological Care", href: "/products/dermatology", icon: Stethoscope },
  { name: "Antacids", href: "/products/antacids-ppis", icon: Pill },
  { name: "Ulcer Care", href: "/products/ulcer-care", icon: Pill },
  { name: "Antidiabetic + Insulins", href: "/products/antidiabetic", icon: Syringe },
  
];

const supermarketCategories = [
  { name: "Skin Care", href: "/products/skincare", icon: Stethoscope },
 { name: "Mother & Child Care", href: "/products/mother-child-med", icon: Baby },
  { name: "Groceries", href: "/products/groceries", icon: Apple },
];

export default function ProductsLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen pt-24">
      {/* Sidebar */}
      <aside className="w-64 bg-yellow-200 p-4 border-r shadow-md fixed top-24 bottom-0 left-0 overflow-y-auto">
        <h2 className="font-bold text-lg mb-6 text-gray-800">Categories</h2>

        <nav className="flex flex-col gap-6">
          {/* ✅ Pharmacy Section */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2 uppercase text-sm">Pharmacy</h3>
            <div className="flex flex-col gap-2">
              {pharmacyCategories.map(({ name, href, icon: Icon }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 p-3 rounded-lg transition-all"
                  >
                    <Icon size={18} />
                    <span>{name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ✅ Supermarket Section */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2 uppercase text-sm">Supermarket</h3>
            <div className="flex flex-col gap-2">
              {supermarketCategories.map(({ name, href, icon: Icon }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 p-3 rounded-lg transition-all"
                  >
                    <Icon size={18} />
                    <span>{name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 ml-64">
        <Navbar />
        <main className="p-6">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
