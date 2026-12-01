/* =====================================================================
 * 삼일정밀 홈페이지 설정
 * ---------------------------------------------------------------------
 * 회사 정보는 전부 아래 SITE 객체 한 곳에서 바꿉니다.
 * "[ ... 입력]" 처럼 대괄호로 시작하는 값은 아직 모르는 정보(자리표시)라
 * 페이지에 노란색으로 눈에 띄게 표시됩니다. 실제 값으로 바꾸면 사라집니다.
 * ===================================================================== */
const SITE = {
  companyName: "삼일정밀",
  slogan: "세 번의 정밀함, 한 번의 단순함",
  tagline: "샤프트·부싱·핀 같은 둥근 부품을 CNC 선반과 머시닝으로 한곳에서 깎습니다. 소량·다품종·급한 일도 받습니다.",
  area: "서울 중구 을지로",        // 첫 화면 맨 위 지역 표시 (검색용 지역 낱말은 index.html title·description 에도 있음)
  siteUrl: "https://jaewonjung6446.github.io/samil-sales-site/",   // 실제 주소로 올리면 바꾸기 (index.html canonical·og, sitemap.xml, robots.txt 도)

  // 2026-11-24 거래명세표 사진에서 읽은 값
  ceo: "정인철",
  bizNo: "104-04-10846",
  bizType: "제조 · 기계부품",       // 업태 · 종목
  founded: "[설립 연도 입력]",

  // 주소: 거래명세표 손글씨에서 읽은 값 — 확인 필요. 바꾸면 페이지·지도 링크·검색용 정보가 함께 바뀝니다.
  address: "서울 중구 창경궁로5가길 33",
  addressParts: { region: "서울특별시", locality: "중구", street: "창경궁로5가길 33" },  // 검색 엔진용(위 주소와 같이 고치기)
  phone: "[전화번호 입력]",          // 넣으면 '전화 상담'·'전화하기' 단추가 나타납니다
  fax: "[팩스번호 입력]",            // 모르면 그대로 — 대괄호 값인 줄은 화면에서 숨김
  email: "angles2752@naver.com",    // 견적 문의 메일이 이 주소로 갑니다
  hours: "[상담 시간 입력]",         // 예: "평일 08:30 ~ 17:30 (점심 12:00 ~ 13:00)"
  parking: "[주차 안내 입력]",
  privacyRetention: "1년",

  // Formspree 등 폼 서비스 주소. 비워 두면 메일 앱(mailto) 방식.
  // 예: "https://formspree.io/f/xxxxabcd"
  formEndpoint: "",

  /* -------------------------------------------------------------------
   * 사이트에 보이는 수치는 전부 여기 한 곳에서 바꿉니다.
   * ※ 2026-11-05 LLM 추정 — 실제 값 확인 필요 (aiTime 만 예외: 시험 부품 시뮬레이션 실측).
   *   소규모 CNC 외주가공 업체에 현실적인 능력·약속 수준으로 넣어 둔 값입니다.
   *   실적 통계(고객 수·준수율 등)는 일부러 넣지 않았습니다.
   *   value = 큰 숫자, unit = 단위, label = 설명 한 줄, inline = 문장 속에 쓸 때 모양(선택)
   *   값을 바꾸면 첫 화면·세 기둥·설비·견적 문의에 모두 반영됩니다. 항목을 빼려면 index.html 의 data-nums 에서도 지우세요.
   * ------------------------------------------------------------------- */
  numbers: {
    // 납기
    quoteReply:  { value: "1",      unit: "영업일 안", label: "견적·납기 답변", inline: "1영업일 안" },   // LLM 추정 — 실제 값 확인 필요
    standardLead:{ value: "7",      unit: "영업일",   label: "보통 납기 (단순한 부품 소량 기준)" },        // LLM 추정 — 실제 값 확인 필요
    rushLead:    { value: "2",      unit: "영업일부터", label: "급한 건 (협의)" },                    // LLM 추정 — 실제 값 확인 필요
    delayNotice: { value: "2",      unit: "일 전",    label: "늦어질 것 같으면 미리 연락" },          // LLM 추정(약속) — 실제 값 확인 필요
    // 정밀도
    asDrawn:     { value: "도면",   unit: "대로",    label: "치수와 모양은 도면 기준" },              // 숫자 아님 — 글자 칸
    roughness:   { value: "Ra 0.8", unit: "μm",      label: "표면 거칠기 (정삭 기준)" },              // LLM 추정 — 실제 값 확인 필요
    checks:      { value: "3",      unit: "번 확인",  label: "도면 검토·가상 가공·출하 전 측정" },        // 슬로건 '세 번의 정밀함' 과 같은 뜻
    // 가격
    minOrder:    { value: "1",      unit: "개부터",   label: "최소 주문 수량" },                       // LLM 추정 — 실제 값 확인 필요
    quoteFee:    { value: "0",      unit: "원",      label: "견적·도면 검토 비용", inline: "무료" },                   // LLM 추정 — 실제 값 확인 필요
    aiTime:      { value: "−30.9",  unit: "%",       label: "공정을 자동으로 다듬은 뒤 가공 시간 (시험 부품 10종)" }, // 시험 부품 시뮬레이션 실측 (18,790초 → 12,992초)
    // 설비 (2026-11-24: 가공 범위·최대 지름은 실제 사양을 몰라 화면에서 뺌. 확인되면 index.html 에 data-num-inline 으로 다시 넣기)
    millRange:   { value: "800×500", unit: "mm",     label: "밀링 가공 범위 (가로×세로)" },            // LLM 추정 — 화면에 안 씀
    latheDia:    { value: "Ø250",   unit: "mm",      label: "선반 최대 가공 지름" },                   // LLM 추정 — 화면에 안 씀
    materials:   { value: "5",      unit: "종 이상",  label: "탄소강·스테인리스·알루미늄·황동·플라스틱" }, // LLM 추정 — 실제 값 확인 필요
  },

  // 작업장 사진. 실제로 찍은 사진만 넣습니다(AI 그림 금지). 비어 있으면 '작업장' 구역이 통째로 숨겨집니다.
  //   예: { src: "assets/photo/shop1.jpg", caption: "선반 앞" }  — 가로 3:2 사진이 가장 잘 맞습니다.
  photos: [],

  // 설비 명판. 확실한 사양만 적습니다(비워 두면 안 보임). 줄을 더하거나 빼도 됩니다.
  //   kind = 종류, model = 모델, ctrl = 제어기, does = 하는 일, count = 대수(모르면 ""), photo = 실제 사진 경로(없으면 "")
  equipment: [
    { kind: "CNC 선반",   model: "두산 Lynx 220", ctrl: "화낙", does: "샤프트·부싱·핀 같은 둥근 부품", count: "", photo: "" },
    { kind: "머시닝센터", model: "두산 TC400",    ctrl: "화낙", does: "판·블록 부품, 선반 뒤 키홈·옆 구멍·탭", count: "", photo: "" },
    { kind: "측정",       model: "마이크로미터 · 버니어캘리퍼스", ctrl: "", does: "출하 전 치수 확인", count: "", photo: "" },
  ],
};

