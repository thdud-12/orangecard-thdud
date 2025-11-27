console.clear();

AOS.init();

const html = document.querySelector("html");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileSideMenu = document.getElementById("mobile-side-menu");
const mobileCloseBtn = document.getElementById("mobile-close-btn");
const menuItems = document.querySelectorAll(".menu-box .menu-item");
const wrap = document.querySelector(".wrap");
const stopBtn = document.getElementById("stop-btn");
const playBtn = document.getElementById("play-btn");
const currentSlideText = document.getElementById("current-slide");
const totalSlidesText = document.getElementById("total-slides");
const totalSlides = 4;
const segments = document.querySelectorAll(".play-bar .bar .progress-segment");
const swiperPc = document.querySelector("#swiper");
const swiperMo = document.querySelector(".mobile-swiper-wrap .swiper");
const button = document.getElementById("dropdownButton");
const menu = document.getElementById("dropdownMenu");
const items = document.querySelectorAll(".dropdown-item");

let isHoveringMenu = false;
let currentIndex = 0;
let pcSwiper;
let mobileSwiper;

// 메가메뉴 구현 함수 시작
function showAllSubMenus() {
menuItems.forEach((menu) => {
  const subMenu = menu.querySelector(".list-nav-sub");
  if (subMenu) {
    subMenu.classList.add("active");
  }
});
wrap.classList.add("active");
}

// 모든 서브 메뉴를 숨기는 함수
function hideAllSubMenus() {
menuItems.forEach((item) => {
  const subMenu = item.querySelector(".list-nav-sub");
  if (subMenu) {
    subMenu.classList.remove("active");
  }
});
wrap.classList.remove("active");
}

// 마우스 호버되고 나가고
menuItems.forEach((item) => {
item.addEventListener("mouseenter", () => {
  isHoveringMenu = true;
  showAllSubMenus();
});
item.addEventListener("mouseleave", () => {
  isHoveringMenu = false;
  if (!wrap.matches(":hover")) {
    hideAllSubMenus();
  }
});
});

// 마우스 호버되고 나가고
wrap.addEventListener("mouseenter", () => {
if (isHoveringMenu) {
  showAllSubMenus();
}
});

wrap.addEventListener("mouseleave", () => {
hideAllSubMenus();
});
// 메가메뉴 구현 끝

// 클릭했을 때 사이드바 나타남 구현
function mobileSideMenuInit() {
mobileMenuBtn.addEventListener("click", function () {
  mobileSideMenuShow();
});

mobileCloseBtn.addEventListener("click", function () {
  mobileSideMenuHide();
});
}

mobileSideMenuInit();

function mobileSideMenuShow() {
html.classList.add("overflow-hidden");
mobileSideMenu.classList.add("active");
mobileMenuBtn.classList.add("hidden");
}

function mobileSideMenuHide() {
html.classList.remove("overflow-hidden");
mobileSideMenu.classList.remove("active");
mobileMenuBtn.classList.remove("hidden");
}
// 클릭했을 때 사이드바 구현 끝

$(window).scroll(function () {
let $scrollTop = $(this).scrollTop();

let $topBar = $(".top-bar");

if ($scrollTop > 0) {
  $topBar.addClass("active");
} else {
  $topBar.removeClass("active");
}
});

//프로그레스 바 너비 영역
function updateProgressBar() {
// 모든 세그먼트 초기화 및 활성화 처리
segments.forEach((segment, index) => {
  if (index <= currentIndex) {
    segment.classList.add("active");
  } else {
    segment.classList.remove("active");
  }
});

console.log(
  `슬라이드 ${currentIndex + 1} - 활성 세그먼트: ${currentIndex + 1}개`
);

// 슬라이드 번호 업데이트
if (currentSlideText) {
  currentSlideText.textContent = currentIndex + 1;
}
}

