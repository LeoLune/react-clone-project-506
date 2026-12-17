function LanguageSelect() {
  return (
    <button
      type="button"
      aria-expanded="false"
      className="flex h-full cursor-pointer items-center justify-center"
    >
      <span className="mr-1 text-[15px] leading-[1.4] tracking-base">
        <img
          src="/assets/icons/language20.svg"
          alt="언어선택아이콘"
          className="size-6"
        />
      </span>
      <span>한국어</span>
      <img
        src="/assets/icons/guide_chevron_dw24.svg"
        alt="다운 아이콘"
        className="size-4"
      />
    </button>
  );
}

export default LanguageSelect;
