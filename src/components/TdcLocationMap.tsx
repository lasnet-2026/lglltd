import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Compass,
  ExternalLink,
  Layers,
  Loader2,
  MapPin,
  RefreshCw,
} from 'lucide-react';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

const PRIMARY_PLACE_QUERY = 'TDC Towers, Community 2, Tema, Ghana';
const FALLBACK_PLACE_QUERY = 'TDC Tower, Tema, Ghana';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  name: string;
  address: string;
  location: LatLngLiteral;
  googleMapsUri?: string;
}

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429') ||
    msg.includes('Quota')
  );
}

function TdcMapInner() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const apiIsLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [isSearching, setIsSearching] = useState(true);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [retryCounter, setRetryCounter] = useState(0);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<ResolvedPlace | null>;
  } | null>(null);

  useEffect(() => {
    if (!placesLib) return;

    const requestKey = `${PRIMARY_PLACE_QUERY}#${retryCounter}`;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;

    const runLookup = async (): Promise<ResolvedPlace | null> => {
      const fields = ['displayName', 'formattedAddress', 'location', 'googleMapsURI'];

      let response = await placesLib.Place.searchByText({
        textQuery: PRIMARY_PLACE_QUERY,
        fields,
        language: 'en',
        region: 'GH',
        maxResultCount: 1,
      });

      if (!response.places || response.places.length === 0) {
        response = await placesLib.Place.searchByText({
          textQuery: FALLBACK_PLACE_QUERY,
          fields,
          language: 'en',
          region: 'GH',
          maxResultCount: 1,
        });
      }

      const first = response.places?.[0];
      if (!first || !first.location) {
        return null;
      }

      return {
        name: first.displayName || 'TDC Towers, Community 2',
        address: first.formattedAddress || 'Community 2, Tema, Ghana',
        location: {
          lat: first.location.lat(),
          lng: first.location.lng(),
        },
        googleMapsUri: first.googleMapsURI ?? undefined,
      };
    };

    const activePromise =
      inFlightRef.current && inFlightRef.current.key === requestKey
        ? inFlightRef.current.promise
        : (() => {
            const p = runLookup();
            inFlightRef.current = { key: requestKey, promise: p };
            return p;
          })();

    setIsSearching(true);
    setSearchError(null);

    activePromise
      .then((place) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        inFlightRef.current = null;
        if (place) {
          setResolvedPlace(place);
          setInfoOpen(true);
        } else {
          setSearchError('Unable to locate TDC Towers, Community 2 on the map.');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        // Latch on failure so identical requests never auto-retry
        lastFetchedKeyRef.current = requestKey;
        inFlightRef.current = null;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSearchError('Could not load live location details right now.');
      })
      .finally(() => {
        if (!cancelled) {
          setIsSearching(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, retryCounter]);

  useEffect(() => {
    if (map && resolvedPlace) {
      map.panTo(resolvedPlace.location);
      map.setZoom(16);
    }
  }, [map, resolvedPlace]);

  const handleRecenter = useCallback(() => {
    if (map && resolvedPlace) {
      map.panTo(resolvedPlace.location);
      map.setZoom(16);
      setInfoOpen(true);
    }
  }, [map, resolvedPlace]);

  const handleManualRetry = () => {
    lastFetchedKeyRef.current = null;
    inFlightRef.current = null;
    setRetryCounter((prev) => prev + 1);
  };

  const directionsHref =
    resolvedPlace?.googleMapsUri ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PRIMARY_PLACE_QUERY)}`;

  const hasAuthFailure =
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      {/* Map Header Controls */}
      <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-orange-50 text-[#D9530F] flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 truncate">
                {resolvedPlace ? resolvedPlace.name : 'TDC Towers, Community 2'}
              </h2>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                Live Map
              </span>
            </div>
            <p className="text-xs text-slate-500 truncate mt-0.5">
              {resolvedPlace
                ? `3rd Floor · ${resolvedPlace.address}`
                : 'TDC Tower, 3rd Floor, Tema Community 2, Ghana'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              setMapType((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'))
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-slate-600" />
            <span>{mapType === 'roadmap' ? 'Satellite' : 'Road Map'}</span>
          </button>

          {resolvedPlace && (
            <button
              type="button"
              onClick={handleRecenter}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#D9530F]" />
              <span>Center</span>
            </button>
          )}

          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors whitespace-nowrap"
          >
            <span>Directions</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Interactive Google Map Canvas */}
      <div className="relative w-full h-[420px] sm:h-[480px] bg-slate-100">
        {hasAuthFailure ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-slate-50">
            <MapPin className="w-8 h-8 text-[#D9530F] mb-3" />
            <h3 className="font-display text-base font-bold text-slate-900">
              Google Map Temporarily Unavailable
            </h3>
            <p className="text-xs text-slate-600 max-w-sm mt-1.5 leading-relaxed">
              We could not initialize the interactive map view right now. You can still view our
              Tema office directly on Google Maps.
            </p>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full"
            >
              <span>Open TDC Towers in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          <>
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={{ lat: 0, lng: 0 }}
              defaultZoom={5}
              mapTypeId={mapType}
              gestureHandling="greedy"
              mapTypeControl={false}
              streetViewControl={true}
              fullscreenControl={true}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="w-full h-full"
            >
              {resolvedPlace && (
                <>
                  <AdvancedMarker
                    ref={markerRef}
                    position={resolvedPlace.location}
                    title={resolvedPlace.name}
                    onClick={() => setInfoOpen(true)}
                  >
                    <Pin
                      background="#D9530F"
                      borderColor="#9A3412"
                      glyphColor="#FFFFFF"
                      scale={1.2}
                    />
                  </AdvancedMarker>

                  {infoOpen && marker && (
                    <InfoWindow
                      anchor={marker}
                      maxWidth={280}
                      onCloseClick={() => setInfoOpen(false)}
                    >
                      <div className="p-1 text-slate-900">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D9530F]">
                          Lionsgate Logistics Ltd.
                        </p>
                        <h3 className="font-display text-sm font-bold text-slate-900 mt-0.5">
                          {resolvedPlace.name}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          3rd Floor · {resolvedPlace.address}
                        </p>
                        <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                          <a
                            href="tel:0244816490"
                            className="text-xs font-semibold text-slate-700 hover:text-[#D9530F]"
                          >
                            024 481 6490
                          </a>
                          <a
                            href={directionsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-semibold text-[#D9530F] hover:underline"
                          >
                            Open in Google Maps
                          </a>
                        </div>
                      </div>
                    </InfoWindow>
                  )}
                </>
              )}
            </GoogleMap>

            {/* Non-blocking status chip while loading or searching */}
            {(!apiIsLoaded || isSearching) && (
              <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#081B2B]/90 text-white text-xs font-medium shadow-sm backdrop-blur-sm">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-orange-400" />
                <span>Locating TDC Towers, Community 2...</span>
              </div>
            )}

            {searchError && !isSearching && (
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto z-10 flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white/95 border border-slate-200 text-xs text-slate-700 shadow-sm backdrop-blur-sm">
                <span>{searchError}</span>
                <button
                  type="button"
                  onClick={handleManualRetry}
                  className="inline-flex items-center gap-1 font-semibold text-[#D9530F] hover:underline shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Retry</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer Strip */}
      <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span>
          Strategic proximity to Tema Port &amp; Meridian Port Services (MPS) Terminals
        </span>
        {resolvedPlace && (
          <span className="font-mono text-[11px] text-slate-500 tabular-nums">
            {resolvedPlace.location.lat.toFixed(5)}, {resolvedPlace.location.lng.toFixed(5)}
          </span>
        )}
      </div>
    </div>
  );
}

export default function TdcLocationMap() {
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <MapPin className="w-8 h-8 text-[#D9530F] mx-auto mb-3" />
        <h3 className="font-display text-base font-bold text-slate-900">
          TDC Tower, 3rd Floor, Tema Comm. 2, Ghana
        </h3>
        <p className="text-xs text-slate-600 mt-1.5 max-w-md mx-auto">
          Google Maps API key is missing in this environment. Open the location directly below.
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PRIMARY_PLACE_QUERY)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full"
        >
          <span>View on Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      libraries={['places', 'marker']}
      language="en"
      region="GH"
    >
      <TdcMapInner />
    </APIProvider>
  );
}
