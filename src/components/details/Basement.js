import React from "react";
import { Link } from "react-router-dom";
import "./DreamManPopupStore.css";
import basement from "../../assets/images/대전지하상가.jpg";
import thumbnail from "../../assets/images/꿈돌이썸네일.png";
import backArrow from "../../assets/images/backArrow.svg";

function Basement() {
  return (
    <div className="dream-popup-bg">
      <img
        src={basement}
        alt="대전 은행동 지하상가 배경"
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
              비 오는 날에도 걱정 없는 대전 쇼핑 명소!
            </div>
            <div className="dream-popup-title">대전 은행동 지하상가</div>
          </div>
          <div className="dream-popup-detail">
            트렌디한 패션 아이템부터 귀여운 소품까지 한가득!
            <br />
            날씨와 상관없이 언제든 쾌적하게 쇼핑할 수 있는 대전의 숨은 명소,
            은행동 지하상가!
            <br />
            지하도 따라 걷다 보면 시간 가는 줄 모르고 득템 완료!
            <br />
            가성비 넘치는 쇼핑의 즐거움을 느껴보세요!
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

export default Basement;