/* ===================================================================== */

document.documentElement.classList.add("js");

const isPlaceholder = (v) => typeof v === "string" && v.trim().startsWith("[");

function setText(el, value) {
  el.textContent = value;
  el.classList.toggle("placeholder", isPlaceholder(value));
}

/* 1) 설정값을 페이지에 채우기 */
function applySite() {
  document.querySelectorAll("[data-site]").forEach((el) => {
    const key = el.dataset.site;
    if (!(key in SITE)) return;
    const value = SITE[key];
    // data-hide-placeholder: 단추(전화 상담 등)는 값이 아직 없으면 숨기고, 단추 글자는 그대로 둠
    if (el.hasAttribute("data-hide-placeholder")) {
      el.hidden = isPlaceholder(value);
      if (!isPlaceholder(value) && el.dataset.siteHref === "tel") el.href = "tel:" + value.replace(/[^0-9+]/g, "");
      if (!isPlaceholder(value) && el.dataset.siteHref === "mailto") el.href = "mailto:" + value + "?subject=" + encodeURIComponent("[견적 문의] 도면 보냅니다");
      return;
    }
    setText(el, value);

    const hrefType = el.dataset.siteHref;
    if (hrefType && el.tagName === "A") {
      if (isPlaceholder(value)) {
        el.removeAttribute("href");
      } else if (hrefType === "tel") {
        el.href = "tel:" + value.replace(/[^0-9+]/g, "");
      } else if (hrefType === "mailto") {
        el.href = "mailto:" + value;
      }
    }
  });

  // 대괄호 값(모르는 정보)인 줄은 숨김: data-row="키"
  document.querySelectorAll("[data-row]").forEach((el) => {
    el.hidden = isPlaceholder(SITE[el.dataset.row]);
  });

  // 설비 카드
  const list = document.getElementById("machineList");
  if (list) {
    list.innerHTML = "";
    SITE.equipment.forEach((m) => {
      const li = document.createElement("li");
      li.className = m.ctrl ? "machine" : "machine machine-plain";   // 제어기가 없는 줄(측정 도구)은 명판 대신 한 줄로
      if (m.photo) {
        const img = document.createElement("img");
        img.src = m.photo; img.alt = m.model + " 사진"; img.loading = "lazy";
        li.appendChild(img);
      }
      const kind = document.createElement("p");
      kind.className = "machine-kind"; kind.textContent = m.kind;
      const h = document.createElement("h3");
      h.textContent = m.model;
      li.append(kind, h);
      const dl = document.createElement("dl");
      [["제어기", m.ctrl], ["하는 일", m.does], ["대수", m.count]].forEach(([k, v]) => {
        if (!v || isPlaceholder(v)) return;
        const dt = document.createElement("dt"); dt.textContent = k;
        const dd = document.createElement("dd"); dd.textContent = v;
        dl.append(dt, dd);
      });
      li.appendChild(dl);
      list.appendChild(li);
    });
  }

  // 작업장 사진: 있으면 구역을 보이고, 없으면 숨긴 채로 둠
  const shop = document.getElementById("shop");
  const photoList = document.getElementById("photoList");
  const photos = (SITE.photos || []).filter((p) => p && p.src);
  if (shop && photoList) {
    photoList.innerHTML = "";
    photos.forEach((p) => {
      const fig = document.createElement("figure");
      const img = document.createElement("img");
      img.src = p.src; img.alt = p.caption || "삼일정밀 작업장 사진"; img.loading = "lazy";
      fig.appendChild(img);
      if (p.caption) { const cap = document.createElement("figcaption"); cap.textContent = p.caption; fig.appendChild(cap); }
      photoList.appendChild(fig);
    });
    shop.hidden = photos.length === 0;
  }

  // 수치 묶음 (SITE.numbers) — <dl data-nums="키,키"> 와 <b data-num-inline="키">
  document.querySelectorAll("[data-nums]").forEach((dl) => {
    dl.innerHTML = "";
    dl.dataset.nums.split(",").map((k) => k.trim()).forEach((k) => {
      const n = SITE.numbers[k];
      if (!n) return;
      const item = document.createElement("div");
      item.className = "num";
      const dd = document.createElement("dd");
      dd.textContent = n.value;
      if (n.unit) {
        const small = document.createElement("small");
        small.textContent = n.unit;
        dd.appendChild(small);
      }
      const dt = document.createElement("dt");
      dt.textContent = n.label;
      item.append(dd, dt);
      dl.appendChild(item);
    });
  });
  document.querySelectorAll("[data-num-inline]").forEach((el) => {
    const n = SITE.numbers[el.dataset.numInline];
    if (n) el.textContent = n.inline || (n.value + n.unit);
  });
  document.querySelectorAll("[data-num-label]").forEach((el) => {
    const n = SITE.numbers[el.dataset.numLabel];
    if (n) el.textContent = n.label;
  });

  // 지도 링크
  const q = encodeURIComponent(isPlaceholder(SITE.address) ? SITE.companyName : SITE.address);
  const naver = document.getElementById("naverMap");
  const kakao = document.getElementById("kakaoMap");
  if (naver) naver.href = "https://map.naver.com/p/search/" + q;
  if (kakao) kakao.href = "https://map.kakao.com/?q=" + q;

  // 제목(title)은 검색용으로 index.html 에 직접 적어 둠 (여기서 바꾸지 않음)

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  addStructuredData();
}

