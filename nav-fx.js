/* nav-fx.js: animasi GSAP untuk dock + floating bar.
   Muat SETELAH gsap dan app.js. Aman jika GSAP gagal dimuat (fallback tanpa animasi). */
(function () {
  "use strict";

  const TAB_INFO = {
    beranda: "Beranda · pilih mata pelajaran dan bab untuk mulai belajar",
    rangkuman: "Rangkuman · baca ringkasan bab atau latihan dengan flashcard",
    kuis: "Kuis · pilih bab, atur jumlah soal, lalu mulai",
    akun: "Akun · atur nama, tema, dan unduh riwayat belajarmu"
  };

  const hasGsap = () => typeof window.gsap !== "undefined";
  const reduced = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canAnimate = () => hasGsap() && !reduced();

  let dock = null;
  let indicator = null;
  let bar = null;
  let marquee = null;
  let track = null;
  let marqueeTween = null;
  let token = 0;
  let currentTab = "beranda";

  /* ---------- Indikator dock ---------- */
  function moveIndicator(tab, instant) {
    if (!dock || !indicator) return;
    const btn = dock.querySelector('.dock-btn[data-tab="' + tab + '"]');
    if (!btn) return;
    const props = { x: btn.offsetLeft, width: btn.offsetWidth };
    if (instant || !canAnimate()) {
      if (hasGsap()) window.gsap.set(indicator, props);
      else {
        indicator.style.transform = "translateX(" + props.x + "px)";
        indicator.style.width = props.width + "px";
      }
    } else {
      window.gsap.to(indicator, Object.assign({ duration: 0.4, ease: "power3.out", overwrite: true }, props));
    }
  }

  function popIcon(tab) {
    if (!canAnimate() || !dock) return;
    const icon = dock.querySelector('.dock-btn[data-tab="' + tab + '"] svg');
    if (icon) {
      window.gsap.fromTo(icon, { scale: 0.7 }, { scale: 1, duration: 0.45, ease: "back.out(2.4)", overwrite: true });
    }
  }

  /* ---------- Floating bar + marquee ---------- */
  function setStatus(text) {
    if (!track || !marquee) return;
    if (marqueeTween) {
      marqueeTween.kill();
      marqueeTween = null;
    }
    track.innerHTML = "";
    const first = document.createElement("span");
    first.textContent = text;
    track.appendChild(first);
    if (hasGsap()) window.gsap.set(track, { x: 0 });
    marquee.classList.remove("is-scrolling");

    const overflow = first.scrollWidth > marquee.clientWidth;
    if (!overflow || !canAnimate()) return;

    marquee.classList.add("is-scrolling");
    const copy = first.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    track.appendChild(copy);
    const distance = first.getBoundingClientRect().width;
    marqueeTween = window.gsap.to(track, {
      x: -distance,
      duration: distance / 40,
      ease: "none",
      repeat: -1,
      delay: 1.2
    });
  }

  function statusFor(tab) {
    if (tab === "rangkuman") {
      const sel = document.getElementById("pilih-bab-rangkuman");
      const opt = sel && sel.selectedOptions && sel.selectedOptions[0];
      if (opt && opt.textContent.trim()) return "Bab aktif: " + opt.textContent.trim();
    }
    return TAB_INFO[tab] || "tempatbelajarkitaSMP";
  }

  /* ---------- Transisi tab ---------- */
  function enterView(tab) {
    const view = document.getElementById("view-" + tab);
    if (!view || !canAnimate()) return;
    window.gsap.fromTo(
      view,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "opacity,transform", overwrite: true }
    );
  }

  function afterSwitch(tab) {
    currentTab = tab;
    moveIndicator(tab, false);
    popIcon(tab);
    setStatus(statusFor(tab));
    enterView(tab);
  }

  /* apply() = fungsi asli di app.js yang mengganti class is-active */
  function transition(tab, apply) {
    const myToken = ++token;
    const cur = document.querySelector(".view.is-active");
    const same = cur && cur.id === "view-" + tab;

    moveIndicator(tab, false);

    if (!canAnimate() || !cur || same) {
      apply();
      afterSwitch(tab);
      return;
    }

    window.gsap.killTweensOf(cur);
    window.gsap.to(cur, {
      opacity: 0,
      y: -10,
      duration: 0.14,
      ease: "power1.in",
      onComplete: function () {
        window.gsap.set(cur, { clearProps: "opacity,transform" });
        if (myToken !== token) return; // ada klik tab yang lebih baru
        apply();
        afterSwitch(tab);
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    dock = document.querySelector(".liquid-dock");
    bar = document.getElementById("float-bar");
    marquee = document.getElementById("float-bar-marquee");
    track = document.getElementById("float-bar-track");

    if (dock) {
      indicator = document.createElement("span");
      indicator.className = "dock-indicator";
      indicator.setAttribute("aria-hidden", "true");
      dock.insertBefore(indicator, dock.firstChild);
      dock.classList.add("nav-fx-ready");

      const active = dock.querySelector(".dock-btn.is-active");
      currentTab = (active && active.dataset.tab) || "beranda";
      moveIndicator(currentTab, true);
    }

    // tombol aksi cepat: buka pemindai lewat tombol yang sudah ada
    const action = document.getElementById("btn-float-aksi");
    if (action) {
      action.addEventListener("click", function () {
        const scan = document.getElementById("btn-buka-pindai");
        if (scan) scan.click();
      });
    }

    // perbarui teks saat bab rangkuman diganti
    const sel = document.getElementById("pilih-bab-rangkuman");
    if (sel) {
      sel.addEventListener("change", function () {
        if (currentTab === "rangkuman") setStatus(statusFor("rangkuman"));
      });
    }

    setStatus(statusFor(currentTab));

    if (canAnimate()) {
      if (bar) window.gsap.from(bar, { y: 30, opacity: 0, duration: 0.5, ease: "power3.out", delay: 0.15 });
      if (dock) window.gsap.from(dock, { opacity: 0, duration: 0.4, delay: 0.05 });
    }

    let rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        moveIndicator(currentTab, true);
        setStatus(statusFor(currentTab));
      }, 150);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { moveIndicator(currentTab, true); });
    }
  }

  window.NavFX = { transition: transition, setStatus: setStatus };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
