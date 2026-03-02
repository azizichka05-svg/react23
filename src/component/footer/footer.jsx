import React from "react";
import "../footer/footer.css";
import Photo from "../../assets/photo.png";
import Photo2 from "..//../assets/photo3.png"
import Photo3 from "..//../assets/photo2.png"

function Footer() {
  return (
    <div className="footer">
      <img src={Photo} alt="footer" className="ph" />
      <img src={Photo2} alt="footer" className="ph2" />
      <img src={Photo3} alt="footer" className="ph3" />
    </div>
  );
}

export default Footer;

