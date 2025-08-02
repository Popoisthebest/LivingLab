import React from "react";
import { Link } from "react-router-dom";
import "./Banner.css";
import bannerImg from "../assets/imgs/image 1.png";

function Banner({ onGoClick }) {
  return (
    <div className="banner-image-only banner-cover">
      <img src={bannerImg} alt="성심당 배너" className="banner-img-full" />
      <div className="banner-overlay" />
      <div className="banner-text">
        <div className="banner-sub">대전시 X 성심당</div>
        <div className="banner-title">
          <span className="banner-title-main">단팥대전</span>
        </div>
        <div className="banner-desc">은행동을 투어하고 빵받자!</div>
        <Link to="/stamp">
          <button className="banner-btn">
            바로가기 <span className="arrow">→</span>
          </button>
        </Link>
      </div>
      <div className="banner-indicator">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </div>
  );
}

export default Banner;
