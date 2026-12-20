import React from "react";

interface FeatureItem {
  title: string;
  description: string;
  span?: "sm" | "lg";
}

interface BentoFeaturesProps {
  items: FeatureItem[];
}

/**
 * Variable-span bento grid of feature cards -- matches
 * feature_pattern/bento_grid's cards=True metadata by construction.
 */
const BentoFeatures: React.FC<BentoFeaturesProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((item) => (
        <div
          key={item.title}
          className={`rounded-2xl border p-8 shadow-sm ${item.span === "lg" ? "md:col-span-2" : ""}`}
          style={{ borderColor: "var(--kit-border)", background: "var(--kit-surface)" }}
        >
          <h3
            className="mb-3"
            style={{
              fontFamily: "var(--kit-font-heading)",
              color: "var(--kit-fg)",
              fontSize: "clamp(20px, 2.4vw, 28px)",
              fontWeight: 400,
            }}
          >
            {item.title}
          </h3>
          <p
            className="text-[14px] leading-[1.7]"
            style={{ color: "var(--kit-muted)", fontFamily: "var(--kit-font-body)" }}
          >
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default BentoFeatures;
