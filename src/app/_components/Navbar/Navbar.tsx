// "use client";

// import { CiHeart } from "react-icons/ci";
// import { FaCartShopping } from "react-icons/fa6";
// import { FiUser } from "react-icons/fi";
// import logonav from "../../../assets/cart.png";
// import * as React from "react";
// import { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useSession } from "next-auth/react";
// import { CartContext } from "@/Context/CartContext";
// import { WishListContext } from "@/Context/WishLIstContext";

// interface NavLink {
//   label: string;
//   href: string;
//   children?: { label: string; href: string }[];
// }

// const NAV_LINKS: NavLink[] = [
//   { label: "Home", href: "/" },
//   { label: "Shop", href: "/shop" },
//   {
//     label: "Categories",
//     href: "/categories",
//     children: [
//       { label: "All Categories", href: "/categories" },
//       { label: "Electronics", href: "/categoriedetails/6439d2d167d9aa4ca970649f" },
//       { label: "Women's Fashion", href: "/categoriedetails/6439d58a0049ad0b52b9003f" },
//       { label: "Men's Fashion", href: "/categoriedetails/6439d5b90049ad0b52b90048" },
//       { label: "Beauty & Healthy", href: "/categoriedetails/6439d30b67d9aa4ca97064b1" },
//     ],
//   },
//   { label: "Brands", href: "/brands" },
// ];

// const SearchIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//     <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
//   </svg>
// );

// const ChevronDown = ({ size = 14 }: { size?: number }) => (
//   <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//     <polyline points="6 9 12 15 18 9" />
//   </svg>
// );

// const MenuIcon = () => (
//   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
//   </svg>
// );

// const CloseIcon = () => (
//   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
//   </svg>
// );

// const PhoneIcon = () => (
//   <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 5.51 5.51l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
//   </svg>
// );

// const MailIcon = () => (
//   <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
//     <polyline points="22,6 12,13 2,6" />
//   </svg>
// );

// export default function Navbar() {
//   const { status } = useSession();
//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [openCategory, setOpenCategory] = useState<string | null>(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   const context = React.useContext(CartContext);
//   if (!context) throw new Error("Not Exist");
//   const { numberOfCartItem, setnumberOfCartItem } = context;

//   const contextWith = React.useContext(WishListContext);
//   if (!contextWith) throw new Error("Not Exist");
//   const { setnumberOfWithList, numberOfWithList } = contextWith;

//   return (
//     <>
//       <nav className="hidden md:flex items-center gap-6 bg-white border-b border-gray-100 px-6 md:px-10 h-[72px] sticky top-0 z-50">

//         <Link href="/" className="flex items-center gap-2 shrink-0">
//           <Image src={logonav} alt="FreshCart Logo" width={35} height={35} className="object-contain" />
//           <span className="text-2xl font-bold text-gray-900 hover:text-[#16A34A] transition-colors">FreshCart</span>
//         </Link>

//         <div className="flex-1 max-w-2xl flex items-center bg-gray-100 rounded-full overflow-hidden border border-gray-200 focus-within:border-[#16A34A] focus-within:bg-white transition-all">
//           <input
//             type="text"
//             className="flex-1 bg-transparent outline-none px-5 py-2.5 text-sm text-gray-700 placeholder-gray-400 min-w-0"
//             placeholder="Search for products, brands and more..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//           <button className="bg-[#16A34A] hover:bg-[#15803d] transition-colors text-white w-10 h-10 rounded-full flex items-center justify-center mr-1 shrink-0">
//             <SearchIcon />
//           </button>
//         </div>

//         <div className="hidden lg:flex items-center gap-1">
//           {NAV_LINKS.map((link) => (
//             <div
//               key={link.label}
//               className="relative"
//               onMouseEnter={() => link.children && setActiveDropdown(link.label)}
//               onMouseLeave={() => setActiveDropdown(null)}
//             >
//               <Link
//                 href={link.href}
//                 className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#16A34A] rounded-lg hover:bg-green-50 transition-all whitespace-nowrap"
//               >
//                 {link.label}
//                 {link.children && (
//                   <span className={`transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`}>
//                     <ChevronDown size={13} />
//                   </span>
//                 )}
//               </Link>

//               {link.children && activeDropdown === link.label && (
//                 <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 min-w-[200px] py-2 overflow-hidden">
//                   {link.children.map((child) => (
//                     <Link
//                       key={child.label}
//                       href={child.href}
//                       className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-[#16A34A] transition-all"
//                     >
//                       {child.label}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         <div className="flex items-center gap-2 shrink-0 ml-auto lg:ml-0">
//           <Link href="/wishlist" className="relative inline-flex items-center justify-center p-2.5 rounded-lg text-[#6A7282] hover:text-[#16A34A] hover:bg-[#F3F4F6] transition-all" aria-label="Wishlist">
//             <CiHeart className="w-6 h-6 stroke-1" />
//             {numberOfWithList !== 0 && (
//               <div className="absolute -top-0.5 -right-0.5 bg-[#FB2C36] size-4 rounded-full flex justify-center items-center">
//                 <span className="text-white text-[10px] font-bold">{numberOfWithList}</span>
//               </div>
//             )}
//           </Link>

//           <Link href="/cart" className="relative inline-flex items-center justify-center p-2.5 rounded-lg text-[#6A7282] hover:text-[#16A34A] hover:bg-[#F3F4F6] transition-all" aria-label="Cart">
//             <FaCartShopping className="w-5 h-5" />
//             {numberOfCartItem !== 0 && (
//               <div className="absolute -top-0.5 -right-0.5 bg-[#16A34A] size-4 rounded-full flex justify-center items-center">
//                 <span className="text-white text-[10px] font-bold">{numberOfCartItem}</span>
//               </div>
//             )}
//           </Link>

//           {status === "unauthenticated" && (
//             <Link href="/login" className="flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803d] transition-colors text-white px-5 py-2.5 rounded-full text-sm font-semibold ml-1">
//               <FiUser size={15} /> Sign in
//             </Link>
//           )}
//         </div>
//       </nav>

//       <div className="md:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
//         <div className="px-4 h-14 flex items-center justify-between">
//           <button className="p-2 text-gray-700 hover:text-[#16A34A] transition-colors" onClick={() => setMobileOpen(true)}>
//             <MenuIcon />
//           </button>
//           <Link href="/" className="flex items-center gap-1.5">
//             <Image src={logonav} alt="FreshCart Logo" width={28} height={28} className="object-contain" />
//             <span className="text-xl font-bold">FreshCart</span>
//           </Link>
//           <div className="flex items-center gap-1">
//             <Link href="/wishlist" className="relative p-2 text-[#6A7282] hover:text-[#16A34A] transition-colors">
//               <CiHeart className="w-6 h-6 stroke-1" />
//               {numberOfWithList !== 0 && (
//                 <div className="absolute top-0 right-0 bg-[#FB2C36] size-4 rounded-full flex justify-center items-center">
//                   <span className="text-white text-[9px] font-bold">{numberOfWithList}</span>
//                 </div>
//               )}
//             </Link>
//             <Link href="/cart" className="relative p-2 text-[#6A7282] hover:text-[#16A34A] transition-colors">
//               <FaCartShopping className="w-5 h-5" />
//               {numberOfCartItem !== 0 && (
//                 <div className="absolute top-0 right-0 bg-[#16A34A] size-4 rounded-full flex justify-center items-center">
//                   <span className="text-white text-[9px] font-bold">{numberOfCartItem}</span>
//                 </div>
//               )}
//             </Link>
//           </div>
//         </div>

//         <div className="px-4 pb-3">
//           <div className="flex items-center bg-gray-100 rounded-full overflow-hidden border border-gray-200 focus-within:border-[#16A34A] focus-within:bg-white transition-all">
//             <input
//               type="text"
//               className="flex-1 bg-transparent outline-none px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400"
//               placeholder="Search for products..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//             <button className="bg-[#16A34A] text-white w-9 h-9 rounded-full flex items-center justify-center mr-1">
//               <SearchIcon />
//             </button>
//           </div>
//         </div>
//       </div>

//       {mobileOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileOpen(false)} />}

