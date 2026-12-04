import Apply from "@/components/sections/Apply";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Booking from "@/components/sections/Booking";
import Faq from "@/components/sections/Faq";
import JsonLd from "@/components/ui/JsonLd";
import Location from "@/components/sections/Location";
import Materials from "@/components/sections/Materials";
import Packages from "@/components/sections/Packages";
import Parts from "@/components/sections/Parts";
import Showroom from "@/components/sections/Showroom";
import Studio from "@/components/sections/Studio";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Showroom />
      <Parts />
      <Apply />
      <BeforeAfter />
      <Materials />
      <Studio />
      <Packages />
      <Booking />
      <Faq />
      <Location />
    </>
  );
}
