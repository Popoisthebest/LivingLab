import React from "react";
import { Link } from "react-router-dom";
import "./DreamManPopupStore.css";
import sky from "../../assets/images/대전스카이로드.jpg";
import thumbnail from "../../assets/images/꿈돌이썸네일.png";
import backArrow from "../../assets/images/backArrow.svg";

function Sky() {
  return (
    <div className="dream-popup-bg">
      <img
        src={sky}
        alt="대전 스카이로드 배경"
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
              대전의 젊음과 청춘이 모이는 곳!
            </div>
            <div className="dream-popup-title">대전 스카이 로드</div>
          </div>
          <div className="dream-popup-detail">
            대전의 젊음을 상징하는 은행동의 중심에 있는 스카이 로드!
            <br />
            맛있는 것들도 많아서 방문객들 또한 많이 방문을 합니다.
            <br />
            여러분들도 한번 방문하셔서 대전의 젊음을 체험해 보는 것은 어떨까요?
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

export default Sky;
