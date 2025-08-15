"use client";

import Image from "next/image";
import Header from "@/components/Hearder";
import { ControlBox, MainContainer } from "@/styles/CommonContainer";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <ControlBox>
      <Header />
      <MainContainer>
        <HeroSection></HeroSection>
      </MainContainer>
      <Footer />
    </ControlBox>
  );
}
