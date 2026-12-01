import { useState } from "react";

export function useGeolocation() {
  const [detecting, setDetecting] = useState(false);

  const getCoordinates = (
    onSuccess: (data: {
      locationName: string;
      lat: number;
      lng: number;
    }) => void,
    onError: (msg: string) => void,
  ) => {
    if (!navigator.geolocation) {
      onError("Geolocation is not supported by your current browser.");
      return;
    }

    setDetecting(true);

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const lat = Number(coords.latitude.toFixed(6));
        const lng = Number(coords.longitude.toFixed(6));
        const accuracy = coords.accuracy; // মিটারে নিখুঁত মাপ

        // 💻 পিসি/ল্যাপটপে GPS চিপ না থাকায় ISP-এর ভুল লোকেশন (যেমন Bidhannagar) ব্লক করা হলো
        if (accuracy > 1000) {
          setDetecting(false);
          onError(
            "Your PC/Wi-Fi network doesn't have exact GPS. Please type your area/landmark manually (or try from a mobile phone).",
          );
          return;
        }

        try {
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
          );
          const data = await res.json();

          const parts = [
            data.locality,
            data.city !== data.locality ? data.city : "",
            data.principalSubdivision,
          ].filter(Boolean);

          const cleanAddress = [...new Set(parts)].join(", ");
          const fullLocation = data.postcode
            ? `${cleanAddress} - ${data.postcode}`
            : cleanAddress || "Current GPS Location Attached";

          onSuccess({ locationName: fullLocation, lat, lng });
        } catch {
          onSuccess({
            locationName: "Current GPS Location Attached",
            lat,
            lng,
          });
        } finally {
          setDetecting(false);
        }
      },
      (err) => {
        setDetecting(false);
        switch (err.code) {
          case 1:
            onError(
              "Location access was blocked by you. Please tap the Tune/Sliders icon near your browser address bar, set Location to 'Allow', and refresh the page.",
            );
            break;
          case 2:
            onError(
              "Unable to detect your device GPS signal. Please turn on your phone's Location service and try again.",
            );
            break;
          case 3:
            onError(
              "Location request timed out. Please check your network connection and try again.",
            );
            break;
          default:
            onError(
              "Failed to retrieve your location automatically. Please enter your address manually.",
            );
            break;
        }
      },
      { timeout: 12000, enableHighAccuracy: true, maximumAge: 0 },
    );
  };

  return { getCoordinates, detecting };
}
