"use client";

import { useEffect } from "react";
import HeroSection from "@/components/sections/HeroSection";
import InventorySection from "@/components/sections/InventorySection";
import InsightsSection from "@/components/sections/InsightsSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import ContactSection from "@/components/sections/ContactSection";
import TopNav from "@/components/ui/TopNav";
import { useAppDispatch } from "@/store/hooks";
import { fetchRawMaterials } from "@/store/slices/rawMaterialsSlice";

export default function HomeClient() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchRawMaterials(undefined));
  }, [dispatch]);

  return (
    <div className="relative flex min-h-screen flex-col gap-20 pb-24">
      <TopNav />
      <HeroSection />
      <InventorySection />
      <InsightsSection />
      <ShowcaseSection />
      <ContactSection />
    </div>
  );
}
