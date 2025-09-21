"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/app/context/AuthContext";
import { useCart } from "@/app/context/CartContext";
import { useWishlist } from "@/app/context/WishlistContext";
import { Menu, X, Heart, ShoppingCart, User, LogOut, Sun, Moon } from "lucide-react";

interface UserActionsProps {
  isMobile?: boolean;
  closeMenu?: () => void;
  toggleDark?: () => void;
  darkMode?: boolean;
}

function UserActions({ isMobile = false, closeMenu, toggleDark, darkMode }: UserActionsProps) {
  const { user, logout, isAuthenticated } = useAuth();
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();
  const router = useRouter();

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleProtectedRoute = (path: string) => {
    if (!isAuthenticated) router.push("/login");
    else router.push(path);
    closeMenu?.();
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
    closeMenu?.();
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={cn("flex items-center gap-3", isMobile && "flex-col items-start w-full gap-4")}>
      {toggleDark && (
        <button onClick={toggleDark} className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition">
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      )}

      {!isAuthenticated && (
        <>
          <Link href="/login" className={cn(isMobile ? "w-full" : "", "hover:text-primary font-medium")}>Login</Link>
          <Link href="/register" className={cn(isMobile ? "w-full" : "", "hover:text-primary font-medium")}>Register</Link>
        </>
      )}

      {isAuthenticated && user && (
        <>
          <button onClick={() => handleProtectedRoute("/wishlist")} className={cn("relative flex items-center", isMobile && "gap-2")}>
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center px-1">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
            {isMobile && <span>Wishlist</span>}
          </button>

          <button onClick={() => handleProtectedRoute("/cart")} className={cn("relative flex items-center", isMobile && "gap-2")}>
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center px-1">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
            {isMobile && <span>Cart</span>}
          </button>

          <div className="relative" ref={dropdownRef}>
            <button onClick={() => setDropdownOpen(!dropdownOpen)} className={cn("rounded-full overflow-hidden w-8 h-8 flex items-center justify-center", isMobile && "flex gap-2")}>
              {user.avatar ? (
                <Image src={user.avatar} alt="User Avatar" width={32} height={32} className="rounded-full" />
              ) : (
                <User className="w-8 h-8" />
              )}
              {isMobile && <span className="font-medium">{user.name}</span>}
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg py-2 z-50 transition-all duration-200">
                <Link href="/profile" className="flex items-center gap-2 px-4 py-2 hover:bg-blue-100 dark:hover:bg-blue-700 hover:text-blue-700 dark:hover:text-blue-100 transition">
                  <User className="w-4 h-4" /> Profile
                </Link>
                <button onClick={handleLogout} className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-red-100 dark:hover:bg-red-700 hover:text-red-500 dark:hover:text-red-100 transition">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "true" || (!saved && prefersDark)) setDarkMode(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node) && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const links = [
    { href: "/products", label: "Products" },
    { href: "/categories", label: "Categories" },
    { href: "/brands", label: "Brands" },
  ];

  return (
    <nav className="w-full border-b bg-white dark:bg-gray-900 dark:border-gray-700 shadow-sm sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-primary">TechMart</Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={cn("hover:text-primary transition-all font-medium", pathname === link.href ? "text-primary underline" : "")}>
              {link.label}
            </Link>
          ))}
          <UserActions darkMode={darkMode} toggleDark={() => setDarkMode(!darkMode)} />
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-600 dark:text-gray-300">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div ref={menuRef} className="md:hidden flex flex-col items-start gap-4 px-4 py-4 border-t bg-white dark:bg-gray-900 dark:border-gray-700 shadow-md animate-slideDown">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={cn("w-full font-medium hover:text-primary transition-all", pathname === link.href ? "text-primary underline" : "")}>
              {link.label}
            </Link>
          ))}
          <UserActions isMobile darkMode={darkMode} toggleDark={() => setDarkMode(!darkMode)} closeMenu={() => setMenuOpen(false)} />
        </div>
      )}
    </nav>
  );
}