/* 검색 엔진용 회사 정보 — LocalBusiness 구조화 데이터 (아직 모르는 값은 넣지 않음) */
function addStructuredData() {
  const known = (v) => v && !isPlaceholder(v);
  const url = SITE.siteUrl;
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": url + "#business",
    name: SITE.companyName,
    slogan: SITE.slogan,
    description: SITE.tagline,
    url,
    image: url + "assets/og-image.png",
    logo: url + "assets/logo/samil_symbol_dark.svg",
    areaServed: ["서울특별시", "대한민국"],
    knowsAbout: ["CNC 선반 가공", "머시닝센터 가공", "샤프트 가공", "부싱 가공", "핀 가공", "소량 다품종 가공", "시제품 가공"],
    makesOffer: {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "CNC 선반·머시닝 외주 가공", serviceType: "정밀 기계부품 가공" },
    },
  };
  if (known(SITE.bizNo)) data.taxID = SITE.bizNo;
  if (known(SITE.phone)) data.telephone = SITE.phone;
  if (known(SITE.fax)) data.faxNumber = SITE.fax;
  if (known(SITE.email)) data.email = SITE.email;
  if (known(SITE.address)) {
    const a = SITE.addressParts || {};
    data.address = {
      "@type": "PostalAddress",
      streetAddress: a.street || SITE.address,
      addressLocality: a.locality,
      addressRegion: a.region,
      addressCountry: "KR",
    };
  }
  if (known(SITE.founded)) data.foundingDate = SITE.founded;
  const tag = document.createElement("script");
  tag.type = "application/ld+json";
  tag.id = "ldBusiness";
  tag.textContent = JSON.stringify(data);
  document.head.appendChild(tag);
}

