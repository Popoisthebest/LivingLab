import React from "react";
import { Link } from "react-router-dom";
import "./DreamManPopupStore.css";
import market from "../../assets/images/대전중앙시장.png";
import thumbnail from "../../assets/images/꿈돌이썸네일.png";
import backArrow from "../../assets/images/backArrow.svg";

function Market() {
  return (
    <div className="dream-popup-bg">
      <img
        src={market}
        alt="대전 중앙시장 배경"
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
              대전의 전통과 정겨움을 한자리에서!
            </div>
            <div className="dream-popup-title">대전 중앙시장</div>
          </div>
          <div className="dream-popup-detail">
            대전의 오랜 역사와 함께한 전통시장, 중앙시장!
            <br />
            다양한 먹거리부터 생활용품까지 없는 게 없는 이곳!
            <br />
            시장 골목골목을 걸으며 대전의 정을 느껴보세요.
            <br />
            맛있는 시장 음식도 먹고, 추억도 쌓아가는 시간 어떠세요?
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

export default Market;
