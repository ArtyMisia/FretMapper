// Color mapping utility based on note name and octave
// C4 is fixed at #FF0000 (Pure Red)
// Hue mapping:
// ド (C) -> red
// ド# (C#) -> orange
// レ (D) -> yellow
// レ# (D#) -> yellow-green
// ミ (E) -> green
// ファ (F) -> blue-green
// ファ# (F#) -> blue
// ソ (G) -> dark navy / deep blue
// ソ# (G#) -> blue-purple
// ラ (A) -> purple
// ラ# (A#) -> red-purple
// シ / シ# (B / C♭ or B#) -> neon purple
// Note: C2 and C3 are the same red hue family, with lower/higher brightness for octave.

export function getNoteColor(noteName: string): string {
  // Extract base note and octave e.g. "C4" -> base: "C", octave: 4
  // "F#3" -> base: "F#", octave: 3
  const match = noteName.match(/^([A-G][#b]?)(-?\d+)$/);
  if (!match) return '#FF0000';

  const baseNote = match[1];
  const octave = parseInt(match[2], 10);

  // Hue mapping table (0 to 360 degrees, or specific hex base)
  // ド: Red (0)
  // ド#: Orange (30)
  // レ: Yellow (60)
  // レ#: Yellow-Green (90)
  // ミ: Green (120)
  // ファ: Blue-Green (165)
  // ファ#: Blue (210)
  // ソ: Dark Navy (240)
  // ソ#: Blue-Purple (270)
  // ラ: Purple (300)
  // ラ#: Red-Purple (330)
  // シ: Neon Purple (315 with high vibrance/lightness)

  let baseHue = 0; // degrees
  let baseSaturation = 100; // %

  const normalizedNote = baseNote.replace('b', '#'); // simplified or handle flats if any

  switch (normalizedNote) {
    case 'C':
    case 'B#':
      baseHue = 0; // Red
      break;
    case 'C#':
    case 'Db':
      baseHue = 28; // Orange
      break;
    case 'D':
      baseHue = 60; // Yellow
      break;
    case 'D#':
    case 'Eb':
      baseHue = 90; // Yellow-Green
      break;
    case 'E':
    case 'Fb':
      baseHue = 120; // Green
      break;
    case 'F':
    case 'E#':
      baseHue = 165; // Blue-Green
      break;
    case 'F#':
    case 'Gb':
      baseHue = 210; // Blue
      break;
    case 'G':
      baseHue = 235; // Dark Navy / Deep Blue
      baseSaturation = 90;
      break;
    case 'G#':
    case 'Ab':
      baseHue = 270; // Blue-Purple
      break;
    case 'A':
      baseHue = 300; // Purple
      break;
    case 'A#':
    case 'Bb':
      baseHue = 330; // Red-Purple
      break;
    case 'B':
      baseHue = 315; // Neon Purple
      baseSaturation = 100;
      break;
    default:
      baseHue = 0;
  }

  // C4 is fixed at #FF0000 -> hsl(0, 100%, 50%)
  // Octave adjustments: C2 and C3 are red (hue 0), but lower/higher brightness (lightness)
  // Lightness base for octave 4 is 50%.
  // Every octave up/down adjusts lightness.
  // For instance, octave difference from 4: delta = octave - 4.
  // Lightness = 50% + (octave - 4) * 10%, clamped between 20% and 85%.
  // Special constraint: C2 and C3 are the same red family (Hue 0).

  let lightness = 50 + (octave - 4) * 10;
  lightness = Math.max(20, Math.min(85, lightness));

  // If dark navy (G), make sure lightness isn't too bright
  if (normalizedNote === 'G') {
    lightness = Math.max(15, lightness - 10);
  }

  return `hsl(${baseHue}, ${baseSaturation}%, ${lightness}%)`;
}
