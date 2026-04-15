// .fv__cta を FV の表示・非表示に連動させるスクリプト
document.addEventListener("DOMContentLoaded", () => {
  // ロード完了 → 出現アニメ開始
  document.documentElement.classList.add("is-loaded");

  const fvCta = document.querySelector(".fv__cta");
  const fv = document.querySelector(".fv");
  if (!fvCta || !fv) return;

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        // ファーストビュー内 → 表示
        fvCta.classList.remove("is-hide");
      } else {
        // ファーストビュー外 → 非表示
        fvCta.classList.add("is-hide");
      }
    },
    {
      threshold: 0,
      // 「FVがだいたいこのくらい消えたら非表示」を調整
      rootMargin: "-20% 0px 0px 0px",
    },
  );

  io.observe(fv);
});

// ハンバーガーメニューの開閉
document.addEventListener("DOMContentLoaded", () => {
  const tglBtn = document.querySelector(".header__tgl"); // ボタン
  const navTgl = document.getElementById("global-nav"); // スライドメニュー(nav)
  const html = document.documentElement; // スクロール固定用

  if (!tglBtn || !navTgl) return;

  const OPEN_CLASS = "is-open";

  // 開閉処理
  const toggleMenu = () => {
    const isOpenNow = navTgl.classList.toggle(OPEN_CLASS); // navに .is-open を付け外し

    // aria-expanded を更新（アクセシビリティ）
    tglBtn.setAttribute("aria-expanded", isOpenNow ? "true" : "false");

    // ボタンの見た目用（線を×にしたい場合など）
    tglBtn.classList.toggle(OPEN_CLASS, isOpenNow);

    // メニュー表示中は画面スクロールを止める
    html.classList.toggle("is-fixed", isOpenNow);
  };

  // ボタンクリックで開閉
  tglBtn.addEventListener("click", toggleMenu);

  // メニュー内のリンクをクリックしたら閉じる
  const navLinks = navTgl.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!navTgl.classList.contains(OPEN_CLASS)) return;
      navTgl.classList.remove(OPEN_CLASS);
      tglBtn.classList.remove(OPEN_CLASS);
      tglBtn.setAttribute("aria-expanded", "false");
      html.classList.remove("is-fixed");
    });
  });
});
