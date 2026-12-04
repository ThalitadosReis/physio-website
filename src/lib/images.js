// Photos come from Pexels, which resizes and compresses on request. Each photo
// carries a srcSet so the browser downloads only the width it needs, instead
// of the 4000–5500px originals (1–3 MB each).

export const logoImage = {
  src: "/logo-96.png",
  alt: "Physio+ logo",
};

const pexelsUrl = (id, width) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

const WIDTHS = [480, 800, 1200, 1600, 2000];

// `ratio` is the original photo's width ÷ height. Landscape shots cropped into
// tall frames need a wider file than the frame itself; see coverSizes.
const photo = (id, ratio, alt) => ({
  src: pexelsUrl(id, 800),
  srcSet: WIDTHS.map((w) => `${pexelsUrl(id, w)} ${w}w`).join(", "),
  ratio,
  alt,
});

/**
 * `sizes` for an <img> with object-cover. `frame` is the box's height ÷ width;
 * `slots` are [media query, CSS width] pairs, last one without a query.
 * A landscape photo in a tall box is scaled up to fill the height, so it
 * needs proportionally more pixels than the box width.
 */
export const coverSizes = (image, frame, slots) => {
  const factor = Math.max(1, image.ratio * frame);
  return slots
    .map(([query, width]) => {
      const value =
        factor === 1 ? width : `calc(${width} * ${factor.toFixed(2)})`;
      return query ? `${query} ${value}` : value;
    })
    .join(", ");
};

export const heroImage = photo(
  5793681,
  3 / 2,
  "Physiotherapist assisting a client with stretching exercises",
);

export const practitionerPortraitImage = photo(
  5793894,
  2 / 3,
  "Lead physiotherapist smiling in the clinic",
);

export const serviceImages = {
  chiropractic: photo(5793911, 2 / 3, "Chiropractor adjusting a patient's spine"),
  acupuncture: photo(
    6076122,
    2 / 3,
    "Acupuncturist placing needles on a patient's back",
  ),
  massageTherapy: photo(
    6560304,
    2 / 3,
    "Massage therapist working on shoulder muscles",
  ),
  physiotherapy: photo(
    5794057,
    3 / 2,
    "Physiotherapist guiding a patient through leg exercises",
  ),
  osteopathy: photo(
    5794058,
    3 / 2,
    "Osteopath performing manual manipulation on a patient",
  ),
  lymphaticDrainage: photo(
    9336024,
    2 / 3,
    "Therapist performing a lymphatic drainage massage",
  ),
};
