import Image from "next/image";
import CityMarker from "./CityMarker";
import { groupByCity, MAP_RATIO, type MapPartner } from "./map-cities";

const PartnerMap = ({ partners }: { partners: MapPartner[] }) => (
  <div className="relative w-full" style={{ aspectRatio: MAP_RATIO }}>
    <Image src="/images/partner/azerbaijan-dots.svg" alt="" fill unoptimized preload className="opacity-45" />
    <ul>
      {groupByCity(partners).map((city) => (
        <li
          key={city.name}
          className="absolute -translate-1/2 hover:z-10"
          style={{ left: `${city.x}%`, top: `${city.y}%` }}
        >
          <CityMarker city={city} />
        </li>
      ))}
    </ul>
  </div>
);

export default PartnerMap;
