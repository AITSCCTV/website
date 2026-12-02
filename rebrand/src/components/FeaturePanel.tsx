import type { Dictionary } from "@/locales/en";
import { Arrow } from "./Icons";
export default function FeaturePanel({
  feature,
  onExplore,
}: {
  feature: Dictionary["features"][number];
  onExplore: () => void;
}) {
  return (
    <section className={`feature feature-${feature.id}`} id={feature.id}>
      <div className="feature-image">
        <img
          src={`/website/images/${feature.id}.webp?v=2`}
          alt={feature.alt}
          width={3840}
          height={2160}
          loading="lazy"
        />
      </div>
      <div className="feature-copy">
        <div className="eyebrow">
          {feature.eyebrow}
          <i />
        </div>
        <h2>{feature.title}</h2>
        <p>{feature.description}</p>
        <button className="text-link" onClick={onExplore}>
          {feature.action}
          <Arrow />
        </button>
      </div>
      <div className="arc arc-one" />
      <div className="arc arc-two" />
    </section>
  );
}