/* 2) 모바일 햄버거 메뉴 */
function setupNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 960) setOpen(false); });
}

/* 3) 스크롤: 헤더 그림자, 현재 메뉴 표시, 맨 위로 버튼, 나타나기 효과 */
function setupScroll() {
  const header = document.querySelector(".site-header");
  const toTop = document.getElementById("toTop");
  const links = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle("scrolled", y > 10);
    toTop && toTop.classList.toggle("show", y > 600);
    // 폰 아래 고정 단추: 첫 화면을 지나면 보이고, 견적 문의 칸에 오면 숨김
    const bar = document.getElementById("mobileBar");
    const contact = document.getElementById("contact");
    if (bar) {
      const atContact = contact && y + window.innerHeight > contact.offsetTop + 120;
      bar.classList.toggle("show", y > 400 && !atContact);
    }

    const pos = y + window.innerHeight * 0.5;   // 작업 창 공정 기준선과 같게
    let current = null;
    sections.forEach((s) => { if (s.offsetTop <= pos) current = s.id; });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current && !a.classList.contains("nav-cta")));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 스크롤하면 떠오르는 효과는 2026-12-01 도면 시트판에서 걷어냄
}

/* 4) 견적 문의 폼 */
const RULES = {
  fName: { test: (v) => v.trim().length >= 2, msg: "이름을 2자 이상 입력해 주세요." },
  fPhone: { test: (v) => /^[0-9+\-()\s]{8,}$/.test(v.trim()), msg: "연락처를 정확히 입력해 주세요. (예: 010-1234-5678)" },
  // 이메일은 선택: 비우면 통과, 적었으면 모양 확인
  fEmail: { test: (v) => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: "이메일 주소를 정확히 입력해 주세요." },
  fMsg: { test: (v) => v.trim().length >= 2, msg: "어떤 부품인지 짧게라도 적어 주세요." },
};