// stop-btn , play-btn 토글
function toggleButtons() {
if (!stopBtn || !playBtn) return;
stopBtn.classList.toggle("hidden");
playBtn.classList.toggle("active");
}

function initPCSwiper() {
pcSwiper = new Swiper("#swiper", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  // 		페이지 넘버 index
  on: {
    init: function () {
      console.log("PC Swiper 초기화 완료");
      currentIndex = this.realIndex;
      updateProgressBar();
    },
    slideChange: function () {
      currentIndex = this.realIndex;
      updateProgressBar();
    },
  },
});
}

function initMobileSwiper() {
mobileSwiper = new Swiper(".mobile-swiper-wrap .swiper", {
  slidesPerView: 1.2,
  spaceBetween: 15,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  on: {
    init: function () {
      console.log("Mobile Swiper 초기화 완료");
      currentIndex = this.realIndex;
      updateProgressBar();
    },
    slideChange: function () {
      currentIndex = this.realIndex;
      updateProgressBar();
    },
  },
});
}

if (stopBtn && playBtn) {
stopBtn.addEventListener("click", () => {
  console.log("정지 버튼 클릭");
  if (window.innerWidth >= 768 && pcSwiper) {
    pcSwiper.autoplay.stop();
  } else if (window.innerWidth < 768 && mobileSwiper) {
    mobileSwiper.autoplay.stop();
  }
  toggleButtons();
});

playBtn.addEventListener("click", () => {
  console.log("재생 버튼 클릭");
  if (window.innerWidth >= 768 && pcSwiper) {
    pcSwiper.autoplay.start();
  } else if (window.innerWidth < 768 && mobileSwiper) {
    mobileSwiper.autoplay.start();
  }
  toggleButtons();
});
}

function handleResize() {
const width = window.innerWidth;
console.log(`화면 크기: ${width}px`);

if (width >= 768) {
  // PC 버전
  console.log("PC 모드 활성화");
  if (mobileSwiper) {
    mobileSwiper.destroy(true, true);
    mobileSwiper = null;
  }
  if (!pcSwiper) {
    initPCSwiper();
  }
} else {
  // 모바일 버전
  console.log("모바일 모드 활성화");
  if (pcSwiper) {
    pcSwiper.destroy(true, true);
    pcSwiper = null;
  }
  if (!mobileSwiper) {
    initMobileSwiper();
  }
}
}

document.addEventListener("DOMContentLoaded", () => {
console.log("DOM 로드 완료");

// 총 슬라이드 수 표시
if (totalSlidesText) {
  totalSlidesText.textContent = totalSlides;
}

// 초기 실행
handleResize();

// 리사이즈 이벤트 (디바운스 적용)
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    handleResize();
  }, 250);
});
});
// debounce => 효율과 성능 최적화를 위해
// 목적: 리사이즈 중 수백 번 실행되는 것 방지

window.addEventListener("beforeunload", () => {
if (pcSwiper) pcSwiper.destroy(true, true);
if (mobileSwiper) mobileSwiper.destroy(true, true);
});

// 드롭다운 토글
button.addEventListener("click", function (e) {
e.stopPropagation();
button.classList.toggle("active");
menu.classList.toggle("active");
});

// 아이템 선택 - 수정된 부분
items.forEach((item) => {
item.addEventListener("click", function (e) {
  e.stopPropagation();

  // 선택된 텍스트를 버튼에 표시 (선택사항)
  const selectedText = this.textContent.trim();
  const buttonText = button.querySelector("span") || button;
  if (buttonText.tagName === "SPAN") {
    buttonText.textContent = selectedText;
  }

  // 드롭다운 닫기
  button.classList.remove("active");
  menu.classList.remove("active");
});
});

// 외부 클릭시 닫기
document.addEventListener("click", function () {
button.classList.remove("active");
menu.classList.remove("active");
});

// 드롭다운 메뉴 내부 클릭시 이벤트 전파 방지
menu.addEventListener("click", function (e) {
e.stopPropagation();
});
