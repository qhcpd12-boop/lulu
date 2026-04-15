import React from 'react';
import './Landing.css';

// Import local assets
import imgHero from './assets/hero_sketch_1776163409087.png';
import imgLookbookW from './assets/lookbook_w.jpg';
import imgLookbookM from './assets/lookbook_m.jpg';
import imgSketch1 from './assets/sk_daily_1776163507067.png';
import imgSketch2 from './assets/sk_gf_1776163524163.png';
import imgSketch3 from './assets/sk_bf_1776163538119.png';
import imgSketch4 from './assets/sk_classic_1776163551775.png';
// 하단 남성 스케치 이미지는 기존 스케치 에셋 중 하나로 매핑했습니다. 필요에 따라 변경하실 수 있습니다.
import imgSketchBottom from './assets/sk_classic_1776163551775.png';

const Landing = () => {
    return (
        <div className="landing-wrapper">
            <header>
                <div className="logo">MALL</div>
                <nav className="center-nav">브랜드 철학</nav>
                <nav className="right-nav">
                    <a href="#">내 페이지</a>
                    <a href="#">장바구니</a>
                    <a href="#">검색</a>
                </nav>
            </header>

            <section>
                <span className="section-num">① 히어로 섹션</span>
                <div className="hero-container">
                    <div className="hero-title">우아함의 재해석,<br />여친룩 & 데일리룩</div>
                    <div className="hero-img">
                        <img src={imgHero} alt="메인 일러스트" />
                    </div>
                    <div className="hero-title">클래식의 정석,<br />남친룩 & 데일리룩</div>
                </div>

                <div className="french-title">LES CODES DE L'ÉLÉGANCE.</div>
                <p style={{ fontSize: '13px', color: '#666' }}>현대적인 클래식의 영원한 예술을 탐구합니다.</p>
            </section>

            <section>
                <span className="section-num">② 남/여 착장 큐레이션</span>
                <div className="curation-container">
                    <div className="curation-item">
                        <img src={imgLookbookW} alt="여성 착장" />
                        <p className="item-label">여친룩 | 데일리룩</p>
                    </div>
                    <div className="curation-item">
                        <img src={imgLookbookM} alt="남성 착장" />
                        <p className="item-label">남친룩 | 데일리룩</p>
                    </div>
                </div>
            </section>

            <section>
                <span className="section-num">③ 카테고리 카드</span>
                <div className="category-grid">
                    <div className="category-card">
                        <div className="sketch-box"><img src={imgSketch1} alt="card1" /></div>
                        <span className="card-title">데일리룩: 일상의 편안함을 담은 자연스러운 스냅샷 스타일.</span>
                    </div>
                    <div className="category-card">
                        <div className="sketch-box"><img src={imgSketch2} alt="card2" /></div>
                        <span className="card-title">여친룩: '데이트' 테마의 드레시하고 깔끔한 정면 전신 컷.</span>
                    </div>
                    <div className="category-card">
                        <div className="sketch-box"><img src={imgSketch3} alt="card3" /></div>
                        <span className="card-title">남친룩: '데이트' 테마의 깔끔한 전신 컷.</span>
                    </div>
                    <div className="category-card">
                        <div className="sketch-box"><img src={imgSketch4} alt="card4" /></div>
                        <span className="card-title">클래식: Timeless한 매력을 담은 클래식 컷.</span>
                    </div>
                </div>

                <div style={{ marginTop: '50px', width: '200px', display: 'inline-block' }}>
                    <img src={imgSketchBottom} alt="하단 스케치" style={{ width: '100%' }} />
                </div>
            </section>
        </div>
    );
};

export default Landing;
