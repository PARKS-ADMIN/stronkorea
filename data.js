/* ════════════════════════════════════════════════════════════════
   ★★★  스트론 홈페이지 데이터 파일  ★★★

   이 파일만 수정하면 홈페이지의 [메인화면 사진] / [사업분야 사진] / [회사소개 사진] /
   [연혁] / [설비현황] / [제품 갤러리]가 자동으로 바뀝니다.
   코드를 몰라도 아래 규칙만 지키면 됩니다.

   ── 수정 규칙 ──────────────────────────────────────────────
   1. 글자는 반드시 따옴표 " " 안에만 쓰세요.
   2. 항목 하나가 { } 한 덩어리입니다. 덩어리 끝에는 쉼표(,)를 붙입니다.
   3. 한 줄을 통째로 복사해서 붙여넣고 내용만 바꾸는 게 가장 안전합니다.
   4. 사진을 바꾸려면 img 폴더에 사진을 넣고 파일명을 맞춰 쓰세요.
      (예: "img/새사진.jpg")
   ──────────────────────────────────────────────────────────
════════════════════════════════════════════════════════════════ */

const SITE_DATA = {

  /* ────────────────────────────────────────────
     [0] 메인화면 배경 사진 (자동으로 넘어가며 나옵니다)
     이 목록의 사진만 바꾸면 메인화면 배경이 바로 바뀝니다.
     사진은 3장이 기본이지만, 줄을 추가/삭제해서 몇 장이든 가능합니다.
     ──────────────────────────────────────────── */
  heroSlides: [
    { img: "img/spark.jpg", alt: "레이저 절단 작업" },
    { img: "img/sign.jpg", alt: "프레스 금형" },
    { img: "img/DJI_0030.jpg", alt: "프레스 금형2" },
    { img: "img/FACTORY.jpg", alt: "스트론 공장 전경" },
  ],

  /* ────────────────────────────────────────────
     [0-1] 사업분야 카드 사진 (금형사업부 / 레이저사업부)
     ──────────────────────────────────────────── */
  business: [
    { key: "mold",  img: "img/hero.jpg" },
    { key: "laser", img: "img/laser3.jpg" },
  ],

  /* ────────────────────────────────────────────
     [0-2] 회사소개 대표 사진
     ──────────────────────────────────────────── */
  photos: {
    about: "img/FACTORY.jpg",
  },


  /* ────────────────────────────────────────────
     [1] 연혁  (최신 항목을 위에 추가하면 됩니다)
     형식:  { date: "연도.월", text: "내용" },
     ──────────────────────────────────────────── */
  history: [
    { date: "2025.02", text: "금형 빌드업 공법 및 장비 도입" },
    { date: "2021.01", text: "특허등록 (제 10-2144287호)" },
    { date: "2020.02", text: "조달청 등록" },
    { date: "2020.01", text: "기업부설연구소 설립" },
    { date: "2019.09", text: "상표 등록" },
    { date: "2019.08", text: "자가공장 확장이전 (현 위치) · 연구개발전담부서 설립 · 벤처인증 획득 · 소재부품전문기업 확인" },
    { date: "2019.04", text: "고속 MCT 가공기 도입 (DOOSAN BM-1530m)" },
    { date: "2019.03", text: "청년창업사관학교 지원기업 선정" },
    { date: "2019.02", text: "MCT 가공기 도입 (OKUMA MCV-A)" },
    { date: "2018.12", text: "파이버 레이저 가공기 자체 개발" },
    { date: "2018.11", text: "특허 획득 (제10-1388006호)" },
    { date: "2016.11", text: "청년창업지원 기업 선정 (중소기업진흥공단)" },
    { date: "2016.10", text: "CO₂ 레이저 가공기 도입" },
    { date: "2016.09", text: "스트론 설립" },
  ],

  /* ────────────────────────────────────────────
     [2] 주요 설비  (사진 + 상세 스펙이 있는 대표 장비)
     specs 안의 [ "항목", "값" ] 줄을 추가/삭제하면 됩니다.
     ──────────────────────────────────────────── */
  equipmentMain: [
    {
      name: "DOOSAN BM-1530m",
      sub: "고속 MCT 가공기 · 2019년식",
      img: "img/MCT2.jpg",
      specs: [
        ["최대 RPM", "12,000"],
        ["X축 STROKE", "3,000mm"],
        ["Y축 통과폭", "1,700mm"],
        ["테이블", "3,000 × 1,350mm"],
        ["NC 시스템", "FANUC 31i"],
      ],
    },
    {
      name: "STRON-L3015",
      sub: "자체 개발 Fiber 레이저 · 2018년식",
      img: "img/LASER1.jpg",
      specs: [
        ["레이저 출력", "1kW"],
        ["테이블", "3,000 × 1,500mm"],
        ["가공능력 (SS)", "12t"],
        ["가공능력 (SUS)", "3t"],
        ["위치결정정도", "0.010 / 500mm"],
      ],
    },
    {
      name: "OKUMA MCV-20A",
      sub: "MCT 가공기",
      img: "img/MCV-A.jpg",
      specs: [
        ["최대 RPM", "3,600"],
        ["X축 STROKE", "3,000mm"],
        ["Y축 통과폭", "2,050mm"],
        ["테이블", "3,100 × 1,500mm"],
        ["NC 시스템", "OSP-5020M"],
      ],
    },
    {
      name: "DAEWOO D-130E",
      sub: "수평 보링기",
      img: "img/BORING.jpg",
      specs: [
        ["스핀들 직경", "Ø130"],
        ["X축 STROKE", "1,800mm"],
        ["Y축 STROKE", "1,550mm"],
        ["테이블", "1,422 × 1,625mm"],
        ["가능 중량", "7,000kg"],
      ],
    },
  ],

  /* ────────────────────────────────────────────
     [3] 보조 설비  (사진 + 이름만 있는 장비)
     ──────────────────────────────────────────── */
  equipmentEtc: [
    { name: "3차원 측정기 (HEXAGON)", img: "img/cmm.jpg" },
    { name: "선반", img: "img/LATHE.jpg" },
    { name: "연마기", img: "img/GRINDER.jpg" },
    { name: "절단기", img: "img/CUTTER.jpg" },
    { name: "절곡기", img: "img/BENDER.jpg" },
    { name: "레디알", img: "img/radial.jpg" },
  ],

  /* ────────────────────────────────────────────
     [4] 제품 갤러리
     cat 값:  "mold" = 금형사업부  /  "laser" = 레이저사업부
     name 은 자유롭게 바꾸세요. (예: "DOOR INR", "TRUNK LID")
     ──────────────────────────────────────────── */
  products: [
    { img: "img/PRESSDIE1.jpg",  cat: "mold",  name: "프레스 금형 01" },
    { img: "img/PRESSDIE2.jpg",  cat: "mold",  name: "프레스 금형 02" },
    { img: "img/PRESSDIE3.jpg",  cat: "mold",  name: "프레스 금형 03" },
    { img: "img/PRESSDIE4.jpg",  cat: "mold",  name: "프레스 금형 04" },
    { img: "img/PRESSDIE5.jpg",  cat: "mold",  name: "프레스 금형 05" },
    { img: "img/PRESSDIE6.jpg",  cat: "mold",  name: "프레스 금형 06" },
    { img: "img/PRESSDIE7.jpg",  cat: "mold",  name: "프레스 금형 07" },
    { img: "img/PRESSDIE8.jpg",  cat: "mold",  name: "프레스 금형 08" },
    { img: "img/PRESSDIE9.jpg",  cat: "mold",  name: "프레스 금형 09" },
    { img: "img/PRESSDIE10.jpg",  cat: "mold",  name: "프레스 금형 10" },
    { img: "img/PRESSDIE11.jpg",  cat: "mold",  name: "프레스 금형 11" },
    { img: "img/PRESSDIE12.jpg",  cat: "mold",  name: "프레스 금형 12" },
    { img: "img/laser01.jpg", cat: "laser", name: "레이저 절단·절곡품 01" },
    { img: "img/laser02.jpg", cat: "laser", name: "레이저 절단·절곡품 02" },
    { img: "img/laser03.jpg", cat: "laser", name: "레이저 절단·절곡품 03" },
    { img: "img/laser04.jpg", cat: "laser", name: "레이저 절단·절곡품 04" },
    { img: "img/laser05.jpg", cat: "laser", name: "레이저 절단·절곡품 05" },
    { img: "img/laser06.jpg", cat: "laser", name: "레이저 절단·절곡품 06" },
    { img: "img/laser07.jpg", cat: "laser", name: "레이저 절단·절곡품 07" },
    { img: "img/laser08.jpg", cat: "laser", name: "레이저 절단·절곡품 08" },
    { img: "img/laser09.jpg", cat: "laser", name: "레이저 절단·절곡품 09" },
    { img: "img/laser10.jpg", cat: "laser", name: "레이저 절단·절곡품 10" },
    { img: "img/laser11.jpg", cat: "laser", name: "레이저 절단·절곡품 11" },
    { img: "img/laser12.jpg", cat: "laser", name: "레이저 절단·절곡품 12" },
    { img: "img/laser13.jpg", cat: "laser", name: "레이저 절단·절곡품 13" },
    { img: "img/laser14.jpg", cat: "laser", name: "레이저 절단·절곡품 14" },
    { img: "img/laser15.jpg", cat: "laser", name: "레이저 절단·절곡품 15" },
  ],

};
