import React from 'react';
import './Signup.css';

const Signup = () => {
  return (
    <div className="signup-page-wrapper">
      <div className="signup-container">
        
        {/* Left Banner Section */}
        <div className="signup-banner">
          <div className="banner-content">
            <div className="banner-logo">
              <div className="logo-icon">
                <div className="logo-inner"></div>
              </div>
              <span className="logo-text">오즈청첩장</span>
            </div>
            
            <h1 className="banner-headline">
              당신의 특별한 날을<br />
              함께 만들어 갈게요
            </h1>
            
            <p className="banner-desc">
              가입하고 3분 만에 나만의 모바일 청첩장을 완성하세요.<br />
              전문 업체 가격의 1/10로 프리미엄 품질을 경험합니다.
            </p>
            
            <ul className="banner-features">
              <li>
                <span className="emoji-icon">🎨</span>
                10가지 이상 프리미엄 디자인 템플릿 무료 미리보기
              </li>
              <li>
                <span className="emoji-icon">📦</span>
                예식 후 사진·방명록·음성 메시지 전체 다운로드
              </li>
              <li>
                <span className="emoji-icon">💳</span>
                9,900원부터 시작하는 합리적인 요금제
              </li>
              <li>
                <span className="emoji-icon">⏱️</span>
                평균 3분이면 완성! 초간단 제작 과정
              </li>
              <li>
                <span className="emoji-icon">🔒</span>
                안전한 개인정보 보호 및 SSL 보안 적용
              </li>
            </ul>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="signup-form-section">
          <div className="signup-form-wrapper">
            <h2 className="signup-title">회원가입</h2>
            <p className="signup-subtitle">
              이미 계정이 있으시면 <a href="/login" className="link-highlight">로그인</a>하세요
            </p>

            <div className="social-login-group">
              <button type="button" className="social-btn kakao">
                <span className="social-icon-box">K</span>
                <span className="social-text">카카오톡으로 시작하기</span>
              </button>
              <button type="button" className="social-btn naver">
                <span className="social-icon-box">N</span>
                <span className="social-text">네이버로 시작하기</span>
              </button>
              <button type="button" className="social-btn google">
                <span className="social-icon-box">G</span>
                <span className="social-text">구글로 시작하기</span>
              </button>
              <button type="button" className="social-btn apple">
                <span className="social-icon-box">A</span>
                <span className="social-text">Apple로 시작하기</span>
              </button>
            </div>

            <div className="divider">
              <span className="divider-line"></span>
              <span className="divider-text">또는 이메일로 가입</span>
              <span className="divider-line"></span>
            </div>

            <form className="signup-form" onSubmit={(e) => e.preventDefault()}>
              <div className="split-row">
                <div className="form-group">
                  <label>이름(성함)</label>
                  <input type="text" placeholder="홍길동" />
                </div>
                <div className="form-group">
                  <label>연락처</label>
                  <input type="tel" placeholder="010-0000-0000" />
                </div>
              </div>

              <div className="form-group">
                <label>이메일</label>
                <input type="email" placeholder="example@email.com" />
              </div>

              <div className="form-group">
                <label>비밀번호</label>
                <input type="password" placeholder="8자 이상, 영문+숫자 조합" />
              </div>

              <div className="form-group">
                <label>비밀번호 확인</label>
                <input type="password" placeholder="비밀번호를 다시 입력하세요" />
              </div>

              <div className="terms-group">
                <label className="checkbox-label terms-all">
                  <input type="checkbox" />
                  <span className="checkbox-text">전체 동의</span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span className="checkbox-text">
                    <a href="/terms" className="link-underline">이용약관</a> 동의 (필수)
                  </span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span className="checkbox-text">
                    <a href="/privacy" className="link-underline">개인정보 수집·이용</a> 동의 (필수)
                  </span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span className="checkbox-text">마케팅 정보 수신 동의 (선택)</span>
                </label>
              </div>

              <button type="submit" className="submit-btn">가입하기</button>
            </form>

            <p className="signup-footer">
              이미 계정이 있으신가요? <a href="/login" className="link-highlight">로그인하기</a>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Signup;
