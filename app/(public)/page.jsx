'use client'
import BestSelling from "@/components/BestSelling";
import Hero from "@/components/Hero";
//import Newsletter from "@/components/Newsletter";
//import OurSpecs from "@/components/OurSpec";
import LatestProducts from "@/components/LatestProducts";
//import Autologin from "@/components/AutoLogin";
import { Analytics } from '@vercel/analytics/next';

export default function Home() {
    return (
        <div>
            <Hero />
            <LatestProducts />
            <BestSelling />
            {/* <Autologin /> */}
            {/* <OurSpecs /> */}
            {/* <Newsletter /> */}
            <Analytics />
        </div>




    );
}
