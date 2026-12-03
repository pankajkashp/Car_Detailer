import Apply from "@/components/sections/Apply";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Booking from "@/components/sections/Booking";
import Location from "@/components/sections/Location";
import Materials from "@/components/sections/Materials";
import Packages from "@/components/sections/Packages";
import Parts from "@/components/sections/Parts";
import Showroom from "@/components/sections/Showroom";
import Studio from "@/components/sections/Studio";

export default function Home() {
  return (
    <>
      <Showroom />
      <Parts />
      <Apply />
      <BeforeAfter />
      <Materials />
      <Studio />
      <Packages />
      <Booking />
      <Location />
    </>
  );
}