//       <div className={`fixed top-0 left-0 h-full w-[300px] bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 md:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
//         <div className="flex items-center justify-between px-5 py-4 bg-[#16A34A]">
//           <div className="flex items-center gap-2">
//             <Image src={logonav} alt="FreshCart Logo" width={28} height={28} className="object-contain" />
//             <span className="text-white text-lg font-bold">FreshCart</span>
//           </div>
//           <button className="text-white hover:opacity-70 transition-opacity" onClick={() => setMobileOpen(false)}>
//             <CloseIcon />
//           </button>
//         </div>

//         <nav className="flex-1 overflow-y-auto py-2">
//           {NAV_LINKS.map((link) => (
//             <div key={link.label}>
//               <button
//                 className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-medium text-gray-800 hover:text-[#16A34A] hover:bg-green-50 transition-all border-b border-gray-100"
//                 onClick={() => {
//                   if (!link.children) setMobileOpen(false);
//                   else setOpenCategory(openCategory === link.label ? null : link.label);
//                 }}
//               >
//                 {link.label}
//                 {link.children && (
//                   <span className={`transition-transform duration-200 ${openCategory === link.label ? "rotate-180" : ""}`}>
//                     <ChevronDown />
//                   </span>
//                 )}
//               </button>
//               {link.children && openCategory === link.label && (
//                 <div className="bg-gray-50 border-l-4 border-[#16A34A] ml-4">
//                   {link.children.map((child) => (
//                     <Link key={child.label} href={child.href} className="block px-4 py-2.5 text-sm text-gray-600 hover:text-[#16A34A] hover:bg-green-50 transition-all" onClick={() => setMobileOpen(false)}>
//                       {child.label}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}

//           <div className="mt-2 px-5 py-3 border-t border-gray-100 space-y-3">
//             <a href="tel:+20123456789" className="flex items-center gap-2 text-sm text-gray-600">
//               <span className="text-[#16A34A]"><PhoneIcon /></span> +20 123 456 789
//             </a>
//             <a href="mailto:support@freshcart.com" className="flex items-center gap-2 text-sm text-gray-600">
//               <span className="text-[#16A34A]"><MailIcon /></span> support@freshcart.com
//             </a>
//           </div>
//         </nav>

//         {status === "unauthenticated" && (
//           <div className="p-4 border-t border-gray-100 flex gap-3">
//             <Link href="/login" className="flex-1 text-center py-2.5 border-2 border-[#16A34A] text-[#16A34A] rounded-full text-sm font-semibold hover:bg-green-50 transition-colors" onClick={() => setMobileOpen(false)}>
//               Sign In
//             </Link>
//             <Link href="/register" className="flex-1 text-center py-2.5 bg-[#16A34A] text-white rounded-full text-sm font-semibold hover:bg-[#15803d] transition-colors" onClick={() => setMobileOpen(false)}>
//               Sign Up
//             </Link>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

////////////////////////////////////////////////////////////////////////

"use client";

import { CiHeart } from "react-icons/ci";
import { FaCartShopping } from "react-icons/fa6";
import { FiUser } from "react-icons/fi";
import logonav from "../../../assets/cart.png";
import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { CartContext } from "@/Context/CartContext";
import { WishListContext } from "@/Context/WishLIstContext";

interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  {
    label: "Categories",
    href: "/categories",
    children: [
      { label: "All Categories", href: "/categories" },
      {
        label: "Electronics",
        href: "/categoriedetails/6439d2d167d9aa4ca970649f",
      },
      {
        label: "Women's Fashion",
        href: "/categoriedetails/6439d58a0049ad0b52b9003f",
      },
      {
        label: "Men's Fashion",
        href: "/categoriedetails/6439d5b90049ad0b52b90048",
      },
      {
        label: "Beauty & Healthy",
        href: "/categoriedetails/6439d30b67d9aa4ca97064b1",
      },
    ],
  },
  { label: "Brands", href: "/brands" },
];

const SearchIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ChevronDown = ({ size = 14 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const MenuIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const PhoneIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 5.51 5.51l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

export default function Navbar() {
  const { status } = useSession();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // cartcontext
  const context = React.useContext(CartContext);
  if (!context) throw new Error("Not Exist");
  const { numberOfCartItem, setnumberOfCartItem } = context;

  // wishlistcontext
  const contextWith = React.useContext(WishListContext);
  if (!contextWith) throw new Error("Not Exist");
  const { setnumberOfWithList, numberOfWithList } = contextWith;

  return (
    <>
      {/* ── Desktop ── */}
      <nav className="hidden md:flex items-center gap-6 bg-white border-b border-gray-100 px-6 md:px-10 h-[72px] sticky top-0 z-50">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src={logonav}
            alt="FreshCart Logo"
            width={35}
            height={35}
            className="object-contain"
          />
          <span className="text-2xl font-bold text-gray-900 hover:text-[#16A34A] transition-colors">
            FreshCart
          </span>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-2xl flex items-center bg-gray-100 rounded-full overflow-hidden border border-gray-200 focus-within:border-[#16A34A] focus-within:bg-white transition-all">
          <input
            suppressHydrationWarning
            type="text"
            className="flex-1 bg-transparent outline-none px-5 py-2.5 text-sm text-gray-700 placeholder-gray-400 min-w-0"
            placeholder="Search for products, brands and more..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="bg-[#16A34A] hover:bg-[#15803d] transition-colors text-white w-10 h-10 rounded-full flex items-center justify-center mr-1 shrink-0">
            <SearchIcon />
          </button>
        </div>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() =>
                link.children && setActiveDropdown(link.label)
              }
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#16A34A] rounded-lg hover:bg-green-50 transition-all whitespace-nowrap"
              >
                {link.label}
                {link.children && (
                  <span
                    className={`transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`}
                  >
                    <ChevronDown size={13} />
                  </span>
                )}
              </Link>

              {link.children && activeDropdown === link.label && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 min-w-[200px] py-2 overflow-hidden">
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-[#16A34A] transition-all"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0 ml-auto lg:ml-0">
          <Link
            href="/wishlist"
            className="relative inline-flex items-center justify-center p-2.5 rounded-lg text-[#6A7282] hover:text-[#16A34A] hover:bg-[#F3F4F6] transition-all"
            aria-label="Wishlist"
          >
            <CiHeart className="w-6 h-6 stroke-1" />
            {numberOfWithList !== 0 && (
              <div className="absolute -top-0.5 -right-0.5 bg-[#FB2C36] size-4 rounded-full flex justify-center items-center">
                <span className="text-white text-[10px] font-bold">
                  {numberOfWithList}
                </span>
              </div>
            )}
          </Link>

          <Link
            href="/cart"
            className="relative inline-flex items-center justify-center p-2.5 rounded-lg text-[#6A7282] hover:text-[#16A34A] hover:bg-[#F3F4F6] transition-all"
            aria-label="Cart"
          >
            <FaCartShopping className="w-5 h-5" />
            {numberOfCartItem !== 0 && (
              <div className="absolute -top-0.5 -right-0.5 bg-[#16A34A] size-4 rounded-full flex justify-center items-center">
                <span className="text-white text-[10px] font-bold">
                  {numberOfCartItem}
                </span>
              </div>
            )}
          </Link>

          {status === "unauthenticated" && (
            <Link
              href="/login"
              className="flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803d] transition-colors text-white px-5 py-2.5 rounded-full text-sm font-semibold ml-1"
            >
              <FiUser size={15} /> Sign in
            </Link>
          )}
        </div>
      </nav>

      {/* ── Mobile ── */}
      <div className="md:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 h-14 flex items-center justify-between">
          <button
            className="p-2 text-gray-700 hover:text-[#16A34A] transition-colors"
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon />
          </button>
          <Link href="/" className="flex items-center gap-1.5">
            <Image
              src={logonav}
              alt="FreshCart Logo"
              width={28}
              height={28}
              className="object-contain"
            />
            <span className="text-xl font-bold">FreshCart</span>
          </Link>
          <div className="flex items-center gap-1">
            <Link
              href="/wishlist"
              className="relative p-2 text-[#6A7282] hover:text-[#16A34A] transition-colors"
            >
              <CiHeart className="w-6 h-6 stroke-1" />
              {numberOfWithList !== 0 && (
                <div className="absolute top-0 right-0 bg-[#FB2C36] size-4 rounded-full flex justify-center items-center">
                  <span className="text-white text-[9px] font-bold">
                    {numberOfWithList}
                  </span>
                </div>
              )}
            </Link>
            <Link
              href="/cart"
              className="relative p-2 text-[#6A7282] hover:text-[#16A34A] transition-colors"
            >
              <FaCartShopping className="w-5 h-5" />
              {numberOfCartItem !== 0 && (
                <div className="absolute top-0 right-0 bg-[#16A34A] size-4 rounded-full flex justify-center items-center">
                  <span className="text-white text-[9px] font-bold">
                    {numberOfCartItem}
                  </span>
                </div>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="px-4 pb-3">
          <div className="flex items-center bg-gray-100 rounded-full overflow-hidden border border-gray-200 focus-within:border-[#16A34A] focus-within:bg-white transition-all">
            <input
              suppressHydrationWarning
              type="text"
              className="flex-1 bg-transparent outline-none px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-[#16A34A] text-white w-9 h-9 rounded-full flex items-center justify-center mr-1">
              <SearchIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-[300px] bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 md:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-5 py-4 bg-[#16A34A]">
          <div className="flex items-center gap-2">
            <Image
              src={logonav}
              alt="FreshCart Logo"
              width={28}
              height={28}
              className="object-contain"
            />
            <span className="text-white text-lg font-bold">FreshCart</span>
          </div>
          <button
            className="text-white hover:opacity-70 transition-opacity"
            onClick={() => setMobileOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          {NAV_LINKS.map((link) => (
            <div key={link.label}>
              <button
                className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-medium text-gray-800 hover:text-[#16A34A] hover:bg-green-50 transition-all border-b border-gray-100"
                onClick={() => {
                  if (!link.children) setMobileOpen(false);
                  else
                    setOpenCategory(
                      openCategory === link.label ? null : link.label,
                    );
                }}
              >
                {link.label}
                {link.children && (
                  <span
                    className={`transition-transform duration-200 ${openCategory === link.label ? "rotate-180" : ""}`}
                  >
                    <ChevronDown />
                  </span>
                )}
              </button>
              {link.children && openCategory === link.label && (
                <div className="bg-gray-50 border-l-4 border-[#16A34A] ml-4">
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block px-4 py-2.5 text-sm text-gray-600 hover:text-[#16A34A] hover:bg-green-50 transition-all"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="mt-2 px-5 py-3 border-t border-gray-100 space-y-3">
            <a
              href="tel:+20123456789"
              className="flex items-center gap-2 text-sm text-gray-600"
            >
              <span className="text-[#16A34A]">
                <PhoneIcon />
              </span>
              <span>+20 123 456 789</span>
            </a>
            <a
              href="mailto:support@freshcart.com"
              className="flex items-center gap-2 text-sm text-gray-600"
            >
              <span className="text-[#16A34A]">
                <MailIcon />
              </span>
              <span>support@freshcart.com</span>
            </a>
          </div>
        </nav>

        {status === "unauthenticated" && (
          <div className="p-4 border-t border-gray-100 flex gap-3">
            <Link
              href="/login"
              className="flex-1 text-center py-2.5 border-2 border-[#16A34A] text-[#16A34A] rounded-full text-sm font-semibold hover:bg-green-50 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="flex-1 text-center py-2.5 bg-[#16A34A] text-white rounded-full text-sm font-semibold hover:bg-[#15803d] transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

///////////////////////////////////////////////////////////***/

// "use client";

// import { CiHeart } from "react-icons/ci";
// import { FaCartShopping } from "react-icons/fa6";
// import { FiUser } from "react-icons/fi";
// import logonav from "../../../assets/cart.png";
// import * as React from "react";
// import { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useSession } from "next-auth/react";
// import { CartContext } from "@/Context/CartContext";
// import { WishListContext } from "@/Context/WishLIstContext";

// interface NavLink {
//   label: string;
//   href: string;
//   children?: { label: string; href: string }[];
// }

// const NAV_LINKS: NavLink[] = [
//   { label: "Home", href: "/" },
//   { label: "Shop", href: "/shop" },
//   {
//     label: "Categories",
//     href: "/categories",
//     children: [
//       { label: "All Categories", href: "/categories" },
//       {
//         label: "Electronics",
//         href: "/categoriedetails/6439d2d167d9aa4ca970649f",
//       },
//       {
//         label: "Women's Fashion",
//         href: "/categoriedetails/6439d58a0049ad0b52b9003f",
//       },
//       {
//         label: "Men's Fashion",
//         href: "/categoriedetails/6439d5b90049ad0b52b90048",
//       },
//       {
//         label: "Beauty & Healthy",
//         href: "/categoriedetails/6439d30b67d9aa4ca97064b1",
//       },
//     ],
//   },
//   { label: "Brands", href: "/brands" },
// ];

// const SearchIcon = () => (
//   <svg
//     width="18"
//     height="18"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2.5"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <circle cx="11" cy="11" r="8" />
//     <line x1="21" y1="21" x2="16.65" y2="16.65" />
//   </svg>
// );

// const ChevronDown = ({ size = 14 }: { size?: number }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2.5"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <polyline points="6 9 12 15 18 9" />
//   </svg>
// );

// const MenuIcon = () => (
//   <svg
//     width="24"
//     height="24"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <line x1="3" y1="12" x2="21" y2="12" />
//     <line x1="3" y1="6" x2="21" y2="6" />
//     <line x1="3" y1="18" x2="21" y2="18" />
//   </svg>
// );

// const CloseIcon = () => (
//   <svg
//     width="24"
//     height="24"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <line x1="18" y1="6" x2="6" y2="18" />
//     <line x1="6" y1="6" x2="18" y2="18" />
//   </svg>
// );

// const PhoneIcon = () => (
//   <svg
//     width="15"
//     height="15"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 5.51 5.51l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
//   </svg>
// );

// const MailIcon = () => (
//   <svg
//     width="15"
//     height="15"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
//     <polyline points="22,6 12,13 2,6" />
//   </svg>
// );

// export default function Navbar() {
//   const { status } = useSession();
//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [openCategory, setOpenCategory] = useState<string | null>(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   // cartcontext
//   const context = React.useContext(CartContext);
//   if (!context) throw new Error("Not Exist");
//   const { numberOfCartItem, setnumberOfCartItem } = context;

//   // wishlistcontext
//   const contextWith = React.useContext(WishListContext);
//   if (!contextWith) throw new Error("Not Exist");
//   const { setnumberOfWithList, numberOfWithList } = contextWith;

//   return (
//     <>
//       {/* ── Desktop ── */}
//       <nav className="hidden md:flex items-center gap-6 bg-white border-b border-gray-100 px-6 md:px-10 h-[72px] sticky top-0 z-50">
//         {/* Logo */}
//         <Link href="/" className="flex items-center gap-2 shrink-0">
//           <Image
//             src={logonav}
//             alt="FreshCart Logo"
//             width={35}
//             height={35}
//             className="object-contain"
//           />
//           <span className="text-2xl font-bold text-gray-900 hover:text-[#16A34A] transition-colors">
//             FreshCart
//           </span>
//         </Link>

//         {/* Search */}
//         <div className="flex-1 max-w-2xl flex items-center bg-gray-100 rounded-full overflow-hidden border border-gray-200 focus-within:border-[#16A34A] focus-within:bg-white transition-all">
//           <input
//             suppressHydrationWarning
//             type="text"
//             className="flex-1 bg-transparent outline-none px-5 py-2.5 text-sm text-gray-700 placeholder-gray-400 min-w-0"
//             placeholder="Search for products, brands and more..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//           <button className="bg-[#16A34A] hover:bg-[#15803d] transition-colors text-white w-10 h-10 rounded-full flex items-center justify-center mr-1 shrink-0">
//             <SearchIcon />
//           </button>
//         </div>

//         {/* Nav Links */}
//         <div className="hidden lg:flex items-center gap-1">
//           {NAV_LINKS.map((link) => (
//             <div
//               key={link.label}
//               className="relative"
//               onMouseEnter={() =>
//                 link.children && setActiveDropdown(link.label)
//               }
//               onMouseLeave={() => setActiveDropdown(null)}
//             >
//               <Link
//                 href={link.href}
//                 className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#16A34A] rounded-lg hover:bg-green-50 transition-all whitespace-nowrap"
//               >
//                 {link.label}
//                 {link.children && (
//                   <span
//                     className={`transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`}
//                   >
//                     <ChevronDown size={13} />
//                   </span>
//                 )}
//               </Link>

//               {link.children && activeDropdown === link.label && (
//                 <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 min-w-[200px] py-2 overflow-hidden">
//                   {link.children.map((child) => (
//                     <Link
//                       key={child.label}
//                       href={child.href}
//                       className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-[#16A34A] transition-all"
//                     >
//                       {child.label}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Right Actions */}
//         <div className="flex items-center gap-2 shrink-0 ml-auto lg:ml-0">
//           <Link
//             href="/wishlist"
//             className="relative inline-flex items-center justify-center p-2.5 rounded-lg text-[#6A7282] hover:text-[#16A34A] hover:bg-[#F3F4F6] transition-all"
//             aria-label="Wishlist"
//           >
//             <CiHeart className="w-6 h-6 stroke-1" />
//             {numberOfWithList > 0 && (
//               <div className="absolute -top-0.5 -right-0.5 bg-[#FB2C36] size-4 rounded-full flex justify-center items-center">
//                 <span className="text-white text-[10px] font-bold">
//                   {numberOfWithList}
//                 </span>
//               </div>
//             )}
//           </Link>

//           <Link
//             href="/cart"
//             className="relative inline-flex items-center justify-center p-2.5 rounded-lg text-[#6A7282] hover:text-[#16A34A] hover:bg-[#F3F4F6] transition-all"
//             aria-label="Cart"
//           >
//             <FaCartShopping className="w-5 h-5" />
//             {numberOfCartItem !== 0 && (
//               <div className="absolute -top-0.5 -right-0.5 bg-[#16A34A] size-4 rounded-full flex justify-center items-center">
//                 <span className="text-white text-[10px] font-bold">
//                   {numberOfCartItem}
//                 </span>
//               </div>
//             )}
//           </Link>

//           {status === "unauthenticated" && (
//             <Link
//               href="/login"
//               className="flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803d] transition-colors text-white px-5 py-2.5 rounded-full text-sm font-semibold ml-1"
//             >
//               <FiUser size={15} /> Sign in
//             </Link>
//           )}
//         </div>
//       </nav>

//       {/* ── Mobile ── */}
//       <div className="md:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
//         <div className="px-4 h-14 flex items-center justify-between">
//           <button
//             className="p-2 text-gray-700 hover:text-[#16A34A] transition-colors"
//             onClick={() => setMobileOpen(true)}
//           >
//             <MenuIcon />
//           </button>
//           <Link href="/" className="flex items-center gap-1.5">
//             <Image
//               src={logonav}
//               alt="FreshCart Logo"
//               width={28}
//               height={28}
//               className="object-contain"
//             />
//             <span className="text-xl font-bold">FreshCart</span>
//           </Link>
//           <div className="flex items-center gap-1">
//             <Link
//               href="/wishlist"
//               className="relative p-2 text-[#6A7282] hover:text-[#16A34A] transition-colors"
//             >
//               <CiHeart className="w-6 h-6 stroke-1" />
//               {numberOfWithList > 0 && (
//                 <div className="absolute top-0 right-0 bg-[#FB2C36] size-4 rounded-full flex justify-center items-center">
//                   <span className="text-white text-[9px] font-bold">
//                     {numberOfWithList}
//                   </span>
//                 </div>
//               )}
//             </Link>
//             <Link
//               href="/cart"
//               className="relative p-2 text-[#6A7282] hover:text-[#16A34A] transition-colors"
//             >
//               <FaCartShopping className="w-5 h-5" />
//               {numberOfCartItem !== 0 && (
//                 <div className="absolute top-0 right-0 bg-[#16A34A] size-4 rounded-full flex justify-center items-center">
//                   <span className="text-white text-[9px] font-bold">
//                     {numberOfCartItem}
//                   </span>
//                 </div>
//               )}
//             </Link>
//           </div>
//         </div>

//         {/* Mobile Search */}
//         <div className="px-4 pb-3">
//           <div className="flex items-center bg-gray-100 rounded-full overflow-hidden border border-gray-200 focus-within:border-[#16A34A] focus-within:bg-white transition-all">
//             <input
//               suppressHydrationWarning
//               type="text"
//               className="flex-1 bg-transparent outline-none px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400"
//               placeholder="Search for products..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//             <button className="bg-[#16A34A] text-white w-9 h-9 rounded-full flex items-center justify-center mr-1">
//               <SearchIcon />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Overlay */}
//       {mobileOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 z-40 md:hidden"
//           onClick={() => setMobileOpen(false)}
//         />
//       )}

//       {/* Drawer */}
//       <div
//         className={`fixed top-0 left-0 h-full w-[300px] bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 md:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         <div className="flex items-center justify-between px-5 py-4 bg-[#16A34A]">
//           <div className="flex items-center gap-2">
//             <Image
//               src={logonav}
//               alt="FreshCart Logo"
//               width={28}
//               height={28}
//               className="object-contain"
//             />
//             <span className="text-white text-lg font-bold">FreshCart</span>
//           </div>
//           <button
//             className="text-white hover:opacity-70 transition-opacity"
//             onClick={() => setMobileOpen(false)}
//           >
//             <CloseIcon />
//           </button>
//         </div>

//         <nav className="flex-1 overflow-y-auto py-2">
//           {NAV_LINKS.map((link) => (
//             <div key={link.label}>
//               <button
//                 className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-medium text-gray-800 hover:text-[#16A34A] hover:bg-green-50 transition-all border-b border-gray-100"
//                 onClick={() => {
//                   if (!link.children) setMobileOpen(false);
//                   else
//                     setOpenCategory(
//                       openCategory === link.label ? null : link.label,
//                     );
//                 }}
//               >
//                 {link.label}
//                 {link.children && (
//                   <span
//                     className={`transition-transform duration-200 ${openCategory === link.label ? "rotate-180" : ""}`}
//                   >
//                     <ChevronDown />
//                   </span>
//                 )}
//               </button>
//               {link.children && openCategory === link.label && (
//                 <div className="bg-gray-50 border-l-4 border-[#16A34A] ml-4">
//                   {link.children.map((child) => (
//                     <Link
//                       key={child.label}
//                       href={child.href}
//                       className="block px-4 py-2.5 text-sm text-gray-600 hover:text-[#16A34A] hover:bg-green-50 transition-all"
//                       onClick={() => setMobileOpen(false)}
//                     >
//                       {child.label}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}

//           <div className="mt-2 px-5 py-3 border-t border-gray-100 space-y-3">
//             <a
//               href="tel:+20123456789"
//               className="flex items-center gap-2 text-sm text-gray-600"
//             >
//               <span className="text-[#16A34A]">
//                 <PhoneIcon />
//               </span>
//               <span>+20 123 456 789</span>
//             </a>
//             <a
//               href="mailto:support@freshcart.com"
//               className="flex items-center gap-2 text-sm text-gray-600"
//             >
//               <span className="text-[#16A34A]">
//                 <MailIcon />
//               </span>
//               <span>support@freshcart.com</span>
//             </a>
//           </div>
//         </nav>

//         {status === "unauthenticated" && (
//           <div className="p-4 border-t border-gray-100 flex gap-3">
//             <Link
//               href="/login"
//               className="flex-1 text-center py-2.5 border-2 border-[#16A34A] text-[#16A34A] rounded-full text-sm font-semibold hover:bg-green-50 transition-colors"
//               onClick={() => setMobileOpen(false)}
//             >
//               Sign In
//             </Link>
//             <Link
//               href="/register"
//               className="flex-1 text-center py-2.5 bg-[#16A34A] text-white rounded-full text-sm font-semibold hover:bg-[#15803d] transition-colors"
//               onClick={() => setMobileOpen(false)}
//             >
//               Sign Up
//             </Link>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }