import { distanceEnMetres, formaterDistance } from "@/outils/distance";
import { describe, expect, test } from "@jest/globals";

const troyes = { latitude: 48.2973, longitude: 4.0744 };
const paris = { latitude: 48.8566, longitude: 2.3522 };

describe("distanceEnMetres", () => {
  test("deux positions identiques sont à 0 mètre", () => {
    expect(distanceEnMetres(troyes, troyes)).toBe(0);
  });

  test("Troyes et Paris sont à environ 140 km", () => {
    const d = distanceEnMetres(troyes, paris);
    expect(d).toBeGreaterThan(135_000);
    expect(d).toBeLessThan(145_000);
  });

  test("la distance est la même dans les deux sens", () => {
    expect(distanceEnMetres(troyes, paris)).toBeCloseTo(
      distanceEnMetres(paris, troyes),
    );
  });
});

describe("formaterDistance", () => {
  test("sous 1 km, en mètres arrondis", () => {
    expect(formaterDistance(347.82)).toBe("348 m");
  });

  test("au-delà, en kilomètres avec une décimale et une virgule", () => {
    expect(formaterDistance(2437)).toBe("2,4 km");
  });
});
