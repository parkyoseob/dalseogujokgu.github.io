// Default fallback data (used automatically when GOOGLE_SHEET_ID is empty or offline)
const DEFAULT_CLUBS = [
  { num: "01", name: "불새족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["일반부", "초보 환영"], contact: "협회 오픈채팅 경유" },
  { num: "02", name: "성서족구단", status: "확인중", area: "성서산업단지 체육시설(확인)", schedule: "주말 오전 / 평일 저녁(확인)", tags: ["성서권", "초보 환영", "일반부"], contact: "협회 오픈채팅 경유" },
  { num: "03", name: "캐논족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["일반부", "장년부"], contact: "협회 오픈채팅 경유" },
  { num: "04", name: "대화족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["일반부", "화합"], contact: "협회 오픈채팅 경유" },
  { num: "05", name: "신성족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["일반부", "장년부"], contact: "협회 오픈채팅 경유" },
  { num: "06", name: "위너족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["청년·일반", "초보 환영"], contact: "협회 오픈채팅 경유" },
  { num: "07", name: "달서족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["일반부", "장년·시니어"], contact: "협회 오픈채팅 경유" },
  { num: "08", name: "쉬메릭족구단", status: "활동중", area: "성서체육공원 인근(확인)", schedule: "정기 운동 (문의 연결)", tags: ["성서권", "초보 환영", "청년·일반"], contact: "협회 오픈채팅 경유" },
  { num: "09", name: "참수리족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["장년·시니어", "친목"], contact: "협회 오픈채팅 경유" },
  { num: "10", name: "유천족구단", status: "확인중", area: "유천동·월배권(확인)", schedule: "설문 취합 후 업데이트", tags: ["월배권", "초보 환영"], contact: "협회 오픈채팅 경유" },
  { num: "11", name: "챔프족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["일반부", "대회 출전"], contact: "협회 오픈채팅 경유" },
  { num: "12", name: "달구벌족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["장년·시니어", "화합"], contact: "협회 오픈채팅 경유" },
  { num: "13", name: "뉴스마일족구단", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["초보 환영", "친목"], contact: "협회 오픈채팅 경유" },
  { num: "14", name: "한울족구단 (추가확인)", status: "확인중", area: "달서구(구장 확인중)", schedule: "설문 취합 후 업데이트", tags: ["성서권", "일반부"], contact: "협회 오픈채팅 경유" },
];

const DEFAULT_TOURNAMENTS = [
  {
    month: "3~4월",
    year: "2027 예정",
    title: "제O회 달서구청장기 생활체육 족구대회",
    place: "성서산업단지 체육시설 축구장 (성서체육공원)",
    host: "주최: 달서구체육회 · 달서구청 / 주관: 달서구족구협회",
    badges: ["관내 일반부", "초청부", "40·50대부", "시니어부"],
    detail: "달서구를 대표하는 상반기 최대 생활체육 족구대회입니다. 공식 요강 및 접수 일정은 대회 D-30에 공식 카페와 본 페이지에 동시 공지됩니다."
  },
  {
    month: "5~6월",
    year: "2027 예정",
    title: "제O회 대구광역시 달서구협회장기 족구대회",
    place: "성서산업단지 체육시설 축구장",
    host: "주최·주관: 대구광역시 달서구족구협회 / 후원: 달서구체육회·달서구의회",
    badges: ["협회장기", "부서별 토너먼트", "결승 쇼츠 촬영"],
    detail: "소속 클럽 화합과 지역 동호인 교류를 위한 달서구족구협회 대표 주관 대회입니다. 현장 사진 및 결승 하이라이트가 협회 공식 채널에 업로드됩니다."
  },
  {
    month: "7월",
    year: "2027 예정",
    title: "전국 청소년 족구대회 (공동주관 연계)",
    place: "성서체육공원 축구장",
    host: "주최: 대한민국족구협회 / 공동주관: 대구시·달서구족구협회",
    badges: ["청소년 육성", "전국 규모", "언론 보도"],
    detail: "미래 족구 인재 발굴과 청소년 생활체육 저변 확대를 위한 전국 단위 청소년 족구 축제입니다."
  },
  {
    month: "9~10월",
    year: "2027 예정",
    title: "달서구체육회장배(쉬메릭) & 시니어·여성 족구대회",
    place: "성서산업단지 체육시설 축구장",
    host: "주최: 달서구체육회 / 주관: 달서구족구협회",
    badges: ["가을 메인대회", "시니어부", "여성부 활성화"],
    detail: "가을 시즌을 장식하는 달서구체육회장배 및 시니어·여성부 생활체육 족구대회입니다."
  }
];

let CLUBS = [...DEFAULT_CLUBS];
let TOURNAMENTS = [...DEFAULT_TOURNAMENTS];
let currentFilter = "all";
let currentQuery = "";

const clubGrid = document.getElementById("clubGrid");
const clubCountText = document.getElementById("clubCountText");
const clubSearch = document.getElementById("clubSearch");
const clubFilters = document.getElementById("clubFilters");
const tournamentList = document.getElementById("tournamentList");

// ------------------------------------------------------------
// Google Sheets Public CSV Loader (Zero API Key, Free Forever)
// ------------------------------------------------------------
function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell.trim());
        cell = "";
      } else if (ch === "\n") {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = "";
      } else if (ch !== "\r") {
        cell += ch;
      }
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    rows.push(row);
  }
  return rows.filter((r) => r.some((v) => v !== ""));
}

async function fetchSheetRows(sheetId, sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const csv = await res.text();
  const parsed = parseCSV(csv);
  if (parsed.length < 2) return [];
  const headers = parsed[0];
  return parsed.slice(1).map((vals) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h.trim()] = (vals[idx] || "").trim();
    });
    return obj;
  });
}

function deriveCategories(club) {
  const text = `${club.area} ${club.tags.join(" ")}`.toLowerCase();
  const cats = [];
  if (text.includes("초보") || text.includes("입문") || text.includes("여성")) cats.push("beginner");
  if (text.includes("청년") || text.includes("일반") || text.includes("대회")) cats.push("youth");
  if (text.includes("시니어") || text.includes("장년") || text.includes("50대")) cats.push("senior");
  if (text.includes("성서") || text.includes("갈산") || text.includes("이곡") || text.includes("신당")) cats.push("seongseo");
  return cats;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function applyExternalLinks(links) {
  const setExtLink = (id, url, arrowId, arrowText) => {
    if (!url || !url.startsWith("http")) return;
    const el = document.getElementById(id);
    if (!el) return;
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    if (arrowId) {
      const arrowEl = document.getElementById(arrowId);
      if (arrowEl) arrowEl.textContent = arrowText;
    }
  };
  setExtLink("linkCafe", links.CAFE_MAIN);
  setExtLink("linkYoutube", links.YOUTUBE);
  setExtLink("linkInstagram", links.INSTAGRAM, "linkInstagramArrow", "바로가기 ↗");
  setExtLink("linkKakao", links.KAKAO_OPENCHAT, "linkKakaoArrow", "오픈채팅 ↗");
}

async function loadFromGoogleSheets() {
  const cfg = window.SITE_CONFIG || {};
  applyExternalLinks(cfg.LINKS || {});

  const sheetId = (cfg.GOOGLE_SHEET_ID || "").trim();
  const badge = document.getElementById("dataModeBadge");
  const topNotice = document.getElementById("topStripNotice");

  if (!sheetId) {
    renderClubs();
    renderTournaments();
    return;
  }

  try {
    const sheets = cfg.SHEETS || { CLUBS: "클럽목록", TOURNAMENTS: "대회일정", SETTINGS: "공지설정" };
    const [clubRows, tourRows, settingRows] = await Promise.all([
      fetchSheetRows(sheetId, sheets.CLUBS).catch(() => []),
      fetchSheetRows(sheetId, sheets.TOURNAMENTS).catch(() => []),
      fetchSheetRows(sheetId, sheets.SETTINGS).catch(() => []),
    ]);

    if (clubRows.length > 0) {
      CLUBS = clubRows
        .filter((r) => r["클럽명"])
        .map((r, i) => ({
          num: r["번호"] || String(i + 1).padStart(2, "0"),
          name: r["클럽명"],
          status: r["활동상태"] || "확인중",
          area: r["구장명"] || "달서구(확인중)",
          schedule: r["운동일정"] || "문의 시 안내",
          tags: (r["태그"] || "일반부").split(",").map((s) => s.trim()).filter(Boolean),
          contact: r["문의처"] || "협회 오픈채팅 경유",
        }));
    }

    if (tourRows.length > 0) {
      TOURNAMENTS = tourRows
        .filter((r) => r["대회명"])
        .map((r) => ({
          month: r["시기"] || "미정",
          year: r["연도"] || "2027",
          title: r["대회명"],
          place: r["장소"] || "성서산업단지 체육시설 축구장",
          host: r["주최주관"] || "대구광역시 달서구족구협회",
          badges: (r["배지"] || "정기대회").split(",").map((s) => s.trim()).filter(Boolean),
          detail: r["상세안내"] || "자세한 대회 요강은 공식 Daum 카페 공지를 확인해 주세요.",
        }));
    }

    if (settingRows.length > 0) {
      const map = {};
      settingRows.forEach((r) => {
        if (r["항목"]) map[r["항목"]] = r["값"] || "";
      });
      if (map["최신안내"]) {
        document.getElementById("heroNoticeText").textContent = map["최신안내"];
      }
      if (map["상단공지"]) {
        topNotice.textContent = map["상단공지"];
      }
      applyExternalLinks({
        CAFE_MAIN: map["다음카페_주소"] || cfg.LINKS.CAFE_MAIN,
        YOUTUBE: map["유튜브_주소"] || cfg.LINKS.YOUTUBE,
        INSTAGRAM: map["인스타그램_주소"] || cfg.LINKS.INSTAGRAM,
        KAKAO_OPENCHAT: map["오픈채팅_주소"] || cfg.LINKS.KAKAO_OPENCHAT,
      });
    }

    if (badge) {
      badge.textContent = "LIVE SHEET ✓";
      badge.style.background = "#0ea57a";
    }
    if (topNotice && !settingRows.some((r) => r["항목"] === "상단공지" && r["값"])) {
      topNotice.innerHTML = "<strong>대구광역시 달서구족구협회 공식 홍보 허브</strong> — 구글 시트 실시간 데이터가 자동 반영되고 있습니다.";
    }
  } catch (err) {
    console.warn("Google Sheet sync fallback to default sample:", err);
  }

  renderClubs();
  renderTournaments();
}

// ------------------------------------------------------------
// Render Functions
// ------------------------------------------------------------
function renderClubs() {
  const q = currentQuery.trim().toLowerCase();
  const filtered = CLUBS.filter((c) => {
    const cats = deriveCategories(c);
    const matchFilter = currentFilter === "all" || cats.includes(currentFilter);
    const haystack = `${c.name} ${c.area} ${c.schedule} ${c.tags.join(" ")}`.toLowerCase();
    const matchQuery = !q || haystack.includes(q);
    return matchFilter && matchQuery;
  });

  clubCountText.textContent = `총 ${filtered.length}개 클럽 표시 중`;

  if (filtered.length === 0) {
    clubGrid.innerHTML = `<div class="club-card" style="grid-column:1/-1;text-align:center;padding:36px;">
      <p style="color:#64748b;">조건에 맞는 클럽이 없습니다. 검색어를 바꾸거나 하단 <strong>입문 매칭 문의</strong>를 남겨주시면 인근 클럽을 직접 연결해 드립니다.</p>
    </div>`;
    return;
  }

  clubGrid.innerHTML = filtered.map((c) => {
    const isActive = c.status === "활동중" || c.status === "정상활동";
    return `
      <article class="club-card">
        <div>
          <div class="club-top">
            <span class="club-num">CLUB ${escapeHtml(c.num)}</span>
            <span class="club-status ${isActive ? "status-active" : "status-check"}">${isActive ? "활동 확인" : escapeHtml(c.status)}</span>
          </div>
          <h3>${escapeHtml(c.name)}</h3>
          <ul class="club-meta" style="margin-top:10px;">
            <li><span>구장</span>${escapeHtml(c.area)}</li>
            <li><span>일정</span>${escapeHtml(c.schedule)}</li>
            ${c.contact ? `<li><span>문의</span>${escapeHtml(c.contact)}</li>` : ""}
          </ul>
          <div class="club-tags" style="margin-top:12px;">
            ${c.tags.map((t) => `<span class="tag-chip">#${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <button type="button" class="club-btn" data-club="${escapeHtml(c.name)}">이 클럽 가입·체험 문의</button>
      </article>
    `;
  }).join("");
}

function renderTournaments() {
  tournamentList.innerHTML = TOURNAMENTS.map((t, idx) => `
    <article class="t-item">
      <div class="t-date">
        <strong>${escapeHtml(t.month)}</strong>
        <small>${escapeHtml(t.year)}</small>
      </div>
      <div class="t-info">
        <h3>${escapeHtml(t.title)}</h3>
        <p>📍 ${escapeHtml(t.place)} &nbsp;|&nbsp; ${escapeHtml(t.host)}</p>
        <div class="t-badges">
          ${t.badges.map((b) => `<span class="t-badge">${escapeHtml(b)}</span>`).join("")}
        </div>
      </div>
      <div>
        <button type="button" class="btn btn-primary btn-sm" data-tidx="${idx}">대회 안내 보기</button>
      </div>
    </article>
  `).join("");
}

// Club Filter & Search
clubSearch.addEventListener("input", (e) => {
  currentQuery = e.target.value;
  renderClubs();
});

clubFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  clubFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderClubs();
});

// Club card -> Jump to join form with club pre-filled
clubGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".club-btn");
  if (!btn) return;
  document.getElementById("fClub").value = btn.dataset.club;
  document.getElementById("join").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("fName").focus(), 450);
});

// Join Form -> Generate formatted copyable text
const joinForm = document.getElementById("joinForm");
const generatedBox = document.getElementById("generatedBox");
const generatedText = document.getElementById("generatedText");
const copyBtn = document.getElementById("copyBtn");

joinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const area = document.getElementById("fArea").value.trim();
  const time = document.getElementById("fTime").value;
  const level = document.getElementById("fLevel").value;
  const club = document.getElementById("fClub").value.trim() || "거주지 인근 추천 희망";
  const contact = document.getElementById("fContact").value.trim() || "(댓글 또는 오픈채팅으로 회신 요청)";

  const text = `[달서구족구협회 신규 입문 · 클럽 가입 문의]
- 성함/닉네임: ${name}
- 거주 동네: ${area}
- 희망 운동 시간: ${time}
- 족구 경험: ${level}
- 관심 클럽: ${club}
- 회신 연락처/카톡: ${contact}

안녕하세요! 달서구족구협회 홍보 페이지를 보고 문의드립니다. 조건에 맞는 소속 클럽 안내 부탁드립니다.`;

  generatedText.textContent = text;
  generatedBox.hidden = false;
  copyBtn.textContent = "📋 복사하기";
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(generatedText.textContent);
    copyBtn.textContent = "✓ 복사 완료!";
  } catch {
    copyBtn.textContent = "직접 드래그해 복사해 주세요";
  }
});

// Modal logic
const infoModal = document.getElementById("infoModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

function openModal(title, html) {
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  infoModal.hidden = false;
}

tournamentList.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-tidx]");
  if (!btn) return;
  const t = TOURNAMENTS[Number(btn.dataset.tidx)];
  openModal(t.title, `
    <p><strong>일정:</strong> ${escapeHtml(t.year)} (${escapeHtml(t.month)})</p>
    <p style="margin-top:6px;"><strong>장소:</strong> ${escapeHtml(t.place)}</p>
    <p style="margin-top:6px;"><strong>주최/주관:</strong> ${escapeHtml(t.host)}</p>
    <p style="margin-top:12px;line-height:1.65;">${escapeHtml(t.detail)}</p>
    <p style="margin-top:14px;padding:12px;background:#f1f5f9;border-radius:8px;font-size:13px;">
      ※ 초상권 안내: 대회 중 촬영된 사진·영상은 협회 공식 채널 및 지역 언론 보도에 활용될 수 있습니다.
    </p>
  `);
});

document.getElementById("openSponsorModal").addEventListener("click", () => {
  openModal("달서구족구협회 공식 후원사 노출 패키지 (안)", `
    <p>성서산업단지 및 달서구 지역 기업·소상공인과의 상생 후원을 운영합니다.</p>
    <table class="modal-table">
      <thead>
        <tr><th>등급</th><th>현장 노출</th><th>온라인 · 미디어 노출</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Gold (타이틀)</strong></td>
          <td>본부석·시상식 백월 대형 로고, 현수막 2~3개, 홍보부스</td>
          <td>카페/웹 상단 배너(연간), 유튜브 인트로/자막, 보도자료 표기</td>
        </tr>
        <tr>
          <td><strong>Silver (공식)</strong></td>
          <td>시상식 백월 중형 로고, 현수막 1~2개</td>
          <td>카페/웹 사이드 배너(6개월), 카드뉴스 엔딩 크레딧</td>
        </tr>
        <tr>
          <td><strong>Bronze (협찬)</strong></td>
          <td>코트 현수막 1개 또는 시상품·음료 협찬 표기</td>
          <td>결과 공지 감사 표기 및 현장 노출 사진 전달</td>
        </tr>
      </tbody>
    </table>
    <p style="margin-top:12px;font-size:13px;color:#64748b;">※ 모든 후원사에는 대회 종료 D+7 이내 현장 노출 사진 및 언론 기사 링크가 담긴 「후원 결과 리포트」를 제공합니다.</p>
  `);
});

closeModal.addEventListener("click", () => (infoModal.hidden = true));
infoModal.addEventListener("click", (e) => {
  if (e.target === infoModal) infoModal.hidden = true;
});

// Mobile Nav Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNav = document.getElementById("mainNav");
mobileMenuBtn.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(open));
});
mainNav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") mainNav.classList.remove("open");
});

// Initialize (loads Google Sheet automatically if GOOGLE_SHEET_ID is set)
loadFromGoogleSheets();
