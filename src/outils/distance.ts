type Position = { latitude: number; longitude: number };

const R = 6_371_000;

const enRadians = (degres: number) => (degres * Math.PI) / 180;

export function distanceEnMetres(a: Position, b: Position): number {
  const ecartLat = enRadians(b.latitude - a.latitude);
  const ecartLong = enRadians(b.longitude - a.longitude);

  const h =
    Math.sin(ecartLat / 2) ** 2 +
    Math.cos(enRadians(a.latitude)) *
      Math.cos(enRadians(b.latitude)) *
      Math.sin(ecartLong / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(h));
}

const formatKm = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });

export function formaterDistance(metres: number): string {
  if (metres < 1000) {
    return `${Math.round(metres)} m`;
  }
  return `${formatKm.format(metres / 1000)} km`;
}