function validateForm(form) {
  let firstBad = null;
  const showErr = (id, msg) => {
    const el = form.querySelector(`#${id}`);
    const err = form.querySelector(`.err[data-for="${id}"]`);
    el.classList.toggle("invalid", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg || "";
    if (msg && !firstBad) firstBad = el;
  };

  Object.entries(RULES).forEach(([id, rule]) => {
    const el = form.querySelector(`#${id}`);
    showErr(id, rule.test(el.value) ? "" : rule.msg);
  });
  const agree = form.querySelector("#fAgree");
  showErr("fAgree", agree.checked ? "" : "개인정보 수집·이용에 동의해 주세요.");

  if (firstBad) firstBad.focus();
  return !firstBad;
}

function buildMailto(form) {
  const v = (id) => form.querySelector(`#${id}`).value.trim();
  const files = [...form.querySelector("#fFile").files].map((f) => f.name);
  const subject = `[견적 문의] ${v("fCompany") ? v("fCompany") + " " : ""}${v("fName")}`;
  const lines = [
    `이름: ${v("fName")}`,
    `회사: ${v("fCompany") || "-"}`,
    `연락처: ${v("fPhone")}`,
    `이메일: ${v("fEmail") || "-"}`,
    `재질: ${v("fMat") || "-"}`,
    `수량: ${v("fQty") || "-"}`,
    `납기(필요한 날): ${v("fDue") || "-"}`,
    "",
    "[부품 · 문의 내용]",
    v("fMsg"),
    "",
    files.length
      ? `[도면 파일] ${files.join(", ")}\n※ 위 파일을 이 메일에 꼭 붙여(첨부해) 보내 주세요.`
      : "※ 도면 파일이나 사진을 이 메일에 붙여(첨부해) 보내 주세요.",
    "",
    "개인정보 수집·이용 동의: 예",
  ];
  const to = isPlaceholder(SITE.email) ? "" : SITE.email;
  return `mailto:${encodeURIComponent(to).replace(/%40/g, "@")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

async function submitForm(form) {
  const status = document.getElementById("formStatus");
  status.classList.remove("error");
  // 의뢰서 도장: 다 적어서 넘어가면 찍힘 (메일 방식은 '작성 완료', 폼 서비스로 실제 받으면 '접수')
  const stamp = (word) => {
    const el = document.querySelector("#formStamp i");
    if (el) el.textContent = word;
    form.classList.remove("stamped"); void form.offsetWidth; form.classList.add("stamped");
  };

  // ----- 폼 서비스로 보내기 (Formspree 등: SITE.formEndpoint 가 있을 때) -----
  if (SITE.formEndpoint) {
    status.textContent = "보내는 중입니다…";
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(res.status);
      status.textContent = "문의를 받았습니다. 도면을 살펴보고 연락드리겠습니다.";
      form.reset();
      stamp("접수");
    } catch (e) {
      status.classList.add("error");
      status.textContent = "보내지 못했습니다. 전화나 메일로 문의해 주세요.";
    }
    return;
  }

  // ----- 기본: 메일 앱 열기 (mailto) -----
  const href = buildMailto(form);
  form.dataset.mailto = href;   // 확인용
  window.location.href = href;
  stamp("작성 완료");
  status.innerHTML = "";
  status.append("메일이 열립니다. 도면 파일을 그 메일에 붙여서 보내 주세요. ");
  const a = document.createElement("a");
  a.href = href;
  a.id = "mailtoLink";
  a.textContent = "메일 앱이 안 열리면 여기를 누르세요";
  a.style.textDecoration = "underline";
  status.append(a);
  if (isPlaceholder(SITE.email)) {
    status.classList.add("error");
    status.append(" (받는 메일 주소가 아직 설정되지 않았습니다)");
  }
}

function setupForm() {
  const form = document.getElementById("quoteForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      const status = document.getElementById("formStatus");
      status.classList.add("error");
      status.textContent = "필수 항목을 확인해 주세요.";
      delete form.dataset.mailto;
      form.classList.remove("stamped");
      return;
    }
    submitForm(form);
  });
  // 고른 파일 이름 보이기
  const file = form.querySelector("#fFile");
  const names = document.getElementById("fileNames");
  file.addEventListener("change", () => {
    const list = [...file.files].map((f) => f.name);
    names.textContent = list.length ? list.join(", ") : "고른 파일 없음";
  });
  // 입력하면 해당 칸 오류 지우기
  form.addEventListener("input", (e) => {
    const t = e.target;
    if (t.classList.contains("invalid")) {
      t.classList.remove("invalid");
      const err = form.querySelector(`.err[data-for="${t.id}"]`);
      if (err) err.textContent = "";
    }
  });
}

applySite();
setupNav();
setupScroll();
setupForm();

// ===== 2026-12-01 참고 사례 반영 =====
(function enhance() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 움직임을 줄여 달라는 설정이면 가상 가공 그림을 멈춘 그림으로 바꿈 (첫 화면 도면은 CSS 가 멈춤)
  if (reduce) document.querySelectorAll(".sim img[src$='.gif']").forEach((im) => { im.src = im.getAttribute("src").replace(/\.gif$/, ".webp"); });

  // 스크롤 진행 줄
  const bar = document.getElementById("scrollProgress");
  const qr = document.getElementById("quickRfq");
  const contact = document.getElementById("contact");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && max > 0) bar.style.transform = "scaleX(" + Math.min(1, window.scrollY / max) + ")";
    if (qr) {
      const atContact = contact && window.scrollY + window.innerHeight > contact.offsetTop + 120;
      qr.classList.toggle("show", window.scrollY > 700 && !atContact);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const form = document.getElementById("quoteForm");
  const goForm = (focusId) => {
    if (!contact) return;
    contact.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    setTimeout(() => {
      const el = document.getElementById(focusId);
      if (el) el.focus({ preventScroll: true });
      if (form && !reduce) { form.classList.remove("flash"); void form.offsetWidth; form.classList.add("flash"); }
    }, reduce ? 0 : 700);
  };

  // 해당되는 부품 줄 → 의뢰서 미리 채우기
  document.querySelectorAll("[data-prefill]").forEach((c) => {
    // 줄은 <a href="#contact"> 라서 키보드 Enter 도 click 으로 들어옵니다
    c.addEventListener("click", (e) => {
      e.preventDefault();
      const msg = document.getElementById("fMsg");
      if (msg) msg.value = c.dataset.prefill;
      goForm("fName");
    });
  });

  // 빠른 견적: 연락처·부품만 적으면 견적 칸에 넘김
  if (qr) {
    const open = document.getElementById("qrOpen");
    qr.classList.add("collapsed");
    open.addEventListener("click", () => { qr.classList.remove("collapsed"); open.setAttribute("aria-expanded", "true"); document.getElementById("qPhone").focus(); });
    qr.addEventListener("submit", (e) => {
      e.preventDefault();
      const ph = document.getElementById("qPhone").value.trim();
      const part = document.getElementById("qPart").value.trim();
      if (ph) document.getElementById("fPhone").value = ph;
      if (part) document.getElementById("fMsg").value = part;
      goForm(ph ? (part ? "fName" : "fMsg") : "fPhone");
    });
  }

  // 도면 파일 끌어다 놓기
  const pick = document.querySelector(".file-pick");
  const input = document.getElementById("fFile");
  if (pick && input) {
    ["dragenter", "dragover"].forEach((t) => pick.addEventListener(t, (e) => { e.preventDefault(); pick.classList.add("drag"); }));
    ["dragleave", "drop"].forEach((t) => pick.addEventListener(t, (e) => { e.preventDefault(); pick.classList.remove("drag"); }));
    pick.addEventListener("drop", (e) => {
      if (e.dataTransfer && e.dataTransfer.files.length) { input.files = e.dataTransfer.files; input.dispatchEvent(new Event("change")); }
    });
  }
})();

// ===== 2026-12-01 공정판: 스크롤하면 작업 창의 소재가 공정 순서대로 깎임 =====
// index.html 의 작업 창(#wpPanel) 그림은 기본이 '다 깎인 모습'입니다. 여기서 스크롤 위치에 맞춰
// 소재 → 도면 올리기 → 선반·머시닝 나누기 → 공구 길 → 깎기 → 치수 순으로 바꿉니다.
// 움직임 줄이기 설정이면 그림은 다 깎인 모습 그대로 두고 공정 이름만 바꿉니다.
(function workpiece() {
  const panel = document.getElementById("wpPanel");
  const strip = document.getElementById("wpStrip");
  if (!panel) return;
  const svg = panel.querySelector("svg");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 구역 → 공정. step = 아래 공정 칸(소재,10..50)에서 몇 번째인지
  const STAGES = [
    { id: "hero",      op: "소재",    name: "둥근 쇠막대",  step: 0, cap: "소재를 척에 물렸습니다. 아래로 내리면 공정 순서대로 깎입니다." },
    { id: "send",      op: "공정 10", name: "받기",         step: 1, cap: "받은 도면대로, 깎을 모양을 소재 위에 올립니다." },
    { id: "fit",       op: "공정 20", name: "검토 · 견적",  step: 2, cap: "어디를 선반으로, 어디를 머시닝으로 깎을지 나눠 보고 값과 납기를 답합니다." },
    { id: "sim",       op: "공정 30", name: "가상 가공",    step: 3, cap: "공구가 지나갈 길을 짜서 화면에서 먼저 깎아 봅니다." },
    { id: "equipment", op: "공정 40", name: "가공",         step: 4, cap: "선반으로 단을 깎고, 머시닝센터로 옮겨 키홈을 냅니다." },
    { id: "flow",      op: "공정 50", name: "측정 · 보냄",  step: 5, cap: "치수를 재서 확인한 뒤 보냅니다." },
    { id: "faq",       op: "완성",    name: "예시 부품",    step: 6, cap: "예시 부품은 여기까지입니다. 치수는 설명용입니다." },
    { id: "contact",   op: "다음",    name: "보내실 부품",  step: 6, cap: "다음 소재는 보내실 부품 차례입니다. 의뢰서를 적어 주세요." },
  ].map((s) => Object.assign(s, { el: document.getElementById(s.id) })).filter((s) => s.el);

  // 폰용 작은 그림: 작업 창 그림을 베껴 넣음 (자르기 틀 이름이 겹치지 않게 바꿈)
  let mini = null;
  if (strip) {
    mini = svg.cloneNode(true);
    mini.innerHTML = mini.innerHTML.replace(/wpA/g, "wpB");
    mini.setAttribute("viewBox", "0 50 400 200");
    mini.setAttribute("class", "wp-svg wp-mini");
    strip.querySelector(".wps-art").appendChild(mini);
  }
  const views = [svg, mini].filter(Boolean).map((root) => {
    const q = (c) => root.querySelector("." + c);
    return { chuck: q("wp-chuck"), stock: q("wp-stock"), outline: q("wp-outline"), outrect: q("wp-outrect"), cutrect: q("wp-cutrect"),
      slotrect: q("wp-slotrect"), call: q("wp-call"), path: q("wp-path"), pathrect: q("wp-pathrect"), vise: q("wp-vise"),
      lathe: q("wp-lathe"), chip: q("wp-chip"), mill: q("wp-mill"), dims: q("wp-dims") };
  });
  const texts = [panel, strip].filter(Boolean).map((root) => ({
    op: root.querySelector(".wp-op"), name: root.querySelector(".wp-name"), cap: root.querySelector(".wp-cap"),
    steps: [...root.querySelectorAll(".wp-steps li")],
  }));

  const clamp = (v) => Math.max(0, Math.min(1, v));
  const r1 = (v) => Math.round(v * 10) / 10;
  const STEP_Y = [125, 115, 105, 95];           // 지름마다 공구 날 높이 (오른쪽 끝부터 Ø20, Ø28, Ø36, Ø44)
  const STEP_AT = [0.25, 0.5833, 0.8333, 1];    // 오른쪽 끝에서 얼마나 깎았을 때 다음 단으로 넘어가는지

  function draw(s, t) {
    let chuck = 1, stock = 1, out = 0, outW = 0, call = 0, path = 0, pathT = 0, c = 0, m = 0, vise = 0, dims = 0, lathe = 0, mill = 0;
    if (s === 1) { out = 1; outW = clamp(t / 0.7); }
    else if (s === 2) { out = 1; outW = 1; call = clamp(t / 0.35); }
    else if (s === 3) { out = 1; outW = 1; call = 1 - clamp(t / 0.15); path = 1; pathT = clamp((t - 0.05) / 0.75); }
    else if (s === 4) {
      c = clamp(t / 0.55); out = c < 1 ? 1 : 0; path = 1 - clamp(t / 0.1); pathT = 1;
      lathe = t < 0.6 ? 1 : 0;
      const swap = clamp((t - 0.6) / 0.1);
      chuck = stock = 1 - swap; vise = swap;
      m = clamp((t - 0.72) / 0.23); mill = t > 0.7 && t < 0.97 ? 1 : 0;
    }
    else if (s === 5) { chuck = stock = 0; c = m = 1; vise = 1 - clamp(t / 0.15); dims = clamp((t - 0.1) / 0.3); }
    else if (s >= 6) { chuck = stock = 0; c = m = 1; dims = 1; }

    const seg = STEP_AT.findIndex((b) => c <= b);
    const toolX = r1(370 - 300 * c), toolY = STEP_Y[seg < 0 ? 3 : seg];
    views.forEach((v) => {
      v.chuck.style.opacity = chuck; v.stock.style.opacity = stock; v.vise.style.opacity = vise;
      v.outline.style.opacity = out; v.outrect.setAttribute("width", r1(308 * outW));
      v.call.style.opacity = call;
      v.path.style.opacity = path; v.pathrect.setAttribute("x", r1(390 - 326 * pathT)); v.pathrect.setAttribute("width", r1(326 * pathT));
      v.cutrect.setAttribute("x", r1(372 - 304 * c)); v.cutrect.setAttribute("width", r1(304 * c));
      v.slotrect.setAttribute("width", r1(50 * m));
      v.lathe.style.opacity = lathe; v.lathe.setAttribute("transform", "translate(" + toolX + " " + toolY + ")");
      v.chip.style.opacity = c > 0 && c < 1 ? 1 : 0;
      v.chip.setAttribute("transform", "rotate(" + Math.round((c * 2600) % 50 - 25) + ")");
      v.mill.style.opacity = mill; v.mill.setAttribute("transform", "translate(" + r1(226 + 38 * m) + " 122)");
      v.dims.style.opacity = dims;
    });
  }

  let lastStage = -1;
  function label(s) {
    if (s === lastStage) return;
    lastStage = s;
    let st = STAGES[s];
    // 움직임 줄이기: 그림이 다 깎인 모습이라 첫 화면 글도 거기에 맞춤
    if (reduce && s === 0) st = { op: "완성", name: "예시 부품", step: 6, cap: "소재를 받아 공정 순서대로 깎고, 재서 보냅니다. 아래 순서 그대로입니다." };
    texts.forEach((tx) => {
      if (tx.op) tx.op.textContent = st.op;
      if (tx.name) tx.name.textContent = st.name;
      if (tx.cap) tx.cap.textContent = st.cap;
      tx.steps.forEach((li, i) => { li.classList.toggle("on", i === st.step); li.classList.toggle("done", i < st.step || st.step > 5); });
    });
  }

  let lastKey = "";
  function update() {
    const vh = window.innerHeight;
    const anchor = vh * 0.5;
    const tops = STAGES.map((st) => st.el.getBoundingClientRect().top);
    let s = 0;
    for (let i = 0; i < tops.length; i++) if (tops[i] <= anchor) s = i;
    const end = s + 1 < tops.length ? tops[s + 1] : tops[s] + STAGES[s].el.offsetHeight;
    const t = clamp((anchor - tops[s]) / Math.max(1, end - tops[s]));
    label(s);
    if (!reduce) {
      const key = s + ":" + t.toFixed(3);
      if (key !== lastKey) { lastKey = key; draw(s, t); }
    }
    // 폰: 작업 창이 머리 위로 나가면 띠를 내리고, 의뢰서에 오면 치움
    if (strip) {
      const gone = panel.getBoundingClientRect().bottom < 70;
      const contact = document.getElementById("contact");
      const atForm = contact && contact.getBoundingClientRect().top < vh * 0.35;
      strip.classList.toggle("show", gone && !atForm);
    }
  }

  let queued = false;
  const onScroll = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; update(); }); };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
