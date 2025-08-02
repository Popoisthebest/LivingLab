import React from "react";
import { Link } from "react-router-dom";
import "./MainPage.css";
import Banner from "./Banner";
import bankImg from "../assets/imgs/은행동.png";
import past from "../assets/imgs/성심당 과거.png";

function MainPaege() {
  return (
    <div className="mobile-container">
      <nav className="nav-bar nav-bar-icons-only">
        <div className="nav-icons">
          <span role="img" aria-label="user">
            👤
          </span>
        </div>
      </nav>
      <Banner />
      {/* 은행동 소개 */}
      <section className="section bank-section bank-section-custom">
        <div className="bank-section-left">
          <div className="section-title">
            오랜 시간, 대전의 중심을 지켜온 거리
          </div>
          <div className="section-strong">— 은행동</div>
          <div className="section-desc">
            대전 철도 개발과 함께 성장한 은행동은 오랜 시간 도심의
            중심지였습니다. 일제강점기부터 금융과 상업의 중심지로 변영하며
            대전의 근대사를 품고 있습니다.
            <br />
            <br />
            으능정이 거리와 스카이로드 등으로 지금도 문화와 쇼핑의 중심 역할을
            이어가고 있죠. 과거와 현재가 공존하는 은행동은 대전의 시간을 담은
            살아 있는 거리입니다.
          </div>
        </div>
        <div className="bank-section-right">
          <img className="bank-section-img" src={bankImg} alt="은행동" />
        </div>
      </section>
      {/* 성심당 소개 */}
      <section className="section bank-section-custom">
        <div className="bank-section-left">
          <div className="section-title">명산상부한 대전의 대표 관광지!</div>
          <div className="section-strong">— 성심당</div>
          <div className="section-desc">
            1956년 작은 제과점으로 시작한 성심당은 대전의 맛과 정서를 대표하는
            관광명소입니다. 대전시민뿐만 아니라 방문객들에게도 독특하고 매력
            있는 간식과 사랑을 받고 있죠.
            <br />
            <br />
            “평온한 하루를 나눌 수 있는 성심 어때, 맛깔로운 맛과 따뜻한 공간을
            선물합니다.” 성심당은 대전을 여행하는 이들의 필수 방문지이자 지역의
            자부심입니다.
          </div>
        </div>
        <div className="bank-section-right">
          <img className="bank-section-img" src={past} alt="성심당" />
        </div>
      </section>
      {/* 마지막 안내 섹션 */}
      <section className="section highlight-section">
        <div className="highlight-title-1">은행동을 누비고</div>
        <div className="highlight-title-2">성심당을 맛보다!</div>
        <div className="highlight-desc">
          대전의 중심, 은행동 골목골목을 느끼며 감성을 채우고 친구와의 추억,
          성심당의 따뜻함으로 하루를 마무리해보세요.
          <br />
          도심 속 여행, 은행동에서 특별한 시간을 만나게 됩니다.
        </div>
        <Link to="/stamp">
          <button className="highlight-btn">
            은행동 누비고 빵먹으러 GO Go! →
          </button>
        </Link>
      </section>
    </div>
  );
}

export default MainPaege;
