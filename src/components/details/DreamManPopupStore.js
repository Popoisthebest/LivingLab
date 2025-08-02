import React from "react";
import { Link } from "react-router-dom";
import "./DreamManPopupStore.css";
import dream from "../../assets/images/꿈돌이팝업.jpg";
import thumbnail from "../../assets/images/꿈돌이썸네일.png";
import backArrow from "../../assets/images/backArrow.svg";

function DreamManPopupStore() {
  return (
    <div className="dream-popup-bg">
      <img
        src={dream}
        alt="꿈돌이 팝업스토어 배경"
        className="dream-popup-bg-img"
      />
      <div className="dream-popup-bg-overlay">
        <Link to="/stamp">
          <button className="back-btn">
            <img src={backArrow} alt="뒤로가기" />
          </button>
        </Link>
        <div className="dream-popup-content">
          <div className="dream-popup-title-desc">
            <div className="dream-popup-desc">
              대전의 마스코트 꿈돌이와 함께 여행을!
            </div>
            <div className="dream-popup-title">꿈돌이 팝업 스토어</div>
          </div>
          <div className="dream-popup-detail">
            대전의 명실상부한 마스코트, 꿈돌이!
            <br />
            꿈돌이의 팝업스토어가 대전에서는 상시 개장?!
            <br />
            꿈돌이 팝업스토어로 가서 귀여운 꿈돌이도 보고
            <br />
            QR찍고 빵도 받자!
          </div>
          <div className="dream-popup-image-section">
            <img
              className="dream-popup-image"
              src={thumbnail}
              alt="꿈돌이 팝업스토어 내부"
            />
          </div>
          <Link to="/qr">
            <button className="dream-popup-qr-btn">QR 코드 찍기</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DreamManPopupStore;
