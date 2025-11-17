import React from "react";
import "../css/InfoBox.css";

const InfoBox = () => {
  return (
    <div className="info-wrapper">
      {/* 🔹 Background blue rectangle (new) */}
      <div className="blue-bg"></div>

      {/* 🔹 Purple InfoBox with text */}
      <div className="box">
        <div className="text">
          <br/>
          Vaid PR is a dynamic public relations agency dedicated to helping
          brands build their voice, elevate their presence, and leave a lasting
          impression. We believe PR isn’t just about publicity—it’s about
          creating authentic connections that inspire trust, loyalty, and growth.
        </div>
      </div>
    </div>
  );
};

export default InfoBox;
