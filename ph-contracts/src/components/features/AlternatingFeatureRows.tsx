import React from "react";

interface FeatureItem {
  title: string;
  description: string;
  image?: string;
}

interface AlternatingFeatureRowsProps {
  items: FeatureItem[];
}

/**
 * Full-width alternating image/copy rows, deliberately no card shapes --
 * matches feature_pattern/alternating_rows' cards=False metadata by
 * construction, so it satisfies the Recipe Fidelity Contract directly.
 */
const AlternatingFeatureRows: React.FC<AlternatingFeatureRowsProps> = ({ items }) => {
  return (
    <div className="flex flex-col">
      {items.map((item, i) => {
        const reversed = i % 2 === 1;
        return (
          <div
            key={item.title}
            className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center py-16 md:py-24 border-t"
            style={{ borderColor: "var(--kit-border)" }}
          >
            <div className={reversed ? "md:order-2" : ""}>
              {item.image && (
                <img
                  src={item.image}
                  alt=""
                  className="w-full aspect-[4/3]"
                  style={{ objectFit: "cover" }}
                />
              )}
            </div>
            <div className={reversed ? "md:order-1" : ""}>
              <h3
                className="mb-4"
                style={{
                  fontFamily: "var(--kit-font-heading)",
                  color: "var(--kit-fg)",
                  fontSize: "clamp(24px, 3vw, 36px)",
                  fontWeight: 400,
                }}
              >
                {item.title}
              </h3>
              <p
                className="text-[15px] leading-[1.8]"
                style={{ color: "var(--kit-muted)", fontFamily: "var(--kit-font-body)" }}
              >
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AlternatingFeatureRows;
