/*
 * ============================================================
 *  영칼로리포케 주방 체험 — 설정 파일
 *  이미지 경로 · 좌표 · 크기 · 회전값 · 조리 밸런스를 이곳에서 수정합니다.
 *  좌표는 모두 1080 × 1920 세로(모바일) 무대 기준(px)입니다.
 * ============================================================
 */
window.CONFIG = {
  stage: { width: 1080, height: 1920 },

  /* ---------- 이미지 경로 ----------
   * null 로 두면 임시 그래픽(CSS/Canvas)으로 대체됩니다.
   * 실제 이미지를 넣으면 자동으로 교체됩니다.                        */
  images: {
    bgKitchen: "img/bg/kitchen.jpg",   // 포케 제조 · 픽업대 · 결과 배경
    bgStove: "img/bg/stove.jpg",       // 조리 화면 배경(가스레인지 포함)
    bowl: "img/bowl.webp",             // 기본 야채가 담긴 포케 그릇
    tongs: "img/tongs.webp",           // 스테인리스 집게
    trash: "img/trash.webp",           // 쓰레기통(위에서 본 모습)
    wokBody: "img/wok-body.webp",      // 웍 몸통
    wokHandle: "img/wok-handle.webp",  // 웍 손잡이
    meatPlate: "img/meat-plate.webp",  // 조리된 고기를 옮기는 접시
    logo: "img/logo.webp",
    tray: null,                        // 서빙 트레이 전체 이미지(없으면 CSS/Canvas 트레이 + 아래 용지)
    trayPaper: "img/tray-paper.webp",  // 트레이에 깔리는 용지(이 이미지 비율로 트레이 크기가 정해짐)
    btnComplete: "img/btn/complete.webp", // 포케 완성하기(클로슈)
    btnReset: "img/btn/reset.webp",       // 그릇 비우기(다시 하기)
    btnRestart: "img/btn/restart.webp",   // 결과 화면: 다시 만들기
    btnSave: "img/btn/save.webp",         // 이미지 저장하기
    btnShare: "img/btn/share.webp",       // 포케 자랑하기
    btnHonor: "img/btn/honor.webp",       // 명예의 포케 전당
  },

  /* ---------- 포케 제조 화면 ---------- */
  // 세로 배치: 위 = 안내 메모 · 영수증 / 가운데 = 그릇 · 고기 접시 / 아래 = 식재료 스테이션 / 맨 아래 = 비우기 · 쓰레기통 · 완성
  build: {
    // cols: 카테고리별 한 줄 칸 수(탄수화물 · 단백질은 한 줄에 나란히, 야채 · 토핑은 아래 줄)
    station: { x: 32, y: 1000, width: 1016, binSize: 108, gap: 8, cols: { base: 2, protein: 6, veggie: 8 } },
    bowl: { x: 340, y: 560, size: 640, dropRadius: 0.39, placeRadius: 0.33 },
    memo: { x: 28, y: 22, width: 600 },
    printer: { x: 664, y: 14, width: 400, maxLines: 480 },
    plate: { x: 850, y: 860, size: 220 },
    trash: { x: 270, y: 1790, size: 190 },   // 다시 하기 버튼 오른쪽
    complete: { x: 920, y: 1785, width: 210 },
    reset: { x: 40, y: 1690, width: 118 },
    tongs: { width: 300, tipX: 0.1, tipY: 0.8, hingeX: 0.96, hingeY: 0.08, angle: -18 },
    dropRotateRange: 28,     // 담을 때 회전 변화 폭(±deg)
  },

  /* ---------- 조리 화면 ---------- */
  cook: {
    burner: { x: 540, y: 920 }, // 배경(stove.jpg)의 화구 위치에 맞춤
    wokWidth: 660,           // 웍 몸통 표시 폭
    wokBaseAngle: -40,       // 손잡이 방향(deg)
    wokTravel: 110,          // 웍이 흔들릴 수 있는 최대 거리(px)
    innerRadius: 0.39,       // 고기가 움직일 수 있는 웍 내부 반경(웍 폭 대비)
    pieces: 6,               // 웍 안 고기 조각 수
    pieceSize: 140,
    gauge: { x: 810, y: 70, height: 520 },
    ticket: { x: 40, y: 52 },
    doneBtn: { right: 40, y: 1765 }, // 오른쪽 끝에서 40px — 조리 취소와 좌우 대칭, 같은 높이
    cancelBtn: { x: 40, y: 1765 },
    // 진행률 계산
    rawMax: 35,              // 0~35 덜 익음
    burntMin: 90,            // 90~100 바삭함(탄 상태)
    pointsPerPx: 0.017,      // 손잡이 이동 1px 당 진행률
    jitterPx: 1.6,           // 이보다 작은 움직임은 무시
    maxStepPx: 48,           // 한 번의 이벤트에서 인정하는 최대 이동량
    reversalBonus: 1.3,      // 방향 전환 시 보너스
    minStrokePx: 38,         // 방향 전환으로 인정할 최소 스트로크
    maxPerSecond: 13,        // 초당 최대 진행률(과도한 흔들기 방지)
  },

  /* ---------- 사이드 / 결과 ---------- */
  trayInset: 0.028,          // 트레이 테두리 두께(트레이 폭 대비)

  sides: {
    // 선반 2줄(perRow 개씩)
    shelf: { x: 40, y: 140, width: 1000, rowHeight: 390, rowGap: 60, perRow: 3 },
    // 트레이는 용지 비율에 맞춰 아래 영역 안에서 가장 크게, 가운데 정렬됩니다(결과 화면과 같은 비율)
    tray: { x: 40, y: 1020, width: 1000, height: 670 },
    memo: { x: 300, y: 1712, width: 480 },
    prevBtn: { x: 30, y: 1790 },
    nextBtn: { x: 770, y: 1780 },
  },
  result: {
    tray: { x: 40, y: 240, width: 1000, height: 720 },
    // 하단 버튼 4개(높이 동일) — 줄마다 가운데 정렬
    buttons: { y: 985, height: 100, gap: 20, rowGap: 22, rows: [["save", "share"], ["restart", "honor"]] },
    receipt: { x: 140, y: 1235, width: 800, maxHeight: 585 }, // 아래 소리 스위치와 겹치지 않게
  },

  /* ---------- 저장 이미지 ---------- */
  saveImage: { width: 1080, fileName: "나만의-포케.png" }, // 투명 배경 · 그릇+재료만(높이는 내용에 맞춰 자동)

  /* ---------- 포케 자랑하기 ----------
   * 모바일: 기기 공유창으로 이미지 파일 공유
   * PC/공유 불가: 이미지를 저장한 뒤 아래 주소로 이동(비어 있으면 게임 주소 복사) */
  shareUrl: "https://youngkcal.notion.site/c4ecc8c97d8e82ae98b501b3452e2677",
  shareText: "영칼로리포케 주방에서 나만의 포케를 만들었어요!",

  /* ---------- 명예의 포케 전당 ----------
   * img/honor/ 폴더에 01.png, 02.png … 처럼 두 자리 번호로 넣으면 자동으로 찾아 표시합니다.
   * 번호 규칙을 따르지 않는 파일은 js/honor.js 목록에 파일명을 추가하세요. */
  honor: { dir: "img/honor/", autoProbe: true, probeExt: ["png", "jpg", "webp"], probeMax: 300, probeMissStop: 3 },

  idleHintSeconds: 7,
};
