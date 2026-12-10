"use client";

import { useState } from "react";
import LocationsHero from "@/components/sections/location/LocationsHero";
import LocationsRegistration from "@/components/sections/location/LocationsRegistration";
import LocationsCityCards from "@/components/sections/location/LocationsCityCards";
import LocationsDirectory, {
  type LocationCategoryPill,
} from "@/components/sections/location/LocationsDirectory";

export default function LocationsShell({
  extraAreas = [],
}: {
  extraAreas?: LocationCategoryPill[];
}) {
  const [query, setQuery] = useState("");

  return (
    <>
      <LocationsHero query={query} onQueryChange={setQuery} />
      <LocationsRegistration />
      <LocationsCityCards />
      <LocationsDirectory query={query} extraAreas={extraAreas} />
    </>
  );
}
