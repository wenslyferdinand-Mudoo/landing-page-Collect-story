import React from "react";

export const PhoneMockup = ({ src, alt = "App screen", className = "", style }) => {
  return (
    <div className={`iphone-frame ${className}`} style={style} data-testid="phone-mockup">
      <div className="iphone-screen">
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </div>
  );
};

export default PhoneMockup;
