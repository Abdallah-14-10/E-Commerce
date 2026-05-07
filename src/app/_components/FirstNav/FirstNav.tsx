"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { FiUser, FiUserPlus } from "react-icons/fi";

const TruckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="1" />
    <path d="M16 8h4l3 3v5h-7V8z" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

const GiftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 12 20 22 4 22 4 12" />
    <rect x="2" y="7" width="20" height="5" />
    <line x1="12" y1="22" x2="12" y2="7" />
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 5.51 5.51l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

export default function FirstNav() {
  const { status } = useSession();

  return (
    <div className="bg-white border-b border-gray-200 text-sm">
      <div className="max-w-[1400px] mx-auto px-6 h-10 flex items-center justify-between gap-4">

        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 text-gray-600">
            <span className="text-[#16A34A]"><TruckIcon /></span>
            Free Shipping on Orders 500 EGP
          </span>
          <span className="hidden lg:flex items-center gap-1.5 text-gray-600">
            <span className="text-[#16A34A]"><GiftIcon /></span>
            New Arrivals Daily
          </span>
        </div>

        <div className="flex items-center gap-5 text-gray-600">
          <a href="tel:+20123456789" className="hidden xl:flex items-center gap-1.5 hover:text-[#16A34A] transition-colors">
            <PhoneIcon /> +20 123 456 789
          </a>
          <a href="mailto:support@freshcart.com" className="hidden xl:flex items-center gap-1.5 hover:text-[#16A34A] transition-colors">
            <MailIcon /> support@freshcart.com
          </a>
          {status === "unauthenticated" && (
            <div className="flex items-center gap-3">
              <Link href="/login" className="flex items-center gap-1.5 hover:text-[#16A34A] transition-colors font-medium">
                <FiUser size={15} /> Sign In
              </Link>
              <Link href="/register" className="flex items-center gap-1.5 hover:text-[#16A34A] transition-colors font-medium">
                <FiUserPlus size={15} /> Sign Up
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}