import { logoImage } from "../../lib/images";

export default function Logo({ className = "", loading = "lazy" }) {
  return (
    <img
      src={logoImage.src}
      alt={logoImage.alt}
      className={className}
      loading={loading}
      decoding="async"
    />
  );
}
