// 7장 5절 - 히어로 슬라이드 한 장의 모양, 내용(slide)과 지금 활성화(isActive) 상태
// Figma 컴포넌트 HeroSlide 참고: 속성 title, subtitle, state(active/inactive) = isActive

import type { HeroSlideData } from "../../data/heroSlides";

type HeroSlideProps = {
  slide: HeroSlideData;
  isActive: boolean;
};

// 지금 카드에만 적용 shade
const shade =
  "bg-[linear-gradient(180deg,rgba(0,0,0,0)_20.32%,rgba(0,0,0,0.01)_26.35%,rgba(0,0,0,0.03)_32.38%,rgba(0,0,0,0.07)_38.41%,rgba(0,0,0,0.13)_44.44%,rgba(0,0,0,0.20)_50.46%,rgba(0,0,0,0.28)_56.49%,rgba(0,0,0,0.38)_62.52%,rgba(0,0,0,0.47)_68.55%,rgba(0,0,0,0.57)_74.58%,rgba(0,0,0,0.65)_80.61%,rgba(0,0,0,0.73)_86.64%,rgba(0,0,0,0.78)_92.67%,rgba(0,0,0,0.82)_98.7%,rgba(0,0,0,0.82)_100%)]";

// 글자가 나타나는 움직임: opacity 위치 0.6초, ease
const reveal = "transition-[opacity,translate] duration-600 ease-[ease]";

function HeroSlide({ slide, isActive }: HeroSlideProps) {
  return (
    <>
      <img src={slide.image} alt={slide.title} />
      {/* 지금 활성화 카드에만 그라데이션 */}
      <span
        className={`absolute inset-0 ${shade} ${isActive ? "block" : "hidden"}`}
      >
        {" "}
      </span>
      <a
        href="#"
        className="
      absolute bottom-12 left-12 z-5 w-157.5"
      >
        <strong
          className={`mt-10 line-clamp-2 text-display-lg whitespace-pre-line text-on-primary 
            ${reveal} ${isActive ? "transrate-x-0 backdrop-opacity-100 delay-100" : "translate-x-25 opacity-0"}`}
        >
          {slide.title}
        </strong>
        <em
          className={`block truncate pt-2.25 text-title-md leading-6 text-on-primary/75 not-italic
            ${reveal} ${isActive ? "translate-x-0 opacity-100 delay-200" : "translate-x-25 opacity-0"}`}
        >
          {slide.subtitle}
        </em>
        <span
          className={`mt-7.75 inline-flex h-8 items-center gap-0.75 rounded-sm border border-on-primary/50 px-4 text-body-sm leading-8 text-on-primary 
            ${reveal} ${isActive ? "translate-x-0 opacity-100 delay-300" : "translate-x-25 opacity-0"}`}
        >
          자세히 보기
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="size-4 -rotate-90"
          >
            <path
              d="M19 9L12 16L5 9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </a>
    </>
  );
}

export default HeroSlide;
