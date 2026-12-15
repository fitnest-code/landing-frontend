"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { LngLatBounds, Map as MapView, NavigationControl, type ExpressionSpecification, type GeoJSONSource, setWorkerUrl } from "maplibre-gl";
import type { LandingGymV2 } from "@/lib/api/landing-v2";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import FitnessCenterCard from "./FitnessCenterCard";

setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).toString());

const BAKU: [number, number] = [49.86, 40.42];
const FALLBACK_IMAGE = "/images/main-page.webp";

const toGeoJson = (gyms: LandingGymV2[]): GeoJSON.FeatureCollection<GeoJSON.Point> => ({
  type: "FeatureCollection",
  features: gyms.flatMap((gym) =>
    gym.latitude && gym.longitude
      ? [
          {
            type: "Feature" as const,
            properties: { id: gym.gymId },
            geometry: { type: "Point" as const, coordinates: [gym.longitude, gym.latitude] },
          },
        ]
      : [],
  ),
});

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

/** A round pin with the gym's own logo in it, drawn at twice the size for sharp screens. */
const drawPin = async (gym: LandingGymV2) => {
  const src = encodeURIComponent(gym.coverImageUrl || FALLBACK_IMAGE);
  const logo = await loadImage(`/_next/image?url=${src}&w=128&q=75`);
  const canvas = document.createElement("canvas");
  canvas.width = 104;
  canvas.height = 120;
  const pen = canvas.getContext("2d", { willReadFrequently: true })!;
  pen.fillStyle = "#00dbdb";
  pen.beginPath();
  pen.moveTo(34, 92);
  pen.lineTo(52, 118);
  pen.lineTo(70, 92);
  pen.fill();
  pen.beginPath();
  pen.arc(52, 52, 50, 0, Math.PI * 2);
  pen.fill();
  pen.beginPath();
  pen.arc(52, 52, 44, 0, Math.PI * 2);
  pen.clip();
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, 104, 104);
  const scale = Math.max(88 / logo.naturalWidth, 88 / logo.naturalHeight);
  const width = logo.naturalWidth * scale;
  const height = logo.naturalHeight * scale;
  pen.drawImage(logo, 52 - width / 2, 52 - height / 2, width, height);
  return pen.getImageData(0, 0, canvas.width, canvas.height);
};

const pinSize = (selectedId: string | null): ExpressionSpecification => [
  "case",
  ["==", ["get", "id"], selectedId ?? ""],
  1.25,
  1,
];

type GymMapProps = {
  gyms: LandingGymV2[];
  /** On a gym's own page: start at its pin, which then opens nothing. */
  single?: boolean;
};

