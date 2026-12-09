import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Compass, ExternalLink, Layers, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
  | string
  | undefined;

type MapTypeOption = 'roadmap' | 'hybrid';

interface ResolvedLocation {
  lat: number;
  lng: number;
  label: string;
  isConfiguredExact: boolean;
}

const CorridorMapCanvas: React.FC<{
  mapType: MapTypeOption;
  recenterSignal: number;
  directionsHref: string;
}> = ({ mapType, recenterSignal, directionsHref }) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolved, setResolved] = useState<ResolvedLocation | null>(() => {
    if (siteConfig.location.configuredCoordinates) {
      return {
        lat: siteConfig.location.configuredCoordinates.lat,
        lng: siteConfig.location.configuredCoordinates.lng,
        label: siteConfig.location.venueName,
        isConfiguredExact: true,
      };
    }
    return null;
  });
  const [infoOpen, setInfoOpen] = useState<boolean>(true);
  const [lookupError, setLookupError] = useState<string | null>(null);

  // Guardrail #6: latch lastFetchedKeyRef and share in-flight request across StrictMode
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<ResolvedLocation | null>;
  } | null>(null);

  const searchQuery = siteConfig.location.mapSearchQuery;
  const hasConfiguredCoords = Boolean(siteConfig.location.configuredCoordinates);

  useEffect(() => {
    if (hasConfiguredCoords || !placesLib) {
      return;
    }

    const requestKey = `places-text:${searchQuery}`;
    if (lastFetchedKeyRef.current === requestKey) {
      return;
    }

    let cancelled = false;

    const runLookup = async (): Promise<ResolvedLocation | null> => {
      const { Place } = placesLib;
      const response = await Place.searchByText({
        textQuery: searchQuery,
        fields: ['location', 'displayName', 'formattedAddress'],
        maxResultCount: 1,
      });

      const firstPlace = response.places?.[0];
      if (!firstPlace?.location) {
        return null;
      }

      return {
        lat: firstPlace.location.lat(),
        lng: firstPlace.location.lng(),
        label:
          firstPlace.formattedAddress ||
          firstPlace.displayName ||
          siteConfig.location.addressLines.join(', '),
        isConfiguredExact: false,
      };
    };

    const activePromise =
      inFlightRef.current?.key === requestKey
        ? inFlightRef.current.promise
        : (() => {
            const p = runLookup();
            inFlightRef.current = { key: requestKey, promise: p };
            return p;
          })();

    activePromise
      .then((result) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        inFlightRef.current = null;
        if (result) {
          setResolved(result);
          setLookupError(null);
        } else {
          setLookupError('Unable to resolve corridor location right now.');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        inFlightRef.current = null;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError(
          'Live map location lookup is temporarily unavailable. Use Get Directions below.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [hasConfiguredCoords, placesLib, searchQuery]);

  // Smoothly pan camera when resolved location arrives or user clicks Recenter
  useEffect(() => {
    if (!map || !resolved) return;
    map.panTo({ lat: resolved.lat, lng: resolved.lng });
    map.setZoom(resolved.isConfiguredExact ? 15 : 12);
  }, [map, resolved?.lat, resolved?.lng, resolved?.isConfiguredExact, recenterSignal]);

  return (
    <div className="relative h-[420px] w-full bg-[#0A0B0D]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={{ lat: 20.5937, lng: 78.9629 }}
        defaultZoom={5}
        mapTypeId={mapType}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        zoomControl={true}
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        className="h-full w-full"
      >
        {resolved && (
          <>
            <AdvancedMarker
              ref={markerRef}
              position={{ lat: resolved.lat, lng: resolved.lng }}
              title={`${siteConfig.location.venueName} — NH-40, near Mydukur`}
              onClick={() => setInfoOpen((prev) => !prev)}
            >
              <Pin
                background="#A5F500"
                borderColor="#050505"
                glyphColor="#050505"
                scale={1.25}
              />
            </AdvancedMarker>

            {infoOpen && marker && (
              <InfoWindow
                anchor={marker}
                maxWidth={270}
                onCloseClick={() => setInfoOpen(false)}
              >
                <div className="p-1 text-[#050505]">
                  <p className="font-display text-sm font-bold text-[#050505]">
                    {siteConfig.location.venueName}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-neutral-700">
                    NH-40, near Mydukur, Kadapa District, Andhra Pradesh
                  </p>
                  <p className="mt-1.5 text-[11px] font-medium text-neutral-600">
                    {resolved.isConfiguredExact
                      ? 'Configured site location'
                      : 'General NH-40 Mydukur corridor (exact entrance pin TBA)'}
                  </p>
                  <a
                    href={directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#050505] underline underline-offset-2"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </InfoWindow>
            )}
          </>
        )}
      </GoogleMap>

      {lookupError && (
        <div className="pointer-events-auto absolute inset-x-4 bottom-4 border border-white/15 bg-[#050505]/92 px-4 py-3 text-xs text-[#D0D4DA] backdrop-blur-sm">
          {lookupError}
        </div>
      )}
    </div>
  );
};

export const LocationMap: React.FC = () => {
  const [mapType, setMapType] = useState<MapTypeOption>('roadmap');
  const [recenterSignal, setRecenterSignal] = useState<number>(0);

  const destinationParam = siteConfig.location.configuredCoordinates
    ? `${siteConfig.location.configuredCoordinates.lat},${siteConfig.location.configuredCoordinates.lng}`
    : siteConfig.location.mapSearchQuery;

  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    destinationParam
  )}`;

  return (
    <div id="location-map" className="border border-white/10 bg-[#0D0E10]">
      {/* Map Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-4 w-4 text-[#A5F500]" />
          <div>
            <p className="font-display text-sm font-semibold text-white">
              {siteConfig.location.venueName} · NH-40 Corridor Map
            </p>
            <p className="text-xs text-[#9A9FA6]">
              {siteConfig.location.highwayCorridor}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-md border border-white/10 bg-[#08090B] p-0.5">
            <button
              type="button"
              onClick={() => setMapType('roadmap')}
              className={`min-h-[34px] rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mapType === 'roadmap'
                  ? 'bg-[#A5F500] text-[#050505]'
                  : 'text-[#B2B7BF] hover:text-white'
              }`}
            >
              Road
            </button>
            <button
              type="button"
              onClick={() => setMapType('hybrid')}
              className={`inline-flex min-h-[34px] items-center gap-1 rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mapType === 'hybrid'
                  ? 'bg-[#A5F500] text-[#050505]'
                  : 'text-[#B2B7BF] hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Satellite
            </button>
          </div>

          <button
            type="button"
            onClick={() => setRecenterSignal((s) => s + 1)}
            aria-label="Recenter map on NH-40 Mydukur"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/35 whitespace-nowrap shrink-0"
          >
            <Compass className="h-3.5 w-3.5 text-[#A5F500]" />
            Center
          </button>
        </div>
      </div>

      {/* Interactive Google Map Canvas */}
      {MAPS_API_KEY ? (
        <APIProvider
          apiKey={MAPS_API_KEY}
          libraries={['marker', 'places']}
          language="en"
          region="IN"
        >
          <CorridorMapCanvas
            mapType={mapType}
            recenterSignal={recenterSignal}
            directionsHref={directionsHref}
          />
        </APIProvider>
      ) : (
        <div className="flex h-[420px] w-full flex-col items-center justify-center bg-[#08090B] p-8 text-center">
          <MapPin className="h-8 w-8 text-[#A5F500]" />
          <p className="mt-3 font-display text-lg font-semibold text-white">
            NH-40, near Mydukur, Kadapa District
          </p>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-[#9A9FA6]">
            Interactive Google Map requires VITE_GOOGLE_MAPS_API_KEY. Use the
            directions link below to view the NH-40 Mydukur corridor on Google
            Maps.
          </p>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#A5F500] px-5 py-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#B8FF26]"
          >
            Get Directions on Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {/* Configurable Location Transparency Footer */}
      <div className="flex flex-col justify-between gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-[#9A9FA6]">
          {siteConfig.location.coordinateNotice}
        </p>
        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#A5F500] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#B8FF26] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500]"
        >
          Get Directions
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
};
