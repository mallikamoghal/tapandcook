"use client";

import React from "react";
import { Button } from "./ui/button";
import { Cookie, Refrigerator, Sparkles } from "lucide-react";
import Link from "next/link";
import { SignInButton, SignUpButton, useUser, useAuth } from "@clerk/nextjs";
import HowToCookModal from "./HowToCookModal";
import PricingModal from "./PricingModal";
import Image from "next/image";
import { Badge } from "./ui/badge";
import UserDropdown from "./UserDropdown";


export default function Header() {
const { isSignedIn } = useUser();
const { has } = useAuth();

const isPro = has({ plan: "pro" });
const subscriptionTier = isPro ? "pro" : "free";

  return (
    <header className="fixed top-0 w-full border-b border-[#A9B79A] bg-stone-50/80 backdrop-blur-md z-50 supports-backdrop-filter:bg-[#636B2F]">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href={isSignedIn ? "/dashboard" : "/"}
          className="flex items-center gap-2 group"
        >
<div className="flex items-center gap-2">
  <Image
    src="/logoo.png"
    alt="logo"
    width={175}
    height={175}
  />

</div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-[#EDE8D0]">
          <Link
            href="/recipes"
            className="hover:text-[#070600] transition-colors flex gap-1.5 items-center"
          >
            <Cookie className="w-4 h-4" />
            My Recipes
          </Link>
          <Link
            href="/pantry"
            className="hover:text-[#070600] transition-colors flex gap-1.5 items-center"
          >
            <Refrigerator className="w-4 h-4" />
            My Pantry
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <HowToCookModal />

          {isSignedIn ? (
            <>
              {/* Pricing Badge */}
{isPro ? (
  <Badge className="flex h-8 px-3 gap-1.5 rounded-full text-xs font-semibold bg-[#636B2F] text-[#EDE8D0] border border-[#EDE8D0]">
    ✨Pro Chef
  </Badge>
) : (
  <PricingModal subscriptionTier={subscriptionTier}>
    <Badge className="flex h-8 px-3 gap-1.5 rounded-full text-xs font-semibold bg-stone-200/50 text-stone-600 border-stone-200 cursor-pointer hover:bg-stone-300/50">
      <Sparkles className="h-3 w-3 text-stone-500" />
      Upgrade
    </Badge>
  </PricingModal>
)}

              <UserDropdown />
            </>
          ) : (
            <>
              <SignInButton mode="modal">
                <Button
                  variant="ghost"
                  className="text-[#EDE8D0] hover:text-[#070600] hover:bg-[#eae8e1] font-medium"
                >
                  Sign In
                </Button>
              </SignInButton>

              <SignUpButton mode="modal">
                <Button variant="ghost" className="text-[#EDE8D0] hover:text-[#070600] hover:bg-[#eae8e1] font-medium">
                  Get Started
                </Button>
              </SignUpButton>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}