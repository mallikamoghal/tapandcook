"use client";

import React from "react";
import { Check } from "lucide-react";
import { SignInButton, useUser } from "@clerk/nextjs";
import { CheckoutButton } from "@clerk/nextjs/experimental";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function PricingSection({ subscriptionTier = "free" }) {
  const { isSignedIn } = useUser();

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-16">
        <h2 className="text-5xl md:text-6xl font-bold mb-4">Simple Pricing</h2>
        <p className="text-xl text-stone-600 font-light">
          Start for free. Upgrade to become a master chef.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Plan */}
        <Card className="border-2 border-[#BAC095] bg-white">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Sous Chef</CardTitle>
            <div className="text-5xl font-bold text-[#000000]">
              $0
              <span className="text-lg font-normal text-stone-900">/mo</span>
            </div>
            <CardDescription className="text-stone-900 font-light text-base">
              Perfect for casual weekly cooks.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ul className="space-y-4">
              {[
                "10 pantry scans per month",
                "5 AI meal recommendations",
                "Standard support",
                "Standard Recipes",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-stone-900">
                  <Check className="h-5 w-5 shrink-0 mt-0.5 text-stone-900" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>

          <CardFooter className={"mt-auto"}>
            <Link href="/dashboard" className="w-full">
              <Button
                variant="outline"
                className="w-full  hover:bg-[#BAC095] hover:text-white"
              >
                Get Started
              </Button>
            </Link>
          </CardFooter>
        </Card>

        {/* Pro Plan */}
        <Card className="relative border-2 border-[#BAC095] bg-[#ffffff]">
          <Badge className="absolute top-0 right-0 rounded-none rounded-bl-lg bg-[#eae8e1] text-black font-bold uppercase tracking-wide border-[#BAC095]">
            MOST POPULAR
          </Badge>

          <CardHeader>
            <CardTitle className="text-3xl font-bold text-[#0a0a09]">
              Head Chef
            </CardTitle>
            <div className="text-5xl font-bold text-[#080807]">
              $7.99
              <span className="text-lg font-normal text-[#9a947f]">/mo</span>
            </div>
            <CardDescription className="text-[#9a947f] font-light text-base">
              For the serious home cook.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ul className="space-y-4">
              {[
                "Unlimited pantry scans",
                "Unlimited AI recipes",
                "Priority Support",
                "Recipes with Nutritional analysis",
                "Chef's Tips & Tricks",
                "Ingredient Substitutions",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-[#0e0e0c]">
                  <Badge className="bg-[#9a947f] p-1 rounded-full h-6 w-6 flex items-center justify-center border-none">
                    <Check className="h-4 w-4 text-[#eae8e1]" />
                  </Badge>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>

          <CardFooter>
            {isSignedIn ? (
              <CheckoutButton
                planId="cplan_3Bu37jc8205OSWaVHV1A0iUqocV"
                planPeriod="month"
                newSubscriptionRedirectUrl="/dashboard"
                checkoutProps={{
                  appearance: {
                    elements: {
                      drawerRoot: {
                        zIndex: 2000,
                      },
                    },
                  },
                }}
              >
                <Button
                  disabled={subscriptionTier === "pro"}
                  className="w-full bg-[#eae8e1] hover:bg-[#c9ccb1] disabled:bg-#BAC095 disabled:cursor-not-allowed text-black hover:text-white"
                >
                  {subscriptionTier === "pro" ? "Subscribed" : "Subscribe Now"}
                </Button>
              </CheckoutButton>
            ) : (
              <SignInButton mode="modal">
                <Button variant="outline" className="w-full border-[#BAC095] hover:bg-[#BAC095] hover:text-white">
                  Login to Subscribe
                </Button>
              </SignInButton>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}