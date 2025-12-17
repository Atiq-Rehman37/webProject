import React from "react";
import Marquee from "react-fast-marquee";

const HotSelling = () => {
  const brands = [
    "AURA",
    "TISSOT",
    "PATEK PHILIPPE",
    "CASIO",
    "ROLEX",
    "OMEGA",
    "SEIKO",
    "RADO",
  ];

  return (
    <div className="bg-dark py-5">
      <div className="container">
        <h3 className="text-center text-white fw-bold mb-5">
          Delivering Quality Brands
        </h3>

        <Marquee speed={50} pauseOnHover gradient={false}>
          {brands.map((brand, index) => (
            <div
              key={index}
              className="mx-3 px-4 py-2 rounded border border-white text-white d-flex align-items-center justify-content-center"
              style={{
                minWidth: "140px",
                textAlign: "center",
                fontWeight: "600",
                letterSpacing: "1px",
                transition: "transform 0.3s, background-color 0.3s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                e.currentTarget.style.backgroundColor = "#fff";
                e.currentTarget.style.color = "#000";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#fff";
              }}
            >
              {brand}
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default HotSelling;
