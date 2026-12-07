/** Gemeinsame Einstellungen für das Startbild (Server und Browser) */

// Hochformat (Smartphone, Tablet hochkant): ruhiges Einzelbild mit eigenem Hochformat-Ausschnitt
// statt Diashow. Breitere Bildschirme zeigen die Diashow im Querformat.
// Dieselbe Grenze steht in globals.css (@media (max-aspect-ratio: 4/5)).
export const PORTRAIT_MEDIA = "(max-aspect-ratio: 4/5)";
export const LANDSCAPE_MEDIA = "(min-aspect-ratio: 4/5)";
export const HERO_SIZES = "(max-aspect-ratio: 1/1) 140vw, 100vw";
export const HERO_QUALITY = 80;
