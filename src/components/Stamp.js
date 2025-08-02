import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Stamp.css";
import dreamImg from "../assets/images/꿈돌이.png";
import skyImg from "../assets/images/스카이로드.jpg";
import marketImg from "../assets/images/중앙시장.jpg";
import basementImg from "../assets/images/지하상가.jpg";
import stampImg from "../assets/images/stamp.png";

function Stamp() {
  const [stamps, setStamps] = useState({
    dream: false,
    sky: false,
    market: false,
    basement: false,
  });

  useEffect(() => {
    // localStorage에서 도장 정보 불러오기
    const saved = JSON.parse(localStorage.getItem("stamps") || "{}");
    setStamps({
      dream: !!saved.dream,
      sky: !!saved.sky,
      market: !!saved.market,
      basement: !!saved.basement,
    });
  }, []);

  return (
    <div className="stamp">
      <div className="map-section">{/* 지도 영역(회색 박스)만 남김 */}</div>
      <div className="stamp-section">
        <div className="stamp-card-section">
          <div className="stamp-card">
            <img
              src={dreamImg}
              alt="꿈돌이 팝업 스토어"
              className="stamp-card-bg"
            />
            <div className="stamp-card-text">
              <div className="stamp-card-desc">
                대전의 마스코트 꿈돌이와 함께 여행을!
              </div>
              <div className="stamp-card-title">꿈돌이 팝업 스토어</div>
            </div>
          </div>
          <Link to="/dream" className="stamp-card-arrow">
            {stamps.dream ? (
              <img src={stampImg} alt="스탬프" />
            ) : (
              <span>→</span>
            )}
          </Link>
        </div>

        <div className="stamp-card-section">
          <div className="stamp-card">
            <img src={skyImg} alt="대전 스카이로드" className="stamp-card-bg" />
            <div className="stamp-card-text">
              <div className="stamp-card-desc">
                대전의 젊음과 청춘이 모이는 곳!
              </div>
              <div className="stamp-card-title">대전 스카이로드</div>
            </div>
          </div>
          <Link to="/sky" className="stamp-card-arrow">
            {stamps.sky ? <img src={stampImg} alt="스탬프" /> : <span>→</span>}
          </Link>
        </div>

        <div className="stamp-card-section">
          <div className="stamp-card">
            <img
              src={marketImg}
              alt="대전 중앙시장"
              className="stamp-card-bg"
            />
            <div className="stamp-card-text">
              <div className="stamp-card-desc">
                대전의 멋과 문화가 공존하는 곳!
              </div>
              <div className="stamp-card-title">대전 중앙시장</div>
            </div>
          </div>
          <Link to="/market" className="stamp-card-arrow">
            {stamps.market ? (
              <img src={stampImg} alt="스탬프" />
            ) : (
              <span>→</span>
            )}
          </Link>
        </div>

        <div className="stamp-card-section">
          <div className="stamp-card">
            <img
              src={basementImg}
              alt="대전 은행동 지하상가"
              className="stamp-card-bg"
            />
            <div className="stamp-card-text">
              <div className="stamp-card-desc">
                패션의 변화가, 쇼핑의 중심지!
              </div>
              <div className="stamp-card-title">대전 은행동 지하상가</div>
            </div>
          </div>
          <Link to="/basement" className="stamp-card-arrow">
            {stamps.basement ? (
              <img src={stampImg} alt="스탬프" />
            ) : (
              <span>→</span>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Stamp;
