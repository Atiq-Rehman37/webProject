import React from "react";
import Marquee from "react-fast-marquee";

const TopBar = () => {
  return (
    <div className="bg-dark text-white py-2">
      <Marquee speed={60} gradient={false}>
        <span className="me-5 small">
          🚚 Free Delivery on All Orders Over Rs. 3000
        </span>
        <span className="me-5 small">Call Now: 0300-1234567</span>
        <span className="me-5 small">💳 Cash on Delivery Available</span>
        <span className="me-5 small">🛠️ 7 Days Replacement Warranty</span>
        <span className="me-5 small">
          🎉 Special Winter Sale Up To 40% OFF!
        </span>
      </Marquee>
    </div>
  );
};

export default TopBar;