const GymMap = ({ gyms, single = false }: GymMapProps) => {
  const { t, locale } = useI18n();
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const boxRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapView | null>(null);
  const gymsRef = useRef(gyms);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Without WebGL there is no map, but the list below still has every gym.
  const [supported] = useState(() => Boolean(document.createElement("canvas").getContext("webgl2")));
  const selected = gyms.find((gym) => gym.gymId === selectedId);

  useEffect(() => {
    if (!boxRef.current) return;
    const map = new MapView({
      container: boxRef.current,
      style: `https://tiles.openfreemap.org/styles/${dark ? "dark" : "positron"}`,
      center: single ? [gymsRef.current[0].longitude!, gymsRef.current[0].latitude!] : BAKU,
      zoom: single ? 14.5 : 9.6,
      dragRotate: false,
      // The page keeps scrolling when the pointer or finger passes over the map.
      cooperativeGestures: true,
      locale: {
        "CooperativeGesturesHandler.WindowsHelpText": t.centers.mapHintCtrl,
        "CooperativeGesturesHandler.MacHelpText": t.centers.mapHintCommand,
        "CooperativeGesturesHandler.MobileHelpText": t.centers.mapHintTouch,
      },
    });
    mapRef.current = map;
    map.addControl(new NavigationControl({ showCompass: false }), "top-right");
    map.touchZoomRotate.disableRotation();

    map.on("style.load", () => {
      for (const layer of map.getStyle().layers) {
        if (layer.type !== "symbol" || !JSON.stringify(layer.layout?.["text-field"] ?? "").includes("name")) continue;
        map.setLayoutProperty(layer.id, "text-field", [
          "coalesce",
          ["get", `name:${locale}`],
          ["get", "name:az"],
          ["get", "name"],
        ]);
      }
      if (dark) {
        // The stock dark style is black and grey: recolour it to match the site.
        for (const { id, type } of map.getStyle().layers) {
          if (type === "background") map.setPaintProperty(id, "background-color", "#0d2536");
          if (type === "fill") map.setPaintProperty(id, "fill-color", id === "water" ? "#061522" : "#102b3e");
          if (type === "line") map.setPaintProperty(id, "line-color", id === "waterway" ? "#061522" : "#1d3d52");
          if (type === "symbol") {
            map.setPaintProperty(id, "text-color", "#9fb6c6");
            map.setPaintProperty(id, "text-halo-color", "#0d2536");
          }
        }
      }

      map.addSource("gyms", {
        type: "geojson",
        data: toGeoJson(gymsRef.current),
        cluster: true,
        clusterMaxZoom: 13,
        clusterRadius: 44,
      });
      map.addLayer({
        id: "clusters",
        type: "circle",
        source: "gyms",
        filter: ["has", "point_count"],
        paint: {
          "circle-color": "#00dbdb",
          "circle-radius": ["step", ["get", "point_count"], 18, 10, 23, 50, 29],
          "circle-stroke-width": 6,
          "circle-stroke-color": "rgba(0, 219, 219, 0.25)",
        },
      });
      map.addLayer({
        id: "cluster-count",
        type: "symbol",
        source: "gyms",
        filter: ["has", "point_count"],
        layout: { "text-field": ["get", "point_count"], "text-font": ["Noto Sans Regular"], "text-size": 15, "text-allow-overlap": true },
        paint: { "text-color": "#011729" },
      });
      map.addLayer({
        id: "pins",
        type: "symbol",
        source: "gyms",
        filter: ["!", ["has", "point_count"]],
        layout: { "icon-image": ["get", "id"], "icon-size": pinSize(null), "icon-anchor": "bottom", "icon-allow-overlap": true },
      });
    });

    // Asked for once per gym, when its pin first comes into view.
    const requested = new Set<string>();
    map.on("styleimagemissing", async ({ id }) => {
      const gym = gymsRef.current.find((item) => item.gymId === id);
      if (!gym || requested.has(id)) return;
      requested.add(id);
      const pin = await drawPin(gym).catch(() => drawPin({ ...gym, coverImageUrl: null }));
      if (mapRef.current === map && !map.hasImage(id)) map.addImage(id, pin, { pixelRatio: 2 });
    });

    map.on("click", "clusters", async (event) => {
      const feature = event.features?.[0];
      if (feature?.geometry.type !== "Point") return;
      const source = map.getSource("gyms") as GeoJSONSource;
      const zoom = await source.getClusterExpansionZoom(feature.properties.cluster_id);
      map.easeTo({ center: feature.geometry.coordinates as [number, number], zoom });
    });
    if (!single) map.on("click", "pins", (event) => setSelectedId(event.features?.[0]?.properties.id ?? null));
    for (const layer of single ? [] : ["clusters", "pins"]) {
      map.on("mouseenter", layer, () => {
        map.getCanvas().style.cursor = "pointer";
      });
      map.on("mouseleave", layer, () => {
        map.getCanvas().style.cursor = "";
      });
    }

    return () => {
      mapRef.current = null;
      map.remove();
    };
  }, [dark, locale, t, single]);

  useEffect(() => {
    const map = mapRef.current;
    if (gymsRef.current === gyms) return;
    gymsRef.current = gyms;
    const data = toGeoJson(gyms);
    map?.getSource<GeoJSONSource>("gyms")?.setData(data);
    if (!data.features.length) return;
    const bounds = new LngLatBounds();
    data.features.forEach((feature) => bounds.extend(feature.geometry.coordinates as [number, number]));
    map?.fitBounds(bounds, { padding: 70, maxZoom: 14 });
  }, [gyms]);

  useEffect(() => {
    const map = mapRef.current;
    if (map?.getLayer("pins")) map.setLayoutProperty("pins", "icon-size", pinSize(selectedId));
  }, [selectedId]);

  if (!supported) return null;

  return (
    <div className={cn("relative h-[420px] overflow-hidden rounded-3xl md:h-[480px]", single && "md:h-full md:min-h-[260px] lg:min-h-[340px]")}>
      <div ref={boxRef} role="region" aria-label={t.centers.map} className="size-full" />
      {selected && (
        <div className="absolute inset-x-3 bottom-3 sm:right-auto sm:w-[400px]">
          <FitnessCenterCard
            gym={selected}
            href={addLocaleToPathname(`/fitness-centers/${selected.gymId}`, locale)}
            className="motion-safe:hover:translate-y-0 dark:bg-surface"
          />
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            aria-label={t.centers.closeFilters}
            className="absolute -top-3 -right-1 flex size-9 items-center justify-center rounded-full bg-cyan text-brand"
          >
            <HugeiconsIcon aria-hidden icon={Cancel01Icon} size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default GymMap;
