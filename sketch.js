// 宣告全域變數，用來存放全螢幕背景圖檔
let bgImg;
// 宣告全域變數，用來存放中央標題圖檔
let titleImg;
// 宣告全域變數，用來存放各關卡「角色1走路」主角圖檔
let playerWalkImg;
// 宣告全域變數，用來存放「關卡角色掉落檔」圖片（第二關掉落物＆第四關障礙物共用）
let obstacleDropImg;
// 宣告全域變數，用來存放第二關背景圖「Code_Generated_Image遊戲二檔」
let stage2BgImg;
// 宣告全域變數，用來存放第三關與第四關重複背景圖「Code_Generated_Image遊戲三檔」
let stage3BgImg;
// 宣告全域變數，用來存放角色「主角2檔」
let player2Img;
// 宣告全域變數，用來存放各關卡統一關主精靈圖「提示詞1」（寬 251、高 62，共 4 格連續播放）
let gameMasterImg;
// 宣告全域變數，用來存放第四關白天背景圖「Code_Generated_Image遊戲四白天檔」
let stage4DayBgImg;
// 宣告全域變數，用來存放第四關夜晚背景圖「Code_Generated_Image遊戲四夜晚檔」
let stage4NightBgImg;
// 宣告全域變數，用來存放第四關主角三「主角3檔」
let player3Img;
// 宣告全域變數，用來存放第五關結算卡片底圖「Code_Generated_Image星星卡檔」
let starCardImg;

// 角色1走路精靈圖設定（寬 429、高 63，共 7 個動作連續影格）
const PLAYER_WALK_SHEET_W = 429;
const PLAYER_WALK_SHEET_H = 63;
const PLAYER_WALK_FRAMES = 7;
const PLAYER_WALK_ANIM_SPEED = 0.18;
const PLAYER_DISPLAY_HEIGHT = 76;

// 關主精靈圖設定（提示詞1：寬 251、高 62，共 4 個動作連續播放）
const GAME_MASTER_SHEET_W = 251;
const GAME_MASTER_SHEET_H = 62;
const GAME_MASTER_FRAMES = 4;
const GAME_MASTER_ANIM_SPEED = 0.14;

// 宣告全域變數：前四關星星卡片 PNG 圖檔
let rookieCardImg;
let apprenticeCardImg;
let masterCardImg;

// 宣告全域變數：第五關男生卡片 PNG 圖檔
let straightGuyCardImg;
let warmGuyCardImg;

// 宣告全域變數：第五關女生卡片 PNG 圖檔
let jokeCardImg;
let improveCardImg;
let goodCardImg;

// 宣告布林變數，記錄各張圖片是否已成功載入
let bgLoaded = false;
let titleLoaded = false;
let playerWalkLoaded = false;
let obstacleDropLoaded = false;
let stage2BgLoaded = false;
let stage3BgLoaded = false;
let player2Loaded = false;
let gameMasterLoaded = false;
let stage4DayBgLoaded = false;
let stage4NightBgLoaded = false;
let player3Loaded = false;
let starCardLoaded = false;

let rookieCardLoaded = false;
let apprenticeCardLoaded = false;
let masterCardLoaded = false;
let straightGuyCardLoaded = false;
let warmGuyCardLoaded = false;
let jokeCardLoaded = false;
let improveCardLoaded = false;
let goodCardLoaded = false;

// --- Web Audio 音效系統 ---
let gameAudioCtx = null;

function ensureAudioContext() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!gameAudioCtx) {
      gameAudioCtx = new AudioCtx();
    }
    if (gameAudioCtx.state === 'suspended') {
      gameAudioCtx.resume().catch(() => {});
    }
    return gameAudioCtx;
  } catch (e) {
    return null;
  }
}

function playStarDingSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1174.66, now);
    osc.frequency.exponentialRampToValueAtTime(1760.0, now + 0.08);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {}
}

function playCorrectDingDongSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const notes = [
      { freq: 1046.5, start: 0.0, dur: 0.16, peak: 0.24 },
      { freq: 1567.98, start: 0.14, dur: 0.32, peak: 0.26 }
    ];
    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.start);
      gain.gain.setValueAtTime(0.001, now + n.start);
      gain.gain.linearRampToValueAtTime(n.peak, now + n.start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    }
  } catch (e) {}
}

function playDollDengDengSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const notes = [
      { freq: 261.63, start: 0.0, dur: 0.14 },
      { freq: 196.0, start: 0.13, dur: 0.22 }
    ];
    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.freq, now + n.start);
      gain.gain.setValueAtTime(0.001, now + n.start);
      gain.gain.linearRampToValueAtTime(0.24, now + n.start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    }
  } catch (e) {}
}

function playBigStarPopSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.065);
    osc.frequency.exponentialRampToValueAtTime(78, now + 0.26);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {}
}

// --- 裝置偵測與方向狀態 ---
let isMobileDevice = false;
let isTabletDevice = false;
let isTouchOrMobileOrTablet = false;
let touchLeftHeld = false;
let touchRightHeld = false;
let touchJumpLatch = false;
let touchJumpTriggerCount = 0;
let lastTouchPressFrame = -10;

let platformLeftBtn = { x: 0, y: 0, w: 0, h: 0 };
let platformRightBtn = { x: 0, y: 0, w: 0, h: 0 };
let platformJumpBtn = { x: 0, y: 0, w: 0, h: 0 };

function detectDeviceType() {
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const maxTouch = navigator.maxTouchPoints || 0;

  const isIPad = /iPad/i.test(ua) || (platform === 'MacIntel' && maxTouch > 1);
  const isAndroidTablet = /Android/i.test(ua) && !/Mobile/i.test(ua);
  const isTabletUA = isIPad || isAndroidTablet || /Tablet/i.test(ua);
  const isPhoneUA =
    /iPhone|iPod|Android.*Mobile|Windows Phone|BlackBerry|BB10|IEMobile|Opera Mini/i.test(ua) &&
    !isTabletUA;

  const vw = window.innerWidth || width || 800;
  const vh = window.innerHeight || height || 600;
  const minSide = Math.min(vw, vh);
  const maxSide = Math.max(vw, vh);

  if (isTabletUA) {
    isTabletDevice = true;
    isMobileDevice = false;
  } else if (isPhoneUA) {
    isMobileDevice = true;
    isTabletDevice = false;
  } else if (maxTouch > 0 && minSide < 900) {
    if (maxSide >= 768 && minSide >= 600) {
      isTabletDevice = true;
      isMobileDevice = false;
    } else {
      isMobileDevice = true;
      isTabletDevice = false;
    }
  } else {
    isMobileDevice = false;
    isTabletDevice = false;
  }

  isTouchOrMobileOrTablet = isMobileDevice || isTabletDevice || maxTouch > 0;
}

function getViewportSize() {
  return {
    vw: max(320, window.innerWidth || 800),
    vh: max(320, window.innerHeight || 600)
  };
}

function isPortraitOrientation() {
  const { vw, vh } = getViewportSize();
  return vh >= vw;
}

function isLandscapeOrientation() {
  const { vw, vh } = getViewportSize();
  return vw > vh;
}

function requestLandscapeFullscreenIfTablet() {
  if (!isTabletDevice || !isLandscapeOrientation()) return;
  try {
    const docEl = document.documentElement;
    if (!document.fullscreenElement && docEl && docEl.requestFullscreen) {
      docEl.requestFullscreen().catch(() => {});
    }
  } catch (e) {}
}

// 按鈕座標宣告
let startBtn = { x: 0, y: 0, w: 0, h: 0 };
let guideBtn = { x: 0, y: 0, w: 0, h: 0 };
let backBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage2BackBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage3BackBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage4BackBtn = { x: 0, y: 0, w: 0, h: 0 };

let prevPageBtn = { x: 0, y: 0, w: 0, h: 0 };
let nextPageBtn = { x: 0, y: 0, w: 0, h: 0 };
let modalActionBtn = { x: 0, y: 0, w: 0, h: 0 };
let modalCloseBtn = { x: 0, y: 0, w: 0, h: 0 };

let trueAnswerBtn = { x: 0, y: 0, w: 0, h: 0 };
let falseAnswerBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage4CircleBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage4CrossBtn = { x: 0, y: 0, w: 0, h: 0 };

let choiceOptionBtns = [
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 }
];

let starDepletedReturnBtn = { x: 0, y: 0, w: 0, h: 0 };

// --- 第五關狀態變數 ---
const STAGE5_TOTAL_QUESTIONS = 10;
const STAGE5_POINTS_PER_QUESTION = 10;
let isPlayingStage5 = false;
let stage5Gender = null;
let stage5Title = '';
let stage5Queue = [];
let stage5CurrentIndex = 0;
let stage5ActiveQuestion = null;
let stage5SelectedOptionIdx = -1;
let stage5FeedbackTimer = 0;
let stage5FeedbackText = '';
let stage5FeedbackIsCorrect = false;
let stage5CompletedSummary = false;
let stage5Score = 0;
let stage5CorrectCount = 0;

let stage5SummaryPhase = 'stars';
let stage5SummaryTimer = 0;
let stage5SummaryStars = [];
let stage5BigStarScale = 0;
let stage5BigStarExplodeParticles = [];
let stage5FirstCardPopScale = 0;
let stage5FirstCardMoveProgress = 0;
let stage5SecondCardPopScale = 0;
let stage5SecondCardPopSoundPlayed = false;
let stage5SummaryDecorItems = [];
let stage5DownloadToastTimer = 0;
let stage5DownloadToastText = '';

let enlargedSummaryCardKey = null;
let stage5FirstCardHitBox = { x: 0, y: 0, w: 0, h: 0 };
let stage5SecondCardHitBox = { x: 0, y: 0, w: 0, h: 0 };

let stage5MaleBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5FemaleBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5BackToMapBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5SummaryMapBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5SummaryRetryBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5DownloadFirstCardBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5DownloadSecondCardBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5RadioOptionBtns = [
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 }
];

// 測試用：改成 true 可直接視為五關全破（正式版請保持 false）
const DEBUG_UNLOCK_ALL = false;

let showGuideModal = false;
let isGameStarted = false;
let showStarDepletedModal = false;
let unlockedStageIndex = 0;
let completedStages = [false, false, false, false, false];
let selectedStageIndex = null;
let knowledgePageIndex = 0;

let finishFlagNode = { x: 0, y: 0, w: 96, h: 96 };

let startBtnScale = 1.0;
let guideBtnScale = 1.0;

let cozyDecors = [];
let pinkBgShapes = [];

// --- 前四關累積星星變數 ---
let starScore = 0;
let hasEarnedStar = false;

// --- 第二關狀態變數 ---
const STAGE2_PLATFORM_H = 104;
const STAGE2_TOTAL_QUESTIONS = 5;
let isPlayingStage2 = false;
let answeredCount = 0;
let stage2QuestionQueue = [];
let lastQuestionIndex = -1;
let screenShakeTimer = 0;
let screenShakeMagnitude = 0;

let player = { x: 0, y: 0, vx: 0, vy: 0, w: 72, h: PLAYER_DISPLAY_HEIGHT, facing: 1, onGround: false, invulnTimer: 0 };
let fallingItems = [];
let fallSpawnTimer = 0;
let activeQuestion = null;

// --- 第三關狀態變數 ---
const STAGE3_PLATFORM_H = 108;
const STAGE3_TOTAL_QUESTIONS = 3;
let isPlayingStage3 = false;
let stage3BgScrollX = 0;
let stage3AnsweredCount = 0;
let stage3QuestionQueue = [];
let activeChoiceQuestion = null;
let chestToastTimer = 0;
let chestToastText = '';
let hasTriggeredNpcQuiz = false;
let anyChestTouched = false;
let flyingStars = [];

let stage3Player = { x: 0, y: 0, vx: 0, vy: 0, w: 72, h: PLAYER_DISPLAY_HEIGHT, facing: 1, onGround: false };
let stage3Npc = { x: 0, y: 0, w: 112, h: 96 };
let stage3Chests = [];

// --- 第四關狀態變數 ---
const STAGE4_PLATFORM_H = 124;
const STAGE4_TOTAL_QUESTIONS = 2;
const STAGE4_AUTO_SCROLL_SPEED = 4.2;
let isPlayingStage4 = false;
let stage4BgScrollX = 0;
let stage4AnsweredCount = 0;
let stage4McqDone = false;
let stage4TfDone = false;
let activeStage4Question = null;
let stage4DropObstacles = [];
let stage4Chests = [];
let nextStage4FeatureWorldX = 0;
let obstaclesSinceLastChest = 0;
let chestSpawnIntervalObstacles = 5;
let stage4JumpKeyLatch = false;

let stage4Player = {
  x: 0, y: 0, vx: 0, vy: 0, w: 72, h: PLAYER_DISPLAY_HEIGHT,
  facing: 1, onGround: false, jumpsUsed: 0, maxJumps: 2, invulnTimer: 0
};

// 題庫與知識頁
const stage5MaleQuestions = [
  { q: '第 1 題｜女友生理期時出現腹部不適，男友可以怎麼做？', options: ['A. 使用溫熱敷袋幫助熱敷腹部', 'B. 叫女友多喝熱水', 'C. 叫女友忍耐一下就好'], answerIndex: 0 },
  { q: '第 2 題｜女友生理期時感到疲倦，男友可以怎麼做？', options: ['A. 要求女友照常活動', 'B. 提醒女友適度休息', 'C. 不理會女友的狀況'], answerIndex: 1 },
  { q: '第 3 題｜女友生理期時心情不太好，男友應該怎麼做？', options: ['A. 認為女友在無理取鬧', 'B. 跟女友爭論', 'C. 耐心傾聽並給予理解'], answerIndex: 2 },
  { q: '第 4 題｜女友生理期突然發現褲子沾到經血，男友應該怎麼做？', options: ['A. 大聲提醒大家', 'B. 偷偷嘲笑女友', 'C. 低調提醒並協助處理'], answerIndex: 2 },
  { q: '第 5 題｜女友表示衛生棉快用完了，男友可以怎麼做？', options: ['A. 主動詢問需要的款式並幫忙購買', 'B. 叫女友自己想辦法', 'C. 覺得這是女生自己的事'], answerIndex: 0 },
  { q: '第 6 題｜女友生理期時想吃東西，男友應該怎麼做？', options: ['A. 禁止女友吃甜食', 'B. 詢問女友想吃什麼，並協助準備', 'C. 不讓女友吃任何零食'], answerIndex: 1 },
  { q: '第 7 題｜女友經痛嚴重，甚至影響日常生活，男友應該怎麼做？', options: ['A. 叫女友忍耐到生理期結束', 'B. 認為每個女生都會經痛，不需要處理', 'C. 建議女友尋求醫療專業人員協助'], answerIndex: 2 },
  { q: '第 8 題｜女友生理期時不想出門約會，男友應該怎麼做？', options: ['A. 尊重女友的意願，改成在家休息', 'B. 生氣並責怪女友', 'C. 堅持一定要出門'], answerIndex: 0 },
  { q: '第 9 題｜女友生理期時感到不舒服，男友應該怎麼做？', options: ['A. 一直詢問是不是很痛', 'B. 主動關心女友的狀況，詢問需要什麼幫助', 'C. 假裝沒有發現'], answerIndex: 1 },
  { q: '第 10 題｜女友生理期時，男友最重要的態度是什麼？', options: ['A. 覺得生理期是女生自己的事', 'B. 只要買昂貴的禮物就好', 'C. 主動關心、尊重需求並給予支持'], answerIndex: 2 }
];

const stage5FemaleQuestions = [
  { q: '第 1 題｜生理期時若出現腹部不適，以下哪種方式可能有幫助？', options: ['A. 使用溫熱敷袋熱敷腹部', 'B. 劇烈運動', 'C. 長時間忍耐不休息'], answerIndex: 0 },
  { q: '第 2 題｜生理期期間感到疲倦時，適合怎麼做？', options: ['A. 強迫自己維持高強度活動', 'B. 適度休息並補充水分', 'C. 減少所有飲食'], answerIndex: 1 },
  { q: '第 3 題｜以下哪一項是常見的生理期用品？', options: ['A. OK 繃', 'B. 衛生棉', 'C. 眼藥水'], answerIndex: 1 },
  { q: '第 4 題｜當身邊的人經痛時，以下哪種協助比較適當？', options: ['A. 忽略對方的不舒服', 'B. 要求對方忍耐', 'C. 詢問是否需要熱敷或休息'], answerIndex: 2 },
  { q: '第 5 題｜生理期期間，以下哪種行為比較適當？', options: ['A. 注意個人清潔並定期更換衛生用品', 'B. 長時間不更換衛生用品', 'C. 完全不需要注意清潔'], answerIndex: 0 },
  { q: '第 6 題｜如果生理期疼痛嚴重到影響日常生活，應該怎麼做？', options: ['A. 完全不理會', 'B. 尋求醫療專業人員協助', 'C. 持續忍耐直到結束'], answerIndex: 1 },
  { q: '第 7 題｜生理期期間，以下哪種飲食觀念比較正確？', options: ['A. 所有冰冷食物都絕對不能吃', 'B. 只能喝熱水', 'C. 維持均衡飲食，依照個人身體狀況選擇食物'], answerIndex: 2 },
  { q: '第 8 題｜當身邊的人生理期不舒服、不想外出時，適合怎麼做？', options: ['A. 尊重對方的意願，調整活動安排', 'B. 堅持原本的行程', 'C. 認為對方故意取消約定'], answerIndex: 0 },
  { q: '第 9 題｜以下哪一種方式有助於了解生理期相關知識？', options: ['A. 只依照網路謠言判斷', 'B. 參考可信賴的醫療衛教資訊', 'C. 完全不需要了解'], answerIndex: 1 },
  { q: '第 10 題｜當身邊的人遇到生理期用品不足的情況，可以怎麼協助？', options: ['A. 認為這是個人問題', 'B. 不予理會', 'C. 協助購買或提供所需用品'], answerIndex: 2 }
];

const stage2Questions = [
  { q: '成熟女性的月經週期多半落在 21～35 天之間，每次持續約 3～7 天都算正常範圍。', answer: true },
  { q: '每個人月經週期完全一樣，只要偶爾因為壓力或作息改變提前或延後幾天就是不正常。', answer: false },
  { q: '下腹悶痛、疲倦嗜睡、情緒敏感或胸部脹痛都是常見的生理期症狀。', answer: true },
  { q: '生理期期間建議多攝取高纖維蔬果、蛋白質與鐵質食物，並避免過量咖啡因與冰冷飲品。', answer: true },
  { q: '月經來時吃冰飲、辛辣或油炸食物，主要是因為經期身體較敏感，容易放大不適感。', answer: true },
  { q: '生理期時只要完全不吃冰與油炸，就絕對不會有任何不適感。', answer: false },
  { q: '生理期期間若出現腸胃不適、頭痛或長痘痘，也都屬於可能出現的常見症狀之一。', answer: true }
];

const stage3ChoiceQuestions = [
  { q: '根據知識補給站第四頁，生理期常用的衛生棉主要分為哪兩種？', options: ['日用與夜用', '運動用與游泳用', '晨間用與午休用', '涼感用與暖宮用'], answerIndex: 0 },
  { q: '根據知識補給站第四頁，日用衛生棉的特點是什麼？', options: ['專門在睡覺時使用', '最常見，通常較薄且便於日常活動', '吸收力最弱只能用半小時', '只能搭配護墊一起使用'], answerIndex: 1 },
  { q: '根據知識補給站第四頁，夜用衛生棉的設計特點與用途為何？', options: ['較短且薄，適合白天逛街', '只能當作護墊使用', '設計上較長且吸收力強，適合夜間提供更好保護、避免漏出', '與日用衛生棉完全相同沒有差別'], answerIndex: 2 }
];

const stage4ChoiceQuestion = {
  q: '根據知識補給站第六頁「月經的常見稱呼」，下列哪一組都屬於月經的常見稱呼？',
  options: ['MC、好朋友來、大姨媽', '太陽公公、小星星、彩虹糖', '午茶時間、週末派對、露營日', '晨跑日、期中考、大掃除'],
  answerIndex: 0
};

const stage4CircleCrossQuestion = {
  q: '根據知識補給站第六頁，「那個來」、「親戚」與「例假」也都是用來稱呼月經的常見說法之一。',
  answer: true
};

const knowledgePages = [
  { heading: '月經週期與規律性', body: '一般來說，成熟女性的月經週期多半落在 21～35 天 之間，每次月經持續約 3～7 天 都算在正常範圍內。所以平均一個月左右會來一次，而且如果每個月的間隔差不多，其實就算規律。每個人的週期本來就不一樣，也可能因為壓力變大、作息不規律、環境改變或生病，偶爾提前或延後幾天。' },
  { heading: '常見症狀與日常飲食建議', body: '常見症狀為下腹悶痛或經痛、疲倦嗜睡與注意力下降、情緒敏感或煩躁、胸部脹痛或水腫、腸胃不適、頭痛或長痘痘。生理期期間建議攝取高纖維蔬果、蛋白質、鐵質食物，補充能量與血液生成，避免過量咖啡因、冰冷飲品及高鹽高糖食物，以減少不適。' },
  { heading: '經期飲食提醒與原因補充', body: '月經來不能吃冰飲、冰品、生冷料理、辛辣、重口味食物、油炸、高油脂食物。補充：這些東西不是「吃了就出事」，而是在經期本來就比較敏感的狀態下，容易讓不適感被放大。' },
  { heading: '衛生棉種類：日用與夜用', body: '生理期時會使用到衛生棉，分為日用與夜用，日用衛生棉是最常見的類型，適合日常使用。它們通常較薄，設計上便於日常活動。夜用衛生棉設計上較長且吸收力強，適合在夜間使用，能提供更好的保護，避免漏出。' },
  { heading: '女生月經來怎麼辦？男生可以怎麼做', body: '女生月經來怎麼辦？男生可以怎麼做？可以提前紀錄與準備，像是暖暖包、熱水袋或電熱毯、熱飲、止痛藥、衛生棉或護墊、她喜歡的零食、小點心也可以幫忙處理日常事務，要細心千萬不要叫女友多喝熱水！！' },
  { heading: '月經的常見稱呼', body: '月經的稱呼 有MC、好朋友來、那個來、大姨媽、親戚、例假...等都是用來稱呼月經' }
];

const stages = [
  { title: '第一關：知識補給站', shortLabel: '知識補給站', rankTag: 'LV.1', diffStars: 1, iconType: 'brain', desc: '一起翻頁認識生理期小知識吧！', actionLabel: '完成閱讀，進入第二關 →' },
  { title: '第二關：生理期挑戰題', shortLabel: '生理期挑戰題', rankTag: 'LV.2', diffStars: 2, iconType: 'calendar', desc: '控制主角碰到星星回答 5 題是非題，閃避人偶以免扣星星！', actionLabel: '進入第二關作答 →' },
  { title: '第三關：衛生棉知識題', shortLabel: '衛生棉知識題', rankTag: 'LV.3', diffStars: 3, iconType: 'pad', desc: '在連貫的背景中控制「角色1走路」左右移動與往上跳，二選一大星星只能碰一個，並靠近關主（提示詞1）完成 3 題選擇題（每次作答選項順序皆會打亂）！', actionLabel: '進入第三關作答 →' },
  { title: '第四關：生理期的稱呼', shortLabel: '生理期的稱呼', rankTag: 'LV.4', diffStars: 4, iconType: 'heart', desc: '畫面自動前進，上鍵按兩下可二段跳更高，閃避不固定間距與疊加的障礙物，並前往遠處的關主（提示詞1）完成 2 題作答（每次作答選項順序皆會打亂，星星累積至本關結束）！', actionLabel: '進入第四關作答 →' },
  { title: '第五關：男女測驗題', shortLabel: '男女測驗題', rankTag: 'LV.5', diffStars: 5, iconType: 'qa', desc: '本關採獨立分數計算（一題 10 分，共 10 題滿分 100 分），選擇性別後作答，結束後進入全螢幕淺粉紅結算畫面，展開星星、大星星爆炸與雙卡片！', actionLabel: '進入第五關測驗 →' }
];

let stageNodes = [
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 }
];

// 候選圖檔清單
const bgCandidates = ['Code_Generated_Image背景圖.jpg', 'Code_Generated_Image背景圖.png', '生理期初始背景圖.png', '生理期初始背景圖.jpg', 'Code_Generated_Image.jpg', 'Code_Generated_Image.png'];
const titleCandidates = ['生理期解憂室去背.png', '生理期解憂室去背.jpg', '生理期解憂室去背檔.png', '生理期解憂室去背檔.jpg'];
const playerWalkCandidates = ['角色1走路.png', '角色1走路.jpg', '角色1走路檔.png', '角色1走路檔.jpg', '主角/角色1走路.png', '主角/角色1走路.jpg', '主角走路.png', '主角走路.jpg'];
const obstacleDropCandidates = ['關卡角色掉落.png', '關卡角色掉落.jpg', '關卡角色掉落檔.png', '關卡角色掉落檔.jpg'];
const stage2BgCandidates = ['Code_Generated_Image遊戲二.png', 'Code_Generated_Image遊戲二.jpg', 'Code_Generated_Image遊戲二檔.png', 'Code_Generated_Image遊戲二檔.jpg'];
const stage3BgCandidates = ['Code_Generated_Image遊戲三.png', 'Code_Generated_Image遊戲三.jpg', 'Code_Generated_Image遊戲三檔.png', 'Code_Generated_Image遊戲三檔.jpg'];
const player2Candidates = ['主角2.png', '主角2.jpg', '主角2檔.png', '主角2檔.jpg'];
const gameMasterCandidates = ['提示詞1.png', '提示詞1.jpg', '提示詞1檔.png', '提示詞1檔.jpg', '關主/提示詞1.png', '關主/提示詞1.jpg'];
const stage4DayBgCandidates = ['Code_Generated_Image遊戲四白天檔.png', 'Code_Generated_Image遊戲四白天檔.jpg', '遊戲四白天檔.png', '遊戲四白天檔.jpg'];
const stage4NightBgCandidates = ['Code_Generated_Image遊戲四夜晚檔.png', 'Code_Generated_Image遊戲四夜晚檔.jpg', '遊戲四夜晚檔.png', '遊戲四夜晚檔.jpg'];
const player3Candidates = ['主角3.png', '主角3.jpg', '主角3檔.png', '主角3檔.jpg'];
const starCardCandidates = ['Code_Generated_Image星星卡檔.png', 'Code_Generated_Image星星卡檔.jpg', '星星卡檔.png', '星星卡檔.jpg'];
const rookieCardCandidates = ['生理菜鳥.png', '生理菜鳥.jpg', '三張卡片_PNG/生理菜鳥.png', '生理菜鳥檔.png'];
const apprenticeCardCandidates = ['生理見習生.png', '生理見習生.jpg', '三張卡片_PNG/生理見習生.png', '生理見習生檔.png'];
const masterCardCandidates = ['生理小高手.png', '生理小高手.jpg', '三張卡片_PNG/生理小高手.png', '生理小高手檔.png'];
const straightGuyCardCandidates = ['鋼鐵直男.png', '鋼鐵直男.jpg', '兩張卡片_PNG/鋼鐵直男.png', '鋼鐵直男檔.png'];
const warmGuyCardCandidates = ['貼心暖男.png', '貼心暖男.jpg', '兩張卡片_PNG/貼心暖男.png', '貼心暖男檔.png'];
const jokeCardCandidates = ['你在開玩笑嗎.png', '你在開玩笑嗎.jpg', '三張卡片_PNG/你在開玩笑嗎.png', '你在開玩笑嗎檔.png'];
const improveCardCandidates = ['觀念有待加強.png', '觀念有待加強.jpg', '三張卡片_PNG/觀念有待加強.png', '觀念有待加強檔.png'];
const goodCardCandidates = ['Good.png', 'Good.jpg', 'good.png', 'good.jpg', '三張卡片_PNG/Good.png', 'Good檔.png'];

// --- 連貫背景鏡像拼接、全關卡磚塊地板、統一返回鍵 ---

function drawSeamlessTiledStageBg(img, groundTopY, scrollX) {
  if (img && img.width > 0 && img.height > 0) {
    let scaleY = groundTopY / img.height;
    let tileW = max(240, img.width * scaleY);
    let offset = ((scrollX % (tileW * 2)) + tileW * 2) % (tileW * 2);

    push();
    noTint();
    noStroke();
    let startIdx = -floor(offset / tileW) - 1;
    let endIdx = ceil((width + offset) / tileW) + 1;

    for (let i = startIdx; i <= endIdx; i++) {
      let drawX = i * tileW - offset;
      let isMirrored = Math.abs(i) % 2 === 1;
      push();
      if (isMirrored) {
        translate(drawX + tileW, 0);
        scale(-1, 1);
      } else {
        translate(drawX, 0);
      }
      imageMode(CORNER);
      image(img, 0, 0, tileW + 1, groundTopY);
      pop();
    }

    let grad = drawingContext.createLinearGradient(0, 0, 0, groundTopY);
    grad.addColorStop(0, 'rgba(255, 245, 248, 0.12)');
    grad.addColorStop(0.75, 'rgba(255, 232, 240, 0.06)');
    grad.addColorStop(1, 'rgba(244, 170, 190, 0.2)');
    drawingContext.fillStyle = grad;
    rectMode(CORNER);
    rect(0, 0, width, groundTopY);
    pop();
  } else {
    push();
    noStroke();
    let grad = drawingContext.createLinearGradient(0, 0, 0, groundTopY);
    grad.addColorStop(0, '#fff0f5');
    grad.addColorStop(0.55, '#ffe3ec');
    grad.addColorStop(1, '#ffd5e3');
    drawingContext.fillStyle = grad;
    rectMode(CORNER);
    rect(0, 0, width, groundTopY);
    pop();
  }
}

function drawBrickFloor(groundTopY, platformH, scrollX = 0, options = {}) {
  const brickW = options.brickW || 58;
  const brickH = options.brickH || 25;
  const mortar = options.mortar || 3;
  const topLipH = 12;
  const mortarCol = options.mortarCol || color(146, 78, 92);
  const brickPalette = options.brickPalette || [
    color(228, 128, 148),
    color(216, 114, 136),
    color(238, 144, 162)
  ];
  const topCapCol = options.topCapCol || color(184, 74, 96);

  push();
  rectMode(CORNER);
  noStroke();
  fill(mortarCol);
  rect(0, groundTopY, width, platformH);

  let bodyTop = groundTopY + topLipH;
  let rows = ceil((platformH - topLipH) / brickH) + 1;
  let shiftX = ((scrollX % brickW) + brickW) % brickW;

  for (let r = 0; r < rows; r++) {
    let ry = bodyTop + r * brickH;
    if (ry >= groundTopY + platformH) break;
    let rowOffset = (r % 2 === 1) ? brickW * 0.5 : 0;
    let startCol = -floor((shiftX + rowOffset) / brickW) - 1;
    let endCol = ceil((width + shiftX) / brickW) + 1;

    for (let c = startCol; c <= endCol; c++) {
      let bx = c * brickW + rowOffset - shiftX;
      fill(brickPalette[Math.abs(c + r * 2) % brickPalette.length]);
      rect(bx + mortar * 0.5, ry + mortar * 0.5, max(4, brickW - mortar), max(4, brickH - mortar), 4);

      fill(255, 240, 244, 55);
      rect(bx + mortar + 1, ry + mortar + 1, max(2, brickW - mortar * 2 - 2), 3, 2);
    }
  }

  fill(topCapCol);
  rect(0, groundTopY, width, topLipH);
  fill(255, 224, 232, 95);
  rect(0, groundTopY, width, 3);
  pop();
}

function drawStageBackButton(btnObj, label = '← 關卡地圖') {
  btnObj.w = 122;
  btnObj.h = 38;
  btnObj.x = 18 + btnObj.w / 2;
  btnObj.y = 44;

  let isHover = isPointInsideButton(mouseX, mouseY, btnObj);
  let fs = getFittedSingleLineSize(label, btnObj.w - 16, 13, 10);

  push();
  translate(btnObj.x, btnObj.y);
  stroke(212, 112, 128);
  strokeWeight(2);
  fill(isHover ? color(255, 168, 178) : color(255, 250, 246, 245));
  rect(0, 0, btnObj.w, btnObj.h, 19);
  noStroke();
  fill(124, 48, 62);
  textSize(fs);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text(label, 0, 1);
  pop();
}

// --- 精靈圖與圖片輔助函式 ---

function drawAnimatedPlayerWalk(img, drawH, isMoving) {
  let frames = max(1, PLAYER_WALK_FRAMES);
  let sheetW = (img && img.width > 0) ? img.width : PLAYER_WALK_SHEET_W;
  let sheetH = (img && img.height > 0) ? img.height : PLAYER_WALK_SHEET_H;
  let frameW = sheetW / frames;
  let frameH = sheetH;
  let frameIdx = isMoving ? floor(frameCount * PLAYER_WALK_ANIM_SPEED) % frames : 0;
  let sx = Math.floor(frameIdx * frameW);
  let sw = Math.floor((frameIdx + 1) * frameW) - sx;
  let drawW = drawH * (frameW / frameH);

  push();
  const ctx = drawingContext;
  ctx.save();
  const prevSmoothing = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = false;
  ctx.beginPath();
  ctx.rect(-drawW / 2, -drawH / 2, drawW, drawH);
  ctx.clip();
  image(img, 0, 0, drawW, drawH, sx, 0, sw, frameH);
  ctx.imageSmoothingEnabled = prevSmoothing;
  ctx.restore();
  pop();
}

function drawAnimatedGameMaster(img, maxW, maxH) {
  let frames = max(1, GAME_MASTER_FRAMES);
  let sheetW = (img && img.width > 0) ? img.width : GAME_MASTER_SHEET_W;
  let sheetH = (img && img.height > 0) ? img.height : GAME_MASTER_SHEET_H;
  let frameW = sheetW / frames;
  let frameH = sheetH;
  let frameIdx = floor(frameCount * GAME_MASTER_ANIM_SPEED) % frames;
  let sx = Math.floor(frameIdx * frameW);
  let sw = Math.floor((frameIdx + 1) * frameW) - sx;
  let ratio = min(maxW / frameW, maxH / frameH);
  let drawW = frameW * ratio;
  let drawH = frameH * ratio;

  push();
  const ctx = drawingContext;
  ctx.save();
  const prevSmoothing = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = false;
  ctx.beginPath();
  ctx.rect(-drawW / 2, -drawH / 2, drawW, drawH);
  ctx.clip();
  image(img, 0, 0, drawW, drawH, sx, 0, sw, frameH);
  ctx.imageSmoothingEnabled = prevSmoothing;
  ctx.restore();
  pop();
}

function buildShuffledLabeledOptions(rawOptions, originalAnswerIndex) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const stripPrefix = (str) => String(str).replace(/^[A-Fa-f][\.．、\s]+/, '').trim();
  const correctCleanText = stripPrefix(rawOptions[originalAnswerIndex]);
  const pool = rawOptions.map((opt) => stripPrefix(opt));

  for (let i = pool.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    let tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }

  let newAnswerIndex = 0;
  const labeledOptions = pool.map((cleanText, idx) => {
    if (cleanText === correctCleanText) newAnswerIndex = idx;
    return (letters[idx] || String(idx + 1)) + '. ' + cleanText;
  });

  return { options: labeledOptions, answerIndex: newAnswerIndex };
}

function removeNearBlackBackground(img, threshold = 14) {
  try {
    if (!img || img.width <= 0 || img.height <= 0) return;
    img.loadPixels();
    if (!img.pixels || img.pixels.length === 0) return;
    for (let i = 0; i < img.pixels.length; i += 4) {
      if (img.pixels[i] <= threshold && img.pixels[i + 1] <= threshold && img.pixels[i + 2] <= threshold) {
        img.pixels[i + 3] = 0;
      }
    }
    img.updatePixels();
  } catch (err) {}
}

function removeCornerSolidBackground(img, tolerance = 18) {
  try {
    if (!img || img.width < 2 || img.height < 2) return;
    img.loadPixels();
    if (!img.pixels || img.pixels.length === 0) return;
    let bgR = img.pixels[0], bgG = img.pixels[1], bgB = img.pixels[2];
    let trIdx = (img.width - 1) * 4;
    if (dist(bgR, bgG, bgB, img.pixels[trIdx], img.pixels[trIdx + 1], img.pixels[trIdx + 2]) > tolerance) {
      img.updatePixels();
      return;
    }
    for (let i = 0; i < img.pixels.length; i += 4) {
      if (dist(img.pixels[i], img.pixels[i + 1], img.pixels[i + 2], bgR, bgG, bgB) <= tolerance) {
        img.pixels[i + 3] = 0;
      }
    }
    img.updatePixels();
  } catch (err) {}
}

function loadFromCandidates(list, index, onSuccess, onAllFailed) {
  if (!Array.isArray(list) || index >= list.length) {
    onAllFailed();
    return;
  }
  loadImage(
    list[index],
    (loadedImg) => {
      if (loadedImg && loadedImg.width > 0 && loadedImg.height > 0) onSuccess(loadedImg, list[index]);
      else loadFromCandidates(list, index + 1, onSuccess, onAllFailed);
    },
    () => loadFromCandidates(list, index + 1, onSuccess, onAllFailed)
  );
}

function getFittedSingleLineSize(txt, maxW, preferredSize, minSize = 10) {
  let s = preferredSize;
  push();
  textStyle(BOLD);
  while (s > minSize) {
    textSize(s);
    if (textWidth(String(txt)) <= maxW) break;
    s -= 0.5;
  }
  pop();
  return s;
}

function downloadRewardCardPng(spec, badgeTitle, subtitleText, filePrefix) {
  try {
    const outW = 640, outH = 820;
    const pg = createGraphics(outW, outH);
    pg.textAlign(CENTER, CENTER);
    pg.rectMode(CENTER);
    pg.imageMode(CENTER);

    const grad = pg.drawingContext.createLinearGradient(0, 0, 0, outH);
    grad.addColorStop(0, '#fff2f6');
    grad.addColorStop(0.55, '#ffe3ed');
    grad.addColorStop(1, '#ffd4e4');
    pg.drawingContext.fillStyle = grad;
    pg.noStroke();
    pg.rect(outW / 2, outH / 2, outW, outH);

    pg.stroke(214, 118, 138);
    pg.strokeWeight(5);
    pg.fill(255, 251, 248);
    pg.rect(outW / 2, outH / 2, outW - 44, outH - 44, 36);

    pg.noStroke();
    pg.fill(178, 58, 86);
    pg.textSize(28);
    pg.textStyle(BOLD);
    pg.text(badgeTitle, outW / 2, 86);

    pg.fill(138, 72, 86);
    pg.textSize(19);
    pg.textStyle(NORMAL);
    pg.text(subtitleText, outW / 2, 126);

    if (spec.img && spec.img.width > 0 && spec.img.height > 0) {
      let maxImgW = outW - 110, maxImgH = outH - 230;
      let ratio = min(maxImgW / spec.img.width, maxImgH / spec.img.height);
      pg.image(spec.img, outW / 2, 156 + maxImgH / 2, spec.img.width * ratio, spec.img.height * ratio);
    } else {
      pg.stroke(spec.accentColor);
      pg.strokeWeight(4);
      pg.fill(spec.bgTint);
      pg.rect(outW / 2, 460, outW - 120, 420, 28);
      pg.noStroke();
      pg.fill(194, 52, 84);
      pg.textSize(42);
      pg.textStyle(BOLD);
      pg.text('【' + spec.label + '】', outW / 2, 420);
      pg.fill(112, 66, 76);
      pg.textSize(22);
      pg.textStyle(NORMAL);
      pg.text(spec.rangeText, outW / 2, 495);
    }

    const cleanName = (filePrefix || spec.label || 'reward_card').replace(/[\\/:*?"<>|\s]+/g, '_');
    saveCanvas(pg, cleanName + '_卡片', 'png');
    removeGraphicsSafely(pg);

    stage5DownloadToastText = '已下載「' + spec.label + '」卡片 PNG！';
    stage5DownloadToastTimer = 110;
  } catch (e) {
    stage5DownloadToastText = '下載卡片時發生問題，請再試一次';
    stage5DownloadToastTimer = 110;
  }
}

// 部分 p5.js 版本移除離屏畫布時會丟出錯誤，這裡統一安全處理
function removeGraphicsSafely(g) {
  try { g.remove(); } catch (e) {}
}

function preload() {
  loadFromCandidates(bgCandidates, 0, (img) => { bgImg = img; bgLoaded = true; }, () => { bgLoaded = false; });
  loadFromCandidates(titleCandidates, 0, (img) => { removeNearBlackBackground(img, 24); titleImg = img; titleLoaded = true; }, () => { titleLoaded = false; });
  loadFromCandidates(playerWalkCandidates, 0, (img) => { playerWalkImg = img; playerWalkLoaded = true; }, () => { playerWalkLoaded = false; });
  loadFromCandidates(obstacleDropCandidates, 0, (img) => { removeNearBlackBackground(img, 12); removeCornerSolidBackground(img, 16); obstacleDropImg = img; obstacleDropLoaded = true; }, () => { obstacleDropLoaded = false; });
  loadFromCandidates(stage2BgCandidates, 0, (img) => { stage2BgImg = img; stage2BgLoaded = true; }, () => { stage2BgLoaded = false; });
  loadFromCandidates(stage3BgCandidates, 0, (img) => { stage3BgImg = img; stage3BgLoaded = true; }, () => { stage3BgLoaded = false; });
  loadFromCandidates(player2Candidates, 0, (img) => { removeNearBlackBackground(img, 12); removeCornerSolidBackground(img, 16); player2Img = img; player2Loaded = true; }, () => { player2Loaded = false; });
  loadFromCandidates(gameMasterCandidates, 0, (img) => { gameMasterImg = img; gameMasterLoaded = true; }, () => { gameMasterLoaded = false; });
  loadFromCandidates(stage4DayBgCandidates, 0, (img) => { stage4DayBgImg = img; stage4DayBgLoaded = true; }, () => { stage4DayBgLoaded = false; });
  loadFromCandidates(stage4NightBgCandidates, 0, (img) => { stage4NightBgImg = img; stage4NightBgLoaded = true; }, () => { stage4NightBgLoaded = false; });
  loadFromCandidates(player3Candidates, 0, (img) => { removeNearBlackBackground(img, 12); removeCornerSolidBackground(img, 16); player3Img = img; player3Loaded = true; }, () => { player3Loaded = false; });
  loadFromCandidates(starCardCandidates, 0, (img) => { starCardImg = img; starCardLoaded = true; }, () => { starCardLoaded = false; });
  loadFromCandidates(rookieCardCandidates, 0, (img) => { rookieCardImg = img; rookieCardLoaded = true; }, () => { rookieCardLoaded = false; });
  loadFromCandidates(apprenticeCardCandidates, 0, (img) => { apprenticeCardImg = img; apprenticeCardLoaded = true; }, () => { apprenticeCardLoaded = false; });
  loadFromCandidates(masterCardCandidates, 0, (img) => { masterCardImg = img; masterCardLoaded = true; }, () => { masterCardLoaded = false; });
  loadFromCandidates(straightGuyCardCandidates, 0, (img) => { straightGuyCardImg = img; straightGuyCardLoaded = true; }, () => { straightGuyCardLoaded = false; });
  loadFromCandidates(warmGuyCardCandidates, 0, (img) => { warmGuyCardImg = img; warmGuyCardLoaded = true; }, () => { warmGuyCardLoaded = false; });
  loadFromCandidates(jokeCardCandidates, 0, (img) => { jokeCardImg = img; jokeCardLoaded = true; }, () => { jokeCardLoaded = false; });
  loadFromCandidates(improveCardCandidates, 0, (img) => { improveCardImg = img; improveCardLoaded = true; }, () => { improveCardLoaded = false; });
  loadFromCandidates(goodCardCandidates, 0, (img) => { goodCardImg = img; goodCardLoaded = true; }, () => { goodCardLoaded = false; });
}

// --- 裝飾、雲朵與山坡樹木類別 ---
class CozyDecor {
  constructor() {
    this.x = random(width || 800);
    this.y = random(height || 600);
    this.size = random(8, 22);
    this.kind = floor(random(3));
    this.vy = random(-0.35, -0.1);
    this.phase = random(TWO_PI);
    const palette = [color(252, 168, 180, 120), color(255, 214, 150, 130), color(248, 142, 162, 115), color(235, 185, 215, 120)];
    this.col = random(palette);
  }
  update() {
    this.y += this.vy;
    this.x += sin(frameCount * 0.02 + this.phase) * 0.3;
    if (this.y < -30) { this.y = height + 30; this.x = random(width); }
  }
  display() {
    push(); translate(this.x, this.y); noStroke(); fill(this.col);
    if (this.kind === 0) circle(0, 0, this.size);
    else if (this.kind === 1) {
      let s = this.size * 0.45;
      beginShape();
      vertex(0, s * 0.9);
      bezierVertex(-s * 1.4, -s * 0.2, -s * 0.8, -s * 1.2, 0, -s * 0.35);
      bezierVertex(s * 0.8, -s * 1.2, s * 1.4, -s * 0.2, 0, s * 0.9);
      endShape(CLOSE);
    } else {
      let r = this.size * 0.35;
      circle(-r, 0, r * 1.4); circle(r, 0, r * 1.4); circle(0, -r, r * 1.4); circle(0, r, r * 1.4);
      fill(255, 248, 220, 180); circle(0, 0, r * 1.1);
    }
    pop();
  }
}

class SummaryHeartBubble {
  constructor() { this.reset(true); }
  reset(initial = false) {
    let w = width || windowWidth || 800, h = height || windowHeight || 600;
    this.x = random(w);
    this.y = initial ? random(h) : h + random(20, 90);
    this.isHeart = random() < 0.52;
    this.size = this.isHeart ? random(14, 30) : random(14, 42);
    this.vy = random(-0.55, -1.45);
    this.vx = random(-0.4, 0.4);
    this.phase = random(TWO_PI);
    this.alpha = random(110, 195);
    this.heartCol = random([color(248, 128, 156, this.alpha), color(255, 152, 176, this.alpha), color(236, 106, 138, this.alpha)]);
  }
  update() {
    this.y += this.vy;
    this.x += this.vx + sin(frameCount * 0.025 + this.phase) * 0.45;
    if (this.y < -60) this.reset(false);
  }
  display() {
    push(); translate(this.x, this.y);
    if (this.isHeart) {
      let s = this.size * 0.48;
      noStroke(); fill(this.heartCol);
      beginShape();
      vertex(0, s * 0.95);
      bezierVertex(-s * 1.5, -s * 0.2, -s * 0.85, -s * 1.25, 0, -s * 0.35);
      bezierVertex(s * 0.85, -s * 1.25, s * 1.5, -s * 0.2, 0, s * 0.95);
      endShape(CLOSE);
    } else {
      stroke(255, 255, 255, min(230, this.alpha + 40)); strokeWeight(1.8);
      fill(255, 236, 243, this.alpha * 0.45); circle(0, 0, this.size);
      noStroke(); fill(255, 255, 255, min(240, this.alpha + 55));
      ellipse(-this.size * 0.22, -this.size * 0.22, this.size * 0.24, this.size * 0.14);
    }
    pop();
  }
}

class LightPinkHeartOrStar {
  constructor() {
    let maxW = max(200, width || windowWidth || 800);
    let maxH = max(200, getStage2GroundTopY() - 20);
    this.x = random(maxW); this.y = random(maxH);
    this.size = random(16, 36); this.shapeType = floor(random(4));
    this.phase = random(TWO_PI); this.floatAmp = random(3, 8);
    this.rotSpeed = random(-0.008, 0.008);
    this.col = random([color(255, 182, 202, 145), color(255, 196, 214, 155), color(246, 168, 190, 135), color(255, 208, 222, 150)]);
  }
  display() {
    let dy = sin(frameCount * 0.025 + this.phase) * this.floatAmp;
    push(); translate(this.x, this.y + dy); rotate(frameCount * this.rotSpeed + this.phase); noStroke(); fill(this.col);
    if (this.shapeType === 0) {
      let s = this.size * 0.48;
      beginShape();
      vertex(0, s * 0.95);
      bezierVertex(-s * 1.5, -s * 0.2, -s * 0.85, -s * 1.25, 0, -s * 0.35);
      bezierVertex(s * 0.85, -s * 1.25, s * 1.5, -s * 0.2, 0, s * 0.95);
      endShape(CLOSE);
    } else if (this.shapeType === 1) {
      let outerR = this.size * 0.52, innerR = outerR * 0.46;
      beginShape();
      for (let i = 0; i < 10; i++) {
        let ang = -HALF_PI + (i * PI) / 5;
        let r = i % 2 === 0 ? outerR : innerR;
        vertex(cos(ang) * r, sin(ang) * r);
      }
      endShape(CLOSE);
    } else if (this.shapeType === 2) {
      let r = this.size * 0.24;
      circle(-r, 0, r * 1.5); circle(r, 0, r * 1.5); circle(0, -r, r * 1.5); circle(0, r, r * 1.5);
      fill(255, 246, 248, 180); circle(0, 0, r * 1.1);
    } else circle(0, 0, this.size * 0.65);
    pop();
  }
}

class FallingEntity {
  constructor(type) {
    this.type = type;
    this.size = type === 'star' ? 44 : 56;
    this.x = random(this.size, max(this.size + 10, width - this.size));
    this.y = -this.size;
    this.vy = type === 'star' ? random(2.1, 3.1) : random(2.4, 3.6);
    this.phase = random(TWO_PI);
  }
  update() {
    this.y += this.vy;
    this.x += sin(frameCount * 0.04 + this.phase) * 0.8;
    this.x = constrain(this.x, this.size * 0.6, width - this.size * 0.6);
  }
  display() {
    push(); translate(this.x, this.y);
    if (this.type === 'star') {
      let outerR = this.size * 0.52, innerR = outerR * 0.46;
      drawingContext.shadowBlur = 12; drawingContext.shadowColor = 'rgba(245, 178, 52, 0.45)';
      noStroke(); fill(255, 214, 92);
      beginShape();
      for (let i = 0; i < 10; i++) {
        let ang = -HALF_PI + (i * PI) / 5;
        let r = i % 2 === 0 ? outerR : innerR;
        vertex(cos(ang) * r, sin(ang) * r);
      }
      endShape(CLOSE);
      drawingContext.shadowBlur = 0;
    } else drawObstacleDropSprite(0, 0, this.size, false);
    pop();
  }
}

function drawObstacleDropSprite(x, y, size, isHit) {
  push(); translate(x, y);
  if (obstacleDropLoaded && obstacleDropImg && obstacleDropImg.width > 0) {
    let ratio = min(size / obstacleDropImg.width, size / obstacleDropImg.height);
    if (isHit) tint(255, 145);
    image(obstacleDropImg, 0, 0, obstacleDropImg.width * ratio, obstacleDropImg.height * ratio);
  } else {
    stroke(138, 66, 82); strokeWeight(2.2); fill(238, 132, 148); circle(0, 0, size * 0.85);
  }
  pop();
}

function getStarHudCenter() {
  let hudW = min(width * 0.62, 360);
  return { x: width - hudW / 2 - 18, y: 44, w: hudW, h: 56 };
}

function triggerScreenShake(durationFrames = 22, magnitude = 10) {
  screenShakeTimer = durationFrames;
  screenShakeMagnitude = magnitude;
}

function initPinkBgShapes() {
  pinkBgShapes = [];
  for (let i = 0; i < 42; i++) pinkBgShapes.push(new LightPinkHeartOrStar());
}

function initStage5SummaryDecors() {
  stage5SummaryDecorItems = [];
  for (let i = 0; i < 36; i++) stage5SummaryDecorItems.push(new SummaryHeartBubble());
}

function buildShuffledStage2Queue() {
  let indices = stage2Questions.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  if (indices.length > 1 && indices[0] === lastQuestionIndex) {
    [indices[0], indices[1]] = [indices[1], indices[0]];
  }
  stage2QuestionQueue = indices.slice(0, STAGE2_TOTAL_QUESTIONS);
}

function buildShuffledStage3Queue() {
  let indices = stage3ChoiceQuestions.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  stage3QuestionQueue = indices.slice(0, STAGE3_TOTAL_QUESTIONS);
}

function getStage2GroundTopY() { return max(150, (height || windowHeight || 600) - STAGE2_PLATFORM_H); }
function getStage3GroundTopY() { return max(150, (height || windowHeight || 600) - STAGE3_PLATFORM_H); }
function getStage4GroundTopY() { return max(165, (height || windowHeight || 600) - STAGE4_PLATFORM_H); }

function drawPlatformDirectionalControls(groundTopY, platformH, showJump = true) {
  if (!(isTouchOrMobileOrTablet || isMobileDevice || isTabletDevice)) return;

  let btnH = min(40, max(32, platformH * 0.36));
  let btnW = min(116, max(78, width * 0.24));
  let gap = min(16, max(8, width * 0.03));
  let btnY = groundTopY + platformH - btnH / 2 - 8;
  let totalW = showJump ? (btnW * 3 + gap * 2) : (btnW * 2 + gap);
  let startX = width / 2 - totalW / 2 + btnW / 2;

  platformLeftBtn = { x: startX, y: btnY, w: btnW, h: btnH };
  platformJumpBtn = { x: startX + btnW + gap, y: btnY, w: btnW, h: btnH };
  platformRightBtn = { x: showJump ? (startX + (btnW + gap) * 2) : (startX + btnW + gap), y: btnY, w: btnW, h: btnH };

  const drawKey = (btn, label, active) => {
    push(); translate(btn.x, btn.y);
    stroke(188, 72, 98); strokeWeight(2);
    fill(active ? color(255, 152, 174) : color(255, 250, 248));
    rect(0, 0, btn.w, btn.h, 12);
    noStroke(); fill(active ? color(92, 22, 38) : color(132, 42, 62));
    textSize(getFittedSingleLineSize(label, btn.w - 10, 13.5, 10.5));
    textStyle(BOLD); textAlign(CENTER, CENTER); text(label, 0, 1);
    pop();
  };

  drawKey(platformLeftBtn, '← 左鍵', touchLeftHeld || keyIsDown(LEFT_ARROW) || keyIsDown(65));
  if (showJump) drawKey(platformJumpBtn, '↑ 上鍵', touchJumpLatch || keyIsDown(UP_ARROW) || keyIsDown(87) || keyIsDown(32));
  drawKey(platformRightBtn, '右鍵 →', touchRightHeld || keyIsDown(RIGHT_ARROW) || keyIsDown(68));
}

function handlePlatformControlPressAt(px, py) {
  if (!(isTouchOrMobileOrTablet || isMobileDevice || isTabletDevice)) return false;
  if (isPointInsideButton(px, py, platformLeftBtn)) { touchLeftHeld = true; return true; }
  if (isPointInsideButton(px, py, platformRightBtn)) { touchRightHeld = true; return true; }
  if (isPointInsideButton(px, py, platformJumpBtn)) { touchJumpLatch = true; touchJumpTriggerCount++; return true; }
  return false;
}

function releasePlatformTouchControls() {
  touchLeftHeld = false; touchRightHeld = false; touchJumpLatch = false;
}

function consumePlatformJumpTrigger() {
  if (touchJumpTriggerCount > 0) { touchJumpTriggerCount--; return true; }
  return false;
}

// --- 初始化與切換 ---
function initStage2Game() {
  let groundTopY = getStage2GroundTopY();
  starScore = 0; hasEarnedStar = false; answeredCount = 0;
  activeQuestion = null; screenShakeTimer = 0; screenShakeMagnitude = 0;
  fallingItems = []; fallSpawnTimer = 20;
  releasePlatformTouchControls(); touchJumpTriggerCount = 0;
  buildShuffledStage2Queue(); initPinkBgShapes();
  player.w = 72; player.h = PLAYER_DISPLAY_HEIGHT;
  player.x = width / 2; player.y = groundTopY - player.h / 2;
  player.vx = 0; player.vy = 0; player.facing = 1; player.onGround = true; player.invulnTimer = 0;
}

function initStage3Game() {
  let groundTopY = getStage3GroundTopY();
  stage3BgScrollX = 0; stage3AnsweredCount = 0; activeChoiceQuestion = null;
  chestToastTimer = 0; chestToastText = ''; hasTriggeredNpcQuiz = false; anyChestTouched = false;
  flyingStars = []; screenShakeTimer = 0; screenShakeMagnitude = 0;
  releasePlatformTouchControls(); touchJumpTriggerCount = 0;
  buildShuffledStage3Queue();

  stage3Player.w = 72; stage3Player.h = PLAYER_DISPLAY_HEIGHT;
  stage3Player.x = max(80, width * 0.14); stage3Player.y = groundTopY - stage3Player.h / 2;
  stage3Player.vx = 0; stage3Player.vy = 0; stage3Player.facing = 1; stage3Player.onGround = true;

  stage3Npc.w = 112; stage3Npc.h = 96;
  stage3Npc.x = min(width - 86, width * 0.86); stage3Npc.y = groundTopY - stage3Npc.h / 2;

  let lootPair = random() < 0.5 ? ['star', 'penalty'] : ['penalty', 'star'];
  let midBaseY = constrain(height * 0.5, 185, groundTopY - 125);
  let centerSpreadX = min(140, width * 0.17);
  stage3Chests = [
    { baseX: width / 2 - centerSpreadX, baseY: midBaseY, x: width / 2 - centerSpreadX, y: midBaseY, w: 104, h: 96, opened: false, closedByPenalty: false, loot: lootPair[0], bobPhase: 0, bobAmp: 16 },
    { baseX: width / 2 + centerSpreadX, baseY: midBaseY, x: width / 2 + centerSpreadX, y: midBaseY, w: 104, h: 96, opened: false, closedByPenalty: false, loot: lootPair[1], bobPhase: PI, bobAmp: 16 }
  ];
}

function spawnStage4PlatformFeaturesUpTo(targetWorldX) {
  while (nextStage4FeatureWorldX < targetWorldX) {
    let obsSize = 54, stackRoll = random();
    stage4DropObstacles.push({ worldX: nextStage4FeatureWorldX, offsetY: 0, size: obsSize, hit: false });
    if (stackRoll < 0.42) {
      stage4DropObstacles.push({ worldX: nextStage4FeatureWorldX + random(-6, 6), offsetY: obsSize * 0.86 + random(2, 8), size: obsSize, hit: false });
    }
    obstaclesSinceLastChest++;
    if (obstaclesSinceLastChest >= chestSpawnIntervalObstacles) {
      let chestWorldX = nextStage4FeatureWorldX + random(330, 430);
      stage4Chests.push({ worldX: chestWorldX, w: 112, h: 96, triggered: false, bobPhase: random(TWO_PI) });
      obstaclesSinceLastChest = 0;
      chestSpawnIntervalObstacles = floor(random(5, 7));
      nextStage4FeatureWorldX = chestWorldX + random(360, 520);
    } else {
      nextStage4FeatureWorldX += random([235, 310, 395, 485, 560]) + random(-35, 45);
    }
  }
}

function initStage4Game() {
  let groundTopY = getStage4GroundTopY();
  stage4BgScrollX = 0; stage4AnsweredCount = 0; stage4McqDone = false; stage4TfDone = false;
  activeStage4Question = null; screenShakeTimer = 0; screenShakeMagnitude = 0; stage4JumpKeyLatch = false;
  releasePlatformTouchControls(); touchJumpTriggerCount = 0;

  stage4Player.w = 72; stage4Player.h = PLAYER_DISPLAY_HEIGHT;
  stage4Player.x = max(115, width * 0.22); stage4Player.y = groundTopY - stage4Player.h / 2;
  stage4Player.vx = STAGE4_AUTO_SCROLL_SPEED; stage4Player.vy = 0; stage4Player.facing = 1;
  stage4Player.onGround = true; stage4Player.jumpsUsed = 0; stage4Player.maxJumps = 2; stage4Player.invulnTimer = 0;

  stage4DropObstacles = []; stage4Chests = []; obstaclesSinceLastChest = 0; chestSpawnIntervalObstacles = 5;
  nextStage4FeatureWorldX = stage4Player.x + max(420, width * 0.48);
  spawnStage4PlatformFeaturesUpTo(stage4BgScrollX + width * 2.8);
}

function initStage5Game(openSummaryDirectly = false) {
  isPlayingStage2 = false; isPlayingStage3 = false; isPlayingStage4 = false; isPlayingStage5 = true;
  selectedStageIndex = null;
  if (openSummaryDirectly && completedStages[4] && stage5Queue.length === STAGE5_TOTAL_QUESTIONS) {
    stage5CompletedSummary = true;
    stage5SummaryPhase = 'second_card';
    stage5FirstCardPopScale = 1.0;
    stage5FirstCardMoveProgress = 1.0;
    stage5SecondCardPopScale = 1.0;
    stage5SecondCardPopSoundPlayed = true;
    enlargedSummaryCardKey = null;
    initStage5SummaryDecors();
    return;
  }
  stage5Gender = null; stage5Title = ''; stage5Queue = [];
  stage5CurrentIndex = 0; stage5ActiveQuestion = null; stage5SelectedOptionIdx = -1;
  stage5FeedbackTimer = 0; stage5FeedbackText = ''; stage5FeedbackIsCorrect = false;
  stage5CompletedSummary = false; stage5Score = 0; stage5CorrectCount = 0;
  stage5SummaryPhase = 'stars'; stage5SummaryTimer = 0; stage5SummaryStars = [];
  stage5BigStarScale = 0; stage5BigStarExplodeParticles = []; stage5FirstCardPopScale = 0;
  stage5FirstCardMoveProgress = 0; stage5SecondCardPopScale = 0; stage5SecondCardPopSoundPlayed = false;
  stage5DownloadToastTimer = 0; stage5DownloadToastText = ''; enlargedSummaryCardKey = null;
  screenShakeTimer = 0; screenShakeMagnitude = 0;
}

function startStage5QuizForGender(gender) {
  stage5Gender = gender;
  let sourceBank = gender === 'male' ? stage5MaleQuestions : stage5FemaleQuestions;
  stage5Title = gender === 'male' ? '生理期男友求生指南｜情境測驗' : '生理期照護知識測驗';

  let indices = sourceBank.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  stage5Queue = indices.slice(0, STAGE5_TOTAL_QUESTIONS).map((bankIdx) => ({
    q: sourceBank[bankIdx].q,
    options: sourceBank[bankIdx].options.slice(),
    answerIndex: sourceBank[bankIdx].answerIndex
  }));

  stage5Score = 0; stage5CorrectCount = 0; stage5CurrentIndex = 0;
  stage5SelectedOptionIdx = -1; stage5FeedbackTimer = 0; stage5FeedbackText = '';
  stage5CompletedSummary = false; enlargedSummaryCardKey = null;
  stage5ActiveQuestion = stage5Queue[0] || null;
}

function getStage5SummaryLayout() {
  let centerX = width / 2;
  let topTitleY = max(56, height * 0.1);
  let correctCountY = topTitleY + 46;
  let starRowY = correctCountY + 42;
  let centerStageY = max(starRowY + 125, height * 0.56);
  return { centerX, topTitleY, correctCountY, starRowY, centerStageY };
}

function startStage5CompletionSummary() {
  completedStages[4] = true;
  stage5CompletedSummary = true;
  stage5ActiveQuestion = null;
  enlargedSummaryCardKey = null;
  stage5SummaryPhase = 'stars';
  stage5SummaryTimer = 0;
  stage5BigStarScale = 0;
  stage5BigStarExplodeParticles = [];
  stage5FirstCardPopScale = 0;
  stage5FirstCardMoveProgress = 0;
  stage5SecondCardPopScale = 0;
  stage5SecondCardPopSoundPlayed = false;
  initStage5SummaryDecors();

  let layout = getStage5SummaryLayout();
  let starCount = max(0, starScore);
  let availW = min(width * 0.78, 460);
  let spacing = starCount > 1 ? min(44, availW / (starCount - 1)) : 0;
  let startX = layout.centerX - (spacing * (starCount - 1)) / 2;

  stage5SummaryStars = [];
  for (let i = 0; i < starCount; i++) {
    let tx = startX + i * spacing;
    stage5SummaryStars.push({ index: i, progress: 0, scale: 0, x: tx, y: layout.starRowY, targetX: tx, targetY: layout.starRowY });
  }
}

function getStarRewardCardSpec(starsEarned) {
  if (starsEarned >= 9) {
    return { fileName: '生理小高手.png', label: '生理小高手', rangeText: '前四關累計 9 ～ 10 顆星', img: masterCardLoaded && masterCardImg ? masterCardImg : null, accentColor: color(214, 92, 122), bgTint: color(255, 244, 246) };
  }
  if (starsEarned >= 5) {
    return { fileName: '生理見習生.png', label: '生理見習生', rangeText: '前四關累計 5 ～ 8 顆星', img: apprenticeCardLoaded && apprenticeCardImg ? apprenticeCardImg : null, accentColor: color(198, 108, 128), bgTint: color(255, 247, 244) };
  }
  return { fileName: '生理菜鳥.png', label: '生理菜鳥', rangeText: '前四關累計 1 ～ 4 顆星（目前 ' + starsEarned + ' 顆）', img: rookieCardLoaded && rookieCardImg ? rookieCardImg : null, accentColor: color(182, 118, 132), bgTint: color(255, 249, 247) };
}

function getStage5ScoreCardSpec(genderVal, scoreVal, correctCountVal) {
  if (genderVal === 'female') {
    if (correctCountVal >= 8) return { fileName: 'Good.png', label: 'Good', rangeText: '女生測驗答對 8 ～ 10 題', img: goodCardLoaded && goodCardImg ? goodCardImg : null, accentColor: color(76, 168, 118), bgTint: color(242, 255, 247) };
    if (correctCountVal >= 5) return { fileName: '觀念有待加強.png', label: '觀念有待加強', rangeText: '女生測驗答對 5 ～ 7 題', img: improveCardLoaded && improveCardImg ? improveCardImg : null, accentColor: color(218, 146, 62), bgTint: color(255, 250, 240) };
    return { fileName: '你在開玩笑嗎.png', label: '你在開玩笑嗎', rangeText: '女生測驗答對 1 ～ 4 題', img: jokeCardLoaded && jokeCardImg ? jokeCardImg : null, accentColor: color(212, 82, 108), bgTint: color(255, 243, 246) };
  }
  if (scoreVal >= 70) return { fileName: '貼心暖男.png', label: '貼心暖男', rangeText: '男生測驗 70 ～ 100 分', img: warmGuyCardLoaded && warmGuyCardImg ? warmGuyCardImg : null, accentColor: color(216, 98, 124), bgTint: color(255, 244, 247) };
  return { fileName: '鋼鐵直男.png', label: '鋼鐵直男', rangeText: '男生測驗 0 ～ 60 分', img: straightGuyCardLoaded && straightGuyCardImg ? straightGuyCardImg : null, accentColor: color(86, 126, 184), bgTint: color(242, 248, 255) };
}

function spawnStage5BigStarExplosion(cx, cy) {
  stage5BigStarExplodeParticles = [];
  const colors = [color(255, 214, 66), color(255, 134, 162), color(255, 242, 162), color(246, 102, 136), color(255, 188, 76)];
  for (let i = 0; i < 52; i++) {
    let angle = (TWO_PI * i) / 52 + random(-0.1, 0.1);
    let speed = random(3.0, 10.2);
    stage5BigStarExplodeParticles.push({
      x: cx, y: cy, vx: cos(angle) * speed, vy: sin(angle) * speed - random(1.0, 3.2),
      size: random(8, 18), rot: random(TWO_PI), vRot: random(-0.22, 0.22),
      life: 1.0, decay: random(0.018, 0.032), col: random(colors), isStar: i % 2 === 0
    });
  }
}

function updateStage5SummaryAnimation() {
  if (!stage5CompletedSummary) return;
  if (stage5DownloadToastTimer > 0) stage5DownloadToastTimer--;
  for (let dec of stage5SummaryDecorItems) dec.update();

  let layout = getStage5SummaryLayout();
  let starCount = stage5SummaryStars.length;
  let availW = min(width * 0.78, 460);
  let spacing = starCount > 1 ? min(44, availW / (starCount - 1)) : 0;
  let startX = layout.centerX - (spacing * (starCount - 1)) / 2;

  for (let i = 0; i < stage5SummaryStars.length; i++) {
    stage5SummaryStars[i].targetX = startX + i * spacing;
    stage5SummaryStars[i].targetY = layout.starRowY;
  }

  stage5SummaryTimer++;

  if (stage5SummaryPhase === 'stars') {
    let allDone = true;
    for (let i = 0; i < stage5SummaryStars.length; i++) {
      let st = stage5SummaryStars[i];
      if (stage5SummaryTimer >= i * 10) {
        st.progress = min(1, st.progress + 0.065);
        let p = st.progress;
        st.scale = p < 0.55 ? lerp(0, 1.65, 1 - pow(1 - p / 0.55, 2)) : lerp(1.65, 1.0, 1 - pow(1 - (p - 0.55) / 0.45, 2));
        let moveT = constrain((p - 0.25) / 0.75, 0, 1);
        let easeMove = 1 - pow(1 - moveT, 3);
        st.x = lerp(layout.centerX, st.targetX, easeMove);
        st.y = lerp(layout.centerStageY, st.targetY, easeMove) - sin(easeMove * PI) * 24;
        if (p < 1) allDone = false;
      } else allDone = false;
    }
    if (allDone && stage5SummaryTimer > starCount * 10 + 12) {
      stage5SummaryPhase = 'big_star_pop'; stage5SummaryTimer = 0; stage5BigStarScale = 0.1;
    }
  } else if (stage5SummaryPhase === 'big_star_pop') {
    let t = min(1, stage5SummaryTimer / 24);
    stage5BigStarScale = lerp(0.15, 1.35, 1 - pow(1 - t, 2));
    if (stage5SummaryTimer >= 28) {
      stage5SummaryPhase = 'big_star_explode'; stage5SummaryTimer = 0;
      triggerScreenShake(20, 10); playBigStarPopSound();
      spawnStage5BigStarExplosion(layout.centerX, layout.centerStageY);
    }
  } else if (stage5SummaryPhase === 'big_star_explode') {
    stage5BigStarScale = lerp(1.35, 2.2, 0.25);
    for (let i = stage5BigStarExplodeParticles.length - 1; i >= 0; i--) {
      let pt = stage5BigStarExplodeParticles[i];
      pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.2; pt.rot += pt.vRot; pt.life -= pt.decay;
      if (pt.life <= 0) stage5BigStarExplodeParticles.splice(i, 1);
    }
    if (stage5SummaryTimer >= 18) {
      stage5SummaryPhase = 'first_card'; stage5SummaryTimer = 0; stage5FirstCardPopScale = 0.2; stage5FirstCardMoveProgress = 0;
    }
  } else if (stage5SummaryPhase === 'first_card') {
    stage5FirstCardPopScale = lerp(stage5FirstCardPopScale, 1.0, 0.22);
    if (abs(1.0 - stage5FirstCardPopScale) < 0.015) stage5FirstCardPopScale = 1.0;
    for (let i = stage5BigStarExplodeParticles.length - 1; i >= 0; i--) {
      let pt = stage5BigStarExplodeParticles[i];
      pt.x += pt.vx * 0.85; pt.y += pt.vy * 0.85; pt.vy += 0.16; pt.rot += pt.vRot; pt.life -= pt.decay * 1.1;
      if (pt.life <= 0) stage5BigStarExplodeParticles.splice(i, 1);
    }
    if (stage5SummaryTimer > 180) {
      stage5FirstCardMoveProgress = min(1, stage5FirstCardMoveProgress + 0.045);
      if (stage5FirstCardMoveProgress >= 1) {
        stage5SummaryPhase = 'second_card'; stage5SummaryTimer = 0; stage5SecondCardPopScale = 0.2;
        if (!stage5SecondCardPopSoundPlayed) { stage5SecondCardPopSoundPlayed = true; playBigStarPopSound(); }
      }
    }
  } else if (stage5SummaryPhase === 'second_card') {
    if (!stage5SecondCardPopSoundPlayed) { stage5SecondCardPopSoundPlayed = true; playBigStarPopSound(); }
    stage5SecondCardPopScale = lerp(stage5SecondCardPopScale, 1.0, 0.22);
    if (abs(1.0 - stage5SecondCardPopScale) < 0.015) stage5SecondCardPopScale = 1.0;
  }
}

function drawSummaryStarItem(sx, sy, sScale) {
  if (sScale <= 0.01) return;
  push(); translate(sx, sy); scale(sScale);
  drawingContext.shadowBlur = 12; drawingContext.shadowColor = 'rgba(255, 204, 48, 0.7)';
  noStroke(); fill(255, 216, 78);
  beginShape();
  for (let i = 0; i < 10; i++) {
    let ang = -HALF_PI + (i * PI) / 5;
    let r = i % 2 === 0 ? 15 : 6.8;
    vertex(cos(ang) * r, sin(ang) * r);
  }
  endShape(CLOSE);
  drawingContext.shadowBlur = 0; pop();
}

function drawStage5BigStar(cx, cy, sScale, alphaVal = 255) {
  if (sScale <= 0.02 || alphaVal <= 0) return;
  push(); translate(cx, cy); scale(sScale); rotate(sin(frameCount * 0.08) * 0.08);
  drawingContext.shadowBlur = 24; drawingContext.shadowColor = 'rgba(255, 196, 36, 0.75)';
  noStroke(); fill(255, 214, 68, alphaVal);
  beginShape();
  for (let i = 0; i < 10; i++) {
    let ang = -HALF_PI + (i * PI) / 5;
    let r = i % 2 === 0 ? 76 : 34;
    vertex(cos(ang) * r, sin(ang) * r);
  }
  endShape(CLOSE);
  drawingContext.shadowBlur = 0; pop();
}

function drawStage5BigStarExplosionParticles() {
  for (let pt of stage5BigStarExplodeParticles) {
    push(); translate(pt.x, pt.y); rotate(pt.rot); noStroke();
    fill(color(red(pt.col), green(pt.col), blue(pt.col), pt.life * 255));
    if (pt.isStar) {
      let r = pt.size * 0.65;
      beginShape();
      for (let i = 0; i < 10; i++) {
        let ang = -HALF_PI + (i * PI) / 5;
        let rad = i % 2 === 0 ? r : r * 0.45;
        vertex(cos(ang) * rad, sin(ang) * rad);
      }
      endShape(CLOSE);
    } else rect(0, 0, pt.size, pt.size * 0.75, 3);
    pop();
  }
}

function drawSingleRewardPngCard(cx, cy, boxW, boxH, spec, topBadgeText, bottomHintText) {
  push(); translate(cx, cy); rectMode(CENTER); textAlign(CENTER, CENTER);
  drawingContext.shadowBlur = 18; drawingContext.shadowColor = 'rgba(198, 98, 120, 0.28)';
  if (spec.img && spec.img.width > 0 && spec.img.height > 0) {
    let availH = max(70, boxH - 30), availW = max(90, boxW - 10);
    let ratio = min(availW / spec.img.width, availH / spec.img.height);
    noStroke(); fill(168, 68, 90);
    textSize(getFittedSingleLineSize(topBadgeText, boxW - 8, 12.5, 9.5)); textStyle(BOLD);
    text(topBadgeText, 0, -(spec.img.height * ratio) / 2 - 11);
    noTint(); image(spec.img, 0, 6, spec.img.width * ratio, spec.img.height * ratio);
  } else {
    stroke(spec.accentColor); strokeWeight(2.5); fill(spec.bgTint); rect(0, 0, boxW, boxH, 20);
    noStroke(); fill(194, 52, 84); textSize(20); textStyle(BOLD); text('【' + spec.label + '】', 0, -boxH * 0.05);
    fill(112, 66, 76); textSize(13); textStyle(NORMAL); text(bottomHintText, 0, boxH * 0.22);
  }
  drawingContext.shadowBlur = 0; pop();
}

function drawEnlargedSummaryCardOverlay(starCardSpec, quizCardSpec) {
  if (!enlargedSummaryCardKey) return;
  const spec = enlargedSummaryCardKey === 'first' ? starCardSpec : quizCardSpec;
  const badgeText = (enlargedSummaryCardKey === 'first' ? '星星卡片・' : '第五關卡片・') + spec.label + '（點一下縮小）';
  const maxBoxW = min(width * 0.88, 540), maxBoxH = min(height * 0.78, 560);
  push(); noStroke(); fill(78, 34, 46, 178); rect(width / 2, height / 2, width, height);
  drawSingleRewardPngCard(width / 2, height / 2 - 10, maxBoxW, maxBoxH, spec, badgeText, spec.rangeText);
  fill(255, 248, 250); textSize(13.5); textStyle(BOLD);
  text('點擊卡片或空白處即可關閉放大', width / 2, height / 2 + maxBoxH / 2 + 18); pop();
}

function drawCardDownloadButton(btnObj, bx, by, bw, bh, labelText = '儲存下載') {
  btnObj.x = bx; btnObj.y = by; btnObj.w = bw; btnObj.h = bh;
  let isHover = isMouseInsideButton(btnObj);
  push(); translate(bx, by); stroke(196, 84, 108); strokeWeight(2);
  fill(isHover ? color(255, 168, 182) : color(255, 248, 244)); rect(0, 0, bw, bh, bh / 2);
  noStroke(); fill(138, 38, 62); textSize(getFittedSingleLineSize(labelText, bw - 12, 12.5, 10)); textStyle(BOLD);
  text(labelText, 0, 1); pop();
}

function returnToSecondPage() {
  isPlayingStage2 = false; isPlayingStage3 = false; isPlayingStage4 = false; isPlayingStage5 = false;
  activeQuestion = null; activeChoiceQuestion = null; activeStage4Question = null; stage5ActiveQuestion = null;
  enlargedSummaryCardKey = null; fallingItems = []; flyingStars = []; screenShakeTimer = 0;
  releasePlatformTouchControls(); isGameStarted = true; selectedStageIndex = null; showStarDepletedModal = true;
}

function drawDeviceOrientationGuideOverlay() {
  if (isTabletDevice && isPortraitOrientation()) {
    push(); noStroke(); fill(255, 242, 246, 242); rect(width / 2, height / 2, width, height);
    stroke(214, 118, 136); strokeWeight(2.5); fill(255, 251, 248); rect(width / 2, height / 2, min(width * 0.86, 460), 230, 24);
    noStroke(); fill(186, 56, 84); textSize(20); textStyle(BOLD); text('請將平板橫放遊玩', width / 2, height / 2 - 36);
    fill(118, 68, 78); textSize(14); textStyle(NORMAL); text('使用平板時請橫向放置，並以全螢幕模式進行遊戲。', width / 2, height / 2 + 24); pop();
    return true;
  }
  if (isMobileDevice && isLandscapeOrientation()) {
    push(); noStroke(); fill(255, 242, 246, 242); rect(width / 2, height / 2, width, height);
    stroke(214, 118, 136); strokeWeight(2.5); fill(255, 251, 248); rect(width / 2, height / 2, min(width * 0.86, 440), 220, 24);
    noStroke(); fill(186, 56, 84); textSize(19); textStyle(BOLD); text('請將手機轉為直向', width / 2, height / 2 - 34);
    fill(118, 68, 78); textSize(14); textStyle(NORMAL); text('使用手機時請直向遊玩，畫面會自動符合螢幕大小。', width / 2, height / 2 + 22); pop();
    return true;
  }
  return false;
}

function setup() {
  detectDeviceType();
  const { vw, vh } = getViewportSize();
  createCanvas(vw, vh);
  imageMode(CENTER); rectMode(CENTER); textAlign(CENTER, CENTER); textFont('sans-serif');
  cozyDecors = Array.from({ length: 28 }, () => new CozyDecor());
  buildRoadPoints();
  initPinkBgShapes();
  initStage5SummaryDecors();
  if (DEBUG_UNLOCK_ALL) { unlockedStageIndex = 4; completedStages = [true, true, true, true, true]; }
}

function draw() {
  textAlign(CENTER, CENTER); rectMode(CENTER); imageMode(CENTER);
  background(255, 240, 244);

  if (isGameStarted && isPlayingStage2) {
    push();
    if (screenShakeTimer > 0) { translate(sin(frameCount * 1.4) * screenShakeMagnitude * (screenShakeTimer / 22), 0); screenShakeTimer--; }
    drawStage2Screen();
    pop();
    drawDeviceOrientationGuideOverlay(); updateStage2CursorStyle(); return;
  }
  if (isGameStarted && isPlayingStage3) {
    push();
    if (screenShakeTimer > 0) { translate(sin(frameCount * 1.4) * screenShakeMagnitude * (screenShakeTimer / 22), 0); screenShakeTimer--; }
    drawStage3Screen();
    pop();
    drawDeviceOrientationGuideOverlay(); updateStage3CursorStyle(); return;
  }
  if (isGameStarted && isPlayingStage4) {
    push();
    if (screenShakeTimer > 0) { translate(sin(frameCount * 1.4) * screenShakeMagnitude * (screenShakeTimer / 22), 0); screenShakeTimer--; }
    drawStage4Screen();
    pop();
    drawDeviceOrientationGuideOverlay(); updateStage4CursorStyle(); return;
  }
  if (isGameStarted && isPlayingStage5) {
    push();
    if (screenShakeTimer > 0) { translate(sin(frameCount * 1.4) * screenShakeMagnitude * (screenShakeTimer / 22), 0); screenShakeTimer--; }
    drawStage5Screen();
    pop();
    drawDeviceOrientationGuideOverlay(); updateStage5CursorStyle(); return;
  }
  if (isGameStarted) {
    drawFullScreenStageMap();
    updateStageCursorStyle();
    if (selectedStageIndex !== null) drawStageDetailModal(selectedStageIndex);
    if (showStarDepletedModal) drawStarDepletedModal();
    drawDeviceOrientationGuideOverlay();
    return;
  }

  let floatOffsetY = sin(frameCount * 0.035) * 9;
  drawFullScreenBackground();
  let titleBottomY = drawTitleBanner(floatOffsetY);
  drawMenuButtons(titleBottomY, floatOffsetY);
  updateCursorStyle();
  if (showGuideModal) drawGuideModal();
  drawDeviceOrientationGuideOverlay();
}

// =====================================================================
// 第二頁面：像素風山坡探險地圖（蜿蜒道路＋立體關卡磚＋定位圖釘角色）
// 左坡：3 個坑洞（扭蛋彩蛋）｜右坡：3 個帳篷（小遊戲彩蛋）
// =====================================================================

// 道路中心線控制點（u：地圖寬比例，v：地圖高比例；由下往上）
const ROAD_CTRL = [
  [0.58, 0.98], [0.60, 0.89], [0.50, 0.77], [0.40, 0.65], [0.47, 0.57],
  [0.62, 0.47], [0.58, 0.37], [0.43, 0.29], [0.39, 0.21], [0.47, 0.11]
];
// 五個關卡在道路上的高度與文字牌方向（-1 左、1 右）
const STAGE_SPOTS = [
  { v: 0.89, side: -1 }, { v: 0.745, side: 1 }, { v: 0.585, side: -1 },
  { v: 0.43, side: 1 }, { v: 0.265, side: -1 }
];
const FLAG_SPOT = { u: 0.47, v: 0.11 };

// --- 彩蛋資料 ---
const PIT_DATA = [
  { u: 0.14, v: 0.755, name: '生理期用品區', title: '生理期用品區', sign: '用品扭蛋', style: 'supply', color: [232, 104, 132], items: [
    ['暖暖包', '貼在衣物外層，不要直接貼皮膚，避免燙傷。', 'warmer'],
    ['熱水袋', '外面包一層布，熱敷下腹部更舒服。', 'bottle'],
    ['日用衛生棉', '白天使用，建議約 2～4 小時更換一次。', 'dayPad'],
    ['夜用衛生棉', '比較長，睡覺時比較不怕側漏。', 'nightPad'],
    ['護墊', '經期前後量少時很方便。', 'liner'],
    ['生理褲', '搭配衛生棉使用，多一層安心。', 'pants'],
    ['衛生棉條', '置入式用品，請依說明使用並按時更換。', 'tampon'],
    ['月亮杯', '可重複使用，每次使用前後要做好清潔。', 'cup']] },
  { u: 0.12, v: 0.44, name: '暖心安慰區', title: '暖心安慰區', sign: '暖心扭蛋', style: 'comfort', color: [106, 132, 208], items: [
    ['休息券', '累了就休息，這不是偷懶。'],
    ['抱抱券', '今天的你，值得一個大大的擁抱。'],
    ['勇氣券', '不舒服就說出來，一點也不丟臉。'],
    ['陪伴券', '我不一定懂那種痛，但我願意陪你。'],
    ['溫柔券', '對自己說話，也要溫柔一點。'],
    ['放晴券', '今天辛苦了，明天慢慢來就好。'],
    ['任性券', '想吃點喜歡的東西？可以，你辛苦了。'],
    ['肯定券', '撐著不舒服完成今天的事，你很厲害。']] },
  { u: 0.16, v: 0.135, name: '想被嗆區', title: '想被嗆區', sign: '嗆辣扭蛋', style: 'roast', color: [226, 112, 58], items: [
    ['熬夜警告', '凌晨三點還不睡？你的子宮想申請換主人。'],
    ['忍痛大師', '痛成這樣還硬撐？獎盃沒有，快去休息。'],
    ['健忘冠軍', '又忘記記錄週期？下次突襲可別喊意外。'],
    ['包包空空', '衛生棉又忘了帶？你的包包只裝勇氣嗎？'],
    ['熱水達人', '只會說「多喝熱水」？熱水都聽到膩了。'],
    ['喝水提醒', '一整天沒喝水，你是在扮演仙人掌嗎？'],
    ['嘴硬認證', '嘴上說不痛，臉已經皺成一顆酸梅了。'],
    ['拖延本人', '痛到影響生活還不看醫生？預約，現在。']] }
];
const TENT_DATA = [
  { u: 0.86, v: 0.905, name: '足球帳篷', kind: 'soccer', color: [86, 150, 98] },
  { u: 0.86, v: 0.595, name: '登山帳篷', kind: 'climb', color: [196, 104, 70] },
  { u: 0.84, v: 0.215, name: '翻牌帳篷', kind: 'memory', color: [128, 100, 176] }
];
// 地圖上的小驚喜（點一下會冒出訊息）
const TINY_EGGS = [
  { u: 0.80, v: 0.09, msg: '水面冒出泡泡：記得多關心自己喔！' },
  { u: 0.27, v: 0.66, msg: '草叢裡有隻小兔子向你揮手！' },
  { u: 0.75, v: 0.68, msg: '石柱上刻著：生理期不是祕密，是常識。' },
  { u: 0.24, v: 0.95, msg: '你發現了四葉草，祝你今天順順利利！' }
];

const gachaCollected = PIT_DATA.map(() => new Set());
let mapBg = null;
let mapBgKey = '';
let roadPts = [];
let mapToastText = '';
let mapToastTimer = 0;
let freeRoam = false;
let eggScene = null; // 目前開啟中的扭蛋或小遊戲
let eggCloseBtn = { x: 0, y: 0, w: 0, h: 0 };
let eggActionBtn = { x: 0, y: 0, w: 0, h: 0 };
let eggExtraBtns = []; // 小遊戲內的其他按鈕（虛擬畫布座標）
let enterEggBtn = { x: 0, y: 0, w: 0, h: 0 };
let pitHitBoxes = PIT_DATA.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
let tentHitBoxes = TENT_DATA.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
let stageLabelBoxes = STAGE_SPOTS.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));

// 角色位置使用地圖比例座標，視窗縮放時不會跑掉
let mapExplorer = {
  initialized: false, u: 0.5, v: 0.9, walking: false, path: [],
  pendingAction: null, pendingTarget: null,
  jumpZ: 0, jumpVel: 0, lastCelebratedStage: -1
};

function allStagesCleared() { return completedStages.every(Boolean); }

function getMapFrame() {
  const top = 68;
  const h = max(250, height - top - 8);
  const w = min(width, max(360, h * 0.9));
  return { x: (width - w) / 2, y: top, w, h, k: constrain(min(w / 420, h / 640), 0.62, 1.35) };
}
function toScreen(u, v) { const f = getMapFrame(); return { x: f.x + u * f.w, y: f.y + v * f.h }; }

// 以 Catmull-Rom 曲線產生平滑道路（比例座標）
function buildRoadPoints() {
  roadPts = [];
  const P = ROAD_CTRL;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[min(P.length - 1, i + 2)];
    for (let s = 0; s < 16; s++) {
      const t = s / 16;
      const cr = (a, b, c, d) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
      roadPts.push({ u: cr(p0[0], p1[0], p2[0], p3[0]), v: cr(p0[1], p1[1], p2[1], p3[1]) });
    }
  }
  roadPts.push({ u: P[P.length - 1][0], v: P[P.length - 1][1] });
}
function roadIndexAtV(v) {
  let best = 0;
  for (let i = 1; i < roadPts.length; i++) if (Math.abs(roadPts[i].v - v) < Math.abs(roadPts[best].v - v)) best = i;
  return best;
}
function nearestRoadIndex(u, v) {
  const f = getMapFrame();
  let best = 0, bestD = Infinity;
  for (let i = 0; i < roadPts.length; i++) {
    const d = Math.hypot((roadPts[i].u - u) * f.w, (roadPts[i].v - v) * f.h);
    if (d < bestD) { bestD = d; best = i; }
  }
  return best;
}
function stageRoadPoint(i) { return roadPts[roadIndexAtV(STAGE_SPOTS[i].v)]; }

// --- 像素背景（只在視窗尺寸改變時重繪一次） ---
function seededNoise(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}
function invalidateMapBackground() { mapBgKey = ''; }

function buildMapBackground() {
  const PX = 3;
  const gw = Math.ceil(width / PX), gh = Math.ceil(height / PX);
  const f = getMapFrame();
  if (mapBg) removeGraphicsSafely(mapBg);
  mapBg = createGraphics(gw, gh);
  mapBg.pixelDensity(1);
  mapBg.loadPixels();
  const px = mapBg.pixels;
  const put = (x, y, c) => {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= gw || y >= gh) return;
    const i = (y * gw + x) * 4;
    px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = 255;
  };
  const block = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };

  const samples = roadPts.map((p) => ({ x: (f.x + p.u * f.w) / PX, y: (f.y + p.v * f.h) / PX }));
  const roadHalf = max(9, f.w * 0.078 / PX);
  const hillTop = { x: (f.x + FLAG_SPOT.u * f.w) / PX, y: (f.y + FLAG_SPOT.v * f.h) / PX };
  const horizon = (f.y + f.h * 0.17) / PX;

  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      const n = seededNoise(x, y);
      let d = Infinity;
      for (let i = 0; i < samples.length; i++) {
        const dx = x - samples[i].x, dy = y - samples[i].y;
        const q = dx * dx + dy * dy;
        if (q < d) d = q;
      }
      d = Math.sqrt(d);
      const summit = Math.hypot((x - hillTop.x) / 1.8, y - hillTop.y) < roadHalf * 1.15;
      const ridge = horizon + Math.sin(x * 0.07) * 4 + Math.sin(x * 0.19) * 2;
      let c;
      if (d < roadHalf || summit) {
        // 石板路：交錯六角石＋藍灰色陰影斑塊
        const row = Math.floor(y / 6), col = Math.floor((x + (row % 2) * 4) / 8);
        const seam = y % 6 === 0 || (x + (row % 2) * 4) % 8 === 0;
        const shade = Math.sin(x * 0.055 + y * 0.09) + Math.sin(x * 0.021 - y * 0.047) > 0.85;
        c = shade ? (seam ? [88, 100, 126] : [102, 112, 142]) : (seam ? [160, 112, 74] : [188, 134, 84]);
        if (!seam && seededNoise(col, row) > 0.7) c = [c[0] + 10, c[1] + 8, c[2] + 6];
      } else if (d < roadHalf + 1.6) {
        c = [222, 214, 170];
      } else if (y < ridge) {
        c = n > 0.985 ? [120, 158, 148] : [101, 133, 135];
      } else {
        const sideDist = Math.abs(x - (f.x + f.w / 2) / PX) / (f.w / PX);
        const wave = Math.sin(y * 0.11 + Math.sin(x * 0.06) * 2.4);
        c = sideDist + Math.sin(y * 0.06) * 0.035 + (n - 0.5) * 0.09 > 0.27 ? [92, 132, 88] : [128, 160, 90];
        if (wave > 0.93) c = [c[0] + 30, c[1] + 28, c[2] + 6]; // 山坡等高線
        if (n > 0.93) c = [c[0] - 16, c[1] - 14, c[2] - 10];
        else if (n < 0.05) c = [c[0] + 22, c[1] + 22, c[2] + 2];
      }
      put(x, y, c);
    }
  }

  // 水面上的方形石柱
  const pillar = (x, y, w, h) => {
    block(x, y, w, 5, [224, 172, 104]);
    block(x, y + 5, Math.ceil(w * 0.55), h, [94, 90, 94]);
    block(x + Math.ceil(w * 0.55), y + 5, Math.floor(w * 0.45), h, [122, 104, 80]);
    for (let i = -1; i <= w; i++) put(x + i, y + h + 5 + (i % 3 === 0 ? 1 : 0), [198, 216, 204]);
  };
  [[0.03, 0.03, 9, 13], [0.70, 0.02, 11, 22], [0.90, 0.08, 10, 12], [0.30, 0.01, 8, 8]].forEach((p) => {
    pillar(Math.round((f.x + p[0] * f.w) / PX), Math.round((f.y + p[1] * f.h) / PX), p[2], p[3]);
  });
  pillar(Math.round((f.x + 0.75 * f.w) / PX), Math.round((f.y + 0.665 * f.h) / PX), 9, 10);

  // 草叢（避開道路）
  const bush = (cx, cy, r, base, light) => {
    for (let j = -r; j <= r; j++) for (let i = -r * 1.5; i <= r * 1.5; i++) {
      const e = (i * i) / 2.25 + j * j;
      const jag = seededNoise(cx + i, cy + j) * r * r * 0.5;
      if (e + jag < r * r) put(cx + i, cy + j, j < -r * 0.15 && seededNoise(cy + j, cx + i) > 0.3 ? light : base);
    }
  };
  const tones = [[[190, 190, 74], [220, 216, 100]], [[62, 98, 88], [90, 128, 90]], [[126, 154, 62], [164, 182, 68]]];
  const bushCount = Math.round((gw * gh) / 900);
  for (let i = 0; i < bushCount; i++) {
    const x = Math.floor(seededNoise(i, 3.7) * gw);
    const y = Math.floor(horizon + seededNoise(i, 9.1) * (gh - horizon));
    const r = 3 + Math.floor(seededNoise(i, 5.3) * 5);
    if (samples.some((s) => Math.hypot(s.x - x, s.y - y) < roadHalf + r * 1.6)) continue;
    const t = tones[i % tones.length];
    bush(x, y, r, t[0], t[1]);
  }
  mapBg.updatePixels();
}

function drawMapBackdrop() {
  const key = width + 'x' + height;
  if (key !== mapBgKey) { buildMapBackground(); mapBgKey = key; }
  push();
  const ctx = drawingContext;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  imageMode(CORNER);
  image(mapBg, 0, 0, mapBg.width * 3, mapBg.height * 3);
  ctx.restore();
  // 水面閃光
  noStroke(); fill(236, 244, 224, 170); rectMode(CORNER);
  const f = getMapFrame();
  for (let i = 0; i < 14; i++) {
    if (sin(frameCount * 0.04 + i * 2.1) < 0.2) continue;
    rect(seededNoise(i, 1.3) * width, f.y + seededNoise(i, 2.9) * f.h * 0.12, 12, 3);
  }
  pop();
}

// --- 地圖物件繪製 ---
function drawIsoTile(x, y, w, topCol, sideCol, icon) {
  const h = w * 0.55, th = w * 0.14;
  const diamond = (cy, s) => quad(x, cy - (h / 2) * s, x + (w / 2) * s, cy, x, cy + (h / 2) * s, x - (w / 2) * s, cy);
  const slab = (cy, s) => {
    noStroke(); fill(sideCol);
    quad(x - (w / 2) * s, cy, x, cy + (h / 2) * s, x, cy + (h / 2) * s + th, x - (w / 2) * s, cy + th);
    quad(x + (w / 2) * s, cy, x, cy + (h / 2) * s, x, cy + (h / 2) * s + th, x + (w / 2) * s, cy + th);
    fill(topCol); stroke(255, 236, 210, 160); strokeWeight(1.2); diamond(cy, s);
  };
  slab(y, 1);
  slab(y - th, 0.7);
  noStroke(); fill(255, 248, 232);
  textSize(w * 0.2); textStyle(BOLD); text(icon, x, y - th);
}

function drawStageTiles(f) {
  const icons = ['知', 'OX', '選', '♥', 'QA'];
  for (let i = 0; i < stages.length; i++) {
    const p = stageRoadPoint(i), s = toScreen(p.u, p.v);
    const unlocked = i <= unlockedStageIndex, done = completedStages[i];
    const tw = 68 * f.k;
    stageNodes[i] = { x: s.x, y: s.y, w: tw, h: tw * 0.75 };

    push();
    if (unlocked && !done && i === unlockedStageIndex) {
      drawingContext.shadowBlur = 14 + sin(frameCount * 0.12) * 8;
      drawingContext.shadowColor = 'rgba(255, 226, 90, 0.95)';
    }
    drawIsoTile(s.x, s.y, tw,
      unlocked ? color(214, 138, 72) : color(178, 178, 180),
      unlocked ? color(150, 90, 48) : color(128, 128, 134),
      unlocked ? icons[i] : '鎖');
    drawingContext.shadowBlur = 0;

    const cw = constrain(f.w * 0.3, 104, 164), ch = max(36, 42 * f.k);
    let cx = s.x + STAGE_SPOTS[i].side * (tw / 2 + cw / 2 + 6);
    cx = constrain(cx, f.x + cw / 2 + 4, f.x + f.w - cw / 2 - 4);
    stageLabelBoxes[i] = { x: cx, y: s.y, w: cw, h: ch };
    stroke(unlocked ? color(124, 72, 52) : color(120, 120, 128)); strokeWeight(2.5);
    fill(unlocked ? color(255, 248, 232, 245) : color(222, 220, 224, 230));
    rect(cx, s.y, cw, ch, 6);
    noStroke(); fill(unlocked ? color(96, 40, 40) : color(100, 98, 106)); textStyle(BOLD);
    const title = stages[i].rankTag + ' ' + stages[i].shortLabel;
    textSize(getFittedSingleLineSize(title, cw - 10, 13 * f.k + 1, 9)); text(title, cx, s.y - ch * 0.18);
    fill(done ? color(42, 128, 80) : (unlocked ? color(176, 58, 70) : color(120, 118, 128)));
    textSize(max(9, 10.5 * f.k));
    text(done ? '✓ 已通關' : (unlocked ? '點擊前往' : '未解鎖'), cx, s.y + ch * 0.23);
    pop();
  }
}

function drawPit(i, f) {
  const d = PIT_DATA[i], s = toScreen(d.u, d.v), k = f.k;
  pitHitBoxes[i] = { x: s.x, y: s.y, w: 76 * k, h: 60 * k };
  push(); translate(s.x, s.y); scale(k);
  noStroke();
  fill(122, 100, 92); ellipse(0, 2, 70, 40);
  fill(78, 60, 62); ellipse(0, 0, 56, 30);
  fill(30, 22, 34); ellipse(0, 3, 44, 20);
  fill(150, 130, 116);
  [[-33, 2], [-22, 17], [24, 16], [34, -2], [6, -19]].forEach((r) => ellipse(r[0], r[1], 13, 9));
  // 每個坑洞的專屬標記：蘑菇／水晶／化石
  if (i === 0) {
    fill(246, 232, 214); rect(22, -18, 6, 13, 2);
    fill(218, 70, 82); arc(22, -23, 24, 20, PI, TWO_PI);
    fill(255); circle(18, -27, 4); circle(27, -26, 3);
  } else if (i === 1) {
    fill(142, 204, 244); triangle(16, -10, 23, -38, 29, -10);
    fill(196, 170, 250); triangle(25, -9, 34, -28, 36, -9);
  } else {
    fill(232, 90, 50); triangle(12, -12, 22, -42, 32, -12); ellipse(22, -15, 20, 14);
    fill(255, 208, 80); triangle(17, -12, 23, -30, 28, -12); ellipse(22.5, -13, 11, 8);
  }
  fill(255, 236, 130, 150 + sin(frameCount * 0.09 + i) * 100);
  textSize(15); textStyle(BOLD); text('？', -4, -10 + sin(frameCount * 0.06 + i) * 3);
  pop();
  drawEggTag(d.name, s.x, s.y + 29 * k, f);
}

function drawTent(i, f) {
  const d = TENT_DATA[i], s = toScreen(d.u, d.v), k = f.k;
  tentHitBoxes[i] = { x: s.x, y: s.y - 4 * k, w: 76 * k, h: 66 * k };
  push(); translate(s.x, s.y); scale(k);
  noStroke(); fill(40, 50, 40, 90); ellipse(0, 22, 78, 16);
  fill(d.color[0], d.color[1], d.color[2]); triangle(-36, 22, 0, -30, 36, 22);
  fill(255, 255, 255, 60); triangle(-36, 22, 0, -30, -16, 22);
  fill(52, 34, 40); triangle(-13, 22, 0, -8, 13, 22);
  stroke(96, 68, 48); strokeWeight(3); line(0, -30, 0, -40);
  noStroke(); fill(255, 214, 92); triangle(0, -41, 15, -37 + sin(frameCount * 0.1 + i) * 2, 0, -32);
  if (d.kind === 'soccer') { fill(255); circle(26, 18, 15); fill(30); circle(26, 18, 5); }
  if (d.kind === 'climb') { fill(226, 232, 236); triangle(18, 22, 28, 2, 38, 22); }
  if (d.kind === 'memory') { fill(255, 244, 224); rect(27, 14, 12, 17, 2); fill(214, 70, 100); circle(27, 14, 5); }
  pop();
  drawEggTag(d.name, s.x, s.y + 32 * k, f);
}

function drawEggTag(label, x, y, f) {
  push(); noStroke(); textStyle(BOLD); textSize(max(9.5, 11 * f.k));
  fill(36, 32, 40, 190); rect(x, y, textWidth(label) + 12, max(14, 16 * f.k), 8);
  fill(255, 244, 220); text(label, x, y + 0.5);
  pop();
}

function drawFinishFlag(f) {
  const s = toScreen(FLAG_SPOT.u, FLAG_SPOT.v), unlocked = completedStages[4];
  finishFlagNode = { x: s.x, y: s.y - 14 * f.k, w: 70 * f.k, h: 66 * f.k };
  push(); translate(s.x, s.y); scale(f.k);
  noStroke(); fill(60, 46, 44, 100); ellipse(0, 3, 54, 16);
  stroke(70, 44, 36); strokeWeight(4); line(0, 2, 0, -46);
  noStroke(); fill(unlocked ? color(238, 74, 100) : color(150, 146, 160));
  triangle(0, -46, 32 + sin(frameCount * 0.12) * 3, -36, 0, -24);
  fill(36, 32, 40, 200); rect(52, -10, 56, 17, 8);
  fill(255); textSize(10.5); textStyle(BOLD); text(unlocked ? '回結算' : '終點', 52, -9.5);
  pop();
}

// 參考圖 2：黑色定位圖釘＋角色頭像，(x, y) 為圖釘尖端
function drawMapExplorerPinAvatar(x, y, isMoving, k) {
  const bob = isMoving ? abs(sin(frameCount * 0.25)) * -5 : sin(frameCount * 0.06) * 2;
  const pinR = 24;
  push();
  translate(x, y);
  noStroke(); fill(30, 24, 30, 90); ellipse(0, 1, 26 * k, 8 * k);
  translate(0, bob);
  scale(k);
  translate(0, -(pinR + 11));
  fill(18, 18, 22);
  if (freeRoam) { stroke(255, 224, 90); strokeWeight(3.5); } else { stroke(255, 252, 248); strokeWeight(1.5); }
  beginShape();
  vertex(0, pinR + 11);
  bezierVertex(-pinR * 0.95, pinR * 0.15, -pinR * 1.05, -pinR * 1.35, 0, -pinR * 1.35);
  bezierVertex(pinR * 1.05, -pinR * 1.35, pinR * 0.95, pinR * 0.15, 0, pinR + 11);
  endShape(CLOSE);
  const headY = -pinR * 0.34;
  noStroke(); fill(248, 216, 146); circle(0, headY, pinR * 1.56);
  if (playerWalkLoaded && playerWalkImg && playerWalkImg.width > 0) {
    const frameW = playerWalkImg.width / PLAYER_WALK_FRAMES;
    const ctx = drawingContext;
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, headY, pinR * 0.74, 0, TWO_PI);
    ctx.clip();
    image(playerWalkImg, 0, headY + 9, pinR * 2.15, pinR * 2.15 * (playerWalkImg.height / frameW), 0, 0, frameW, playerWalkImg.height);
    ctx.restore();
  } else {
    fill(245, 196, 172); circle(0, headY - 2, 18);
    fill(54, 44, 48); arc(0, headY - 5, 20, 14, PI, TWO_PI);
    fill(78, 132, 212); rect(0, headY + 12, 24, 14, 6);
  }
  pop();
}

// --- 角色移動 ---
function triggerExplorerJump(power = -7.8) { mapExplorer.jumpVel = power; }

function updateExplorerJumpPhysics() {
  if (mapExplorer.jumpZ < 0 || mapExplorer.jumpVel < 0) {
    mapExplorer.jumpZ += mapExplorer.jumpVel;
    mapExplorer.jumpVel += 0.58;
    if (mapExplorer.jumpZ >= 0) { mapExplorer.jumpZ = 0; mapExplorer.jumpVel = 0; }
  }
}

function placeExplorerAtStage(i) {
  if (roadPts.length === 0) buildRoadPoints();
  const p = stageRoadPoint(i);
  Object.assign(mapExplorer, { initialized: true, u: p.u, v: p.v, walking: false, path: [], pendingAction: null, pendingTarget: null });
}

function enterStageMapAndSyncProgress(celebrateStageIdx = -1) {
  isGameStarted = true;
  selectedStageIndex = null;
  showStarDepletedModal = false;
  eggScene = null;
  freeRoam = false;
  mapExplorer.walking = false;
  mapExplorer.path = [];
  mapExplorer.pendingAction = null;
  if (celebrateStageIdx >= 0) {
    placeExplorerAtStage(celebrateStageIdx); // 從剛通關的磚塊出發，走向下一關
    triggerExplorerJump(-9.5);
  }
}

// 沿著道路走到目標附近，再走向目標點
function walkExplorerTo(target, action, actionTarget) {
  if (!mapExplorer.initialized) placeExplorerAtStage(unlockedStageIndex);
  const from = nearestRoadIndex(mapExplorer.u, mapExplorer.v);
  const to = nearestRoadIndex(target.u, target.v);
  const path = [];
  const step = to >= from ? 1 : -1;
  for (let i = from; i !== to; i += step) path.push(roadPts[i]);
  path.push(roadPts[to], { u: target.u, v: target.v });
  Object.assign(mapExplorer, { path, walking: true, pendingAction: action, pendingTarget: actionTarget });
}

function startExplorerWalkToStage(targetIdx, onArriveAction = 'stage') {
  if (targetIdx < 0 || targetIdx > unlockedStageIndex) return;
  if (roadPts.length === 0) buildRoadPoints();
  walkExplorerTo(stageRoadPoint(targetIdx), onArriveAction, targetIdx);
}

function walkExplorerToEgg(type, i) {
  const d = type === 'pit' ? PIT_DATA[i] : TENT_DATA[i];
  const f = getMapFrame();
  // 站在彩蛋靠道路的那一側
  walkExplorerTo({ u: d.u + (type === 'pit' ? 1 : -1) * 40 * f.k / f.w, v: d.v + 12 * f.k / f.h }, type, i);
}

function triggerStageNodeSelection(index) {
  freeRoam = false;
  if (index === 1) { isPlayingStage2 = true; initStage2Game(); return; }
  if (index === 2) { isPlayingStage3 = true; initStage3Game(); return; }
  if (index === 3) { isPlayingStage4 = true; initStage4Game(); return; }
  if (index === 4) { initStage5Game(false); return; }
  selectedStageIndex = index;
  knowledgePageIndex = 0;
}

function onExplorerArrive() {
  const act = mapExplorer.pendingAction, target = mapExplorer.pendingTarget;
  mapExplorer.walking = false;
  mapExplorer.pendingAction = null;
  if (act === null) return;
  triggerExplorerJump(-8.6);
  if (act === 'flag' && completedStages[4]) initStage5Game(true);
  else if (act === 'stage') triggerStageNodeSelection(target);
  else if (act === 'pit' || act === 'tent') openEggScene(act, target);
}

function updateMapExplorer() {
  updateExplorerJumpPhysics();
  if (!mapExplorer.initialized) placeExplorerAtStage(constrain(unlockedStageIndex, 0, stages.length - 1));
  if (eggScene || selectedStageIndex !== null || showStarDepletedModal) return;
  const f = getMapFrame();
  const speed = 3.6 * f.k;

  if (freeRoam) {
    let dx = (keyIsDown(RIGHT_ARROW) || keyIsDown(68) ? 1 : 0) - (keyIsDown(LEFT_ARROW) || keyIsDown(65) ? 1 : 0);
    let dy = (keyIsDown(DOWN_ARROW) || keyIsDown(83) ? 1 : 0) - (keyIsDown(UP_ARROW) || keyIsDown(87) ? 1 : 0);
    if (dx !== 0 || dy !== 0) {
      mapExplorer.path = []; mapExplorer.walking = false; mapExplorer.pendingAction = null;
      const len = Math.hypot(dx, dy);
      mapExplorer.u = constrain(mapExplorer.u + (dx / len) * speed / f.w, 0.03, 0.97);
      mapExplorer.v = constrain(mapExplorer.v + (dy / len) * speed / f.h, 0.08, 0.99);
      return;
    }
  }
  if (!mapExplorer.walking) return;

  let remain = speed;
  while (remain > 0 && mapExplorer.path.length > 0) {
    const t = mapExplorer.path[0];
    const dx = (t.u - mapExplorer.u) * f.w, dy = (t.v - mapExplorer.v) * f.h;
    const d = Math.hypot(dx, dy);
    if (d <= remain) { mapExplorer.u = t.u; mapExplorer.v = t.v; remain -= d; mapExplorer.path.shift(); }
    else { mapExplorer.u += (dx / d) * remain / f.w; mapExplorer.v += (dy / d) * remain / f.h; remain = 0; }
  }
  if (mapExplorer.path.length === 0) onExplorerArrive();
}

// 自由移動時，角色靠近哪個彩蛋
function getNearbyEgg() {
  const s = toScreen(mapExplorer.u, mapExplorer.v), f = getMapFrame();
  for (let i = 0; i < PIT_DATA.length; i++) if (dist(s.x, s.y, pitHitBoxes[i].x, pitHitBoxes[i].y) < 56 * f.k) return { type: 'pit', i, name: PIT_DATA[i].name };
  for (let i = 0; i < TENT_DATA.length; i++) if (dist(s.x, s.y, tentHitBoxes[i].x, tentHitBoxes[i].y) < 56 * f.k) return { type: 'tent', i, name: TENT_DATA[i].name };
  return null;
}

function drawFullScreenStageMap() {
  if (roadPts.length === 0) buildRoadPoints();
  const f = getMapFrame();
  drawMapBackdrop();
  for (let i = 0; i < PIT_DATA.length; i++) drawPit(i, f);
  for (let i = 0; i < TENT_DATA.length; i++) drawTent(i, f);
  drawStageTiles(f);
  drawFinishFlag(f);
  drawStageTopBar();

  // updateMapExplorer 可能切換到關卡畫面，需在繪製完地圖後執行
  updateMapExplorer();
  const s = toScreen(mapExplorer.u, mapExplorer.v);
  const onStage = !mapExplorer.walking && STAGE_SPOTS.some((_, i) => {
    const p = stageRoadPoint(i);
    return abs(p.u - mapExplorer.u) < 0.005 && abs(p.v - mapExplorer.v) < 0.005;
  });
  drawMapExplorerPinAvatar(s.x, s.y - (onStage ? 14 * f.k : 0) + mapExplorer.jumpZ, mapExplorer.walking, f.k);

  enterEggBtn = { x: 0, y: 0, w: 0, h: 0 };
  const near = freeRoam && !eggScene ? getNearbyEgg() : null;
  if (near) drawEggButton(enterEggBtn, width / 2, height - 30, 210, 40, '探索 ' + near.name + '（Enter）');
  if (mapToastTimer > 0) {
    mapToastTimer--;
    push(); textStyle(BOLD);
    const tw = min(width - 24, 420);
    textSize(getFittedSingleLineSize(mapToastText, tw - 20, 14, 10));
    noStroke(); fill(36, 32, 40, 225); rect(width / 2, height - 76, tw, 36, 18);
    fill(255, 244, 220); text(mapToastText, width / 2, height - 75);
    pop();
  }
  if (eggScene) drawEggScene();
}

function drawStageTopBar() {
  const cleared = completedStages.filter(Boolean).length;
  backBtn = { x: 16 + 57, y: 30, w: 114, h: 36 };
  drawEggButton(backBtn, backBtn.x, backBtn.y, 114, 36, '← 返回主選單');
  push();
  const pw = constrain(width - 156, 160, 330), px = max(width / 2, 140 + pw / 2);
  stroke(124, 72, 52); strokeWeight(2); fill(255, 248, 232, 240); rect(px, 30, pw, 36, 18);
  noStroke(); fill(96, 40, 40); textStyle(BOLD);
  const info = '進度 ' + cleared + '/5 ・ ★ ' + starScore;
  textSize(14); text(info, px, 31);
  if (allStagesCleared()) {
    const tip = freeRoam ? '自由探索中：點地面或用方向鍵移動' : '全部通關！點角色可開啟自由探索';
    const tw = min(width - 24, 330);
    textSize(getFittedSingleLineSize(tip, tw - 18, 13, 10));
    fill(36, 32, 40, 210); rect(width / 2, 62, tw, 24, 12);
    fill(255, 232, 130); text(tip, width / 2, 63);
  }
  pop();
}

function drawEggButton(btn, x, y, w, h, label, enabled = true) {
  Object.assign(btn, { x, y, w, h });
  push();
  stroke(124, 72, 52); strokeWeight(2);
  fill(!enabled ? color(214, 210, 212) : (isMouseInsideButton(btn) ? color(255, 190, 190) : color(255, 248, 232)));
  rect(x, y, w, h, h / 2);
  noStroke(); fill(96, 40, 40); textStyle(BOLD);
  textSize(getFittedSingleLineSize(label, w - 14, 14, 10)); text(label, x, y + 1);
  pop();
}

// =====================================================================
// 彩蛋視窗（像素風）：扭蛋三區＋足球／爬山／翻牌小遊戲
// 所有畫面都以 360×600 的虛擬畫布設計，再等比例縮放到螢幕
// =====================================================================
const VW = 360, VH = 600;

function getEggView() {
  const s = max(0.4, min((width - 12) / VW, (height - 12) / VH, 1.35));
  return { s, x: (width - VW * s) / 2, y: (height - VH * s) / 2 };
}
function toView(px, py) { const v = getEggView(); return { x: (px - v.x) / v.s, y: (py - v.y) / v.s }; }
function viewHover(btn) { const m = toView(mouseX, mouseY); return isPointInsideButton(m.x, m.y, btn); }

// --- 像素圖 ---
const PIX = {
  k: [58, 36, 44], w: [255, 250, 240], s: [250, 208, 176], h: [110, 66, 52], r: [226, 82, 100], p: [246, 150, 170],
  y: [255, 208, 80], o: [240, 146, 60], g: [110, 170, 96], b: [86, 132, 200], n: [150, 214, 236], v: [164, 130, 200],
  e: [170, 164, 176], d: [96, 92, 108], t: [188, 134, 84]
};
const SPRITES = {
  // 背著背包往上爬的登山女孩（背影）
  climber: [
    '.....kkkkkk.....', '...kkrrrrrrkk...', '..krrrrwwrrrrk..', '..krrrrrrrrrrk..', '.khhhhhhhhhhhhk.', '.khhhhhhhhhhhhk.',
    'kshhhhhhhhhhhhsk', 'kskhhhhhhhhhhksk', 'ks.kggggggggk.sk', 'kk.kgyyyyyygk.kk', '...kgyggggygk...', '...kgyyyyyygk...',
    '...kkggggggkk...', '...kbbbkkbbbk...', '...khhk..khhk...', '...kkkk..kkkk...'],
  // 守門員小熊
  keeper: [
    '.kkk........kkk.', 'kthtk......kthtk', 'kttkkkkkkkkkkttk', '.kttttttttttttk.', '.kttttttttttttk.', '.kttkttttttkttk.',
    '.ktpktwwwwtkptk.', '.kttttwkkwttttk.', '..kkttwwwwttkk..', 'kwwkkkkkkkkkkwwk', 'kwwkoooooooookwwk', '.kk.kooowwoook.kk',
    '....koooooooook.', '....kbbbbbbbbk..', '....kttk..kttk..', '....kkkk..kkkk..'],
  // 踢球女孩
  kicker: [
    '.....kkkkkk.....', '...kkhhhhhhkk...', '..khhhhhhhhhhk..', '.khhhhhhhhhhhhk.', '.khhsssssssshhk.', 'khhsssssssssshhk',
    'khhskksssskkshhk', 'khhspssssssps hhk', '.kkssssrrsssskk.', '...kkkkkkkkkk...', '..kskrrwwrrksk..', '..kskrrrrrrksk..',
    '...kkbbbbbbkk...', '....kssk.kssk...', '....kwwk.kwwk...', '...kkkk..kkkk...'],
  // AI 小貓機器人
  bot: [
    '..kk........kk..', '.kvvk......kvvk.', '.kvpvk....kvpvk.', '.kvvvvkkkkvvvvk.', 'kvvvvvvvvvvvvvvk', 'kvvkkkkkkkkkkvvk',
    'kvkknnkkkknnkkvk', 'kvkknnkkkknnkkvk', 'kvkkkkkppkkkkkvk', 'kvvkkkkkkkkkkvvk', '.kvvvvvvvvvvvvk.', '..kkkkkyykkkkk..',
    '...keeeyyeeek...', '...keeeeeeeek...', '....kdk..kdk....', '....kkk..kkk....'],
  bird: ['................', '..kk........kk..', '.kbbk......kbbk.', '.kbbbk.kk.kbbbk.', '..kbbbkbbkbbbk..', '...kkbbbbbbkk...',
    '.....kwkkwk.....', '.....kbyybk.....', '......kyyk......', '.......kk.......'],
  // ---- 生理期用品 ----
  warmer: ['................', '...kkkkkkkkkk...', '..kooooooooook..', '..koyyyyyyyyok..', '..koyyyryyyyok..', '..koyyrryyyyok..',
    '..koyyrrryryok..', '..koyrrorrrrok..', '..koyrooooryok..', '..koyyroorryok..', '..koyyyrrryyok..', '..koyyyyyyyyok..', '..kooooooooook..', '...kkkkkkkkkk...'],
  bottle: ['......kkkk......', '......kyyk......', '.....kkkkkk.....', '.....krrrrk.....', '...kkrrrrrrkk...', '..krrrrrrrrrrk..',
    '..krwrrrrrrrrk..', '..krwrpprpprrk..', '..krwppppppprk..', '..krrrppppprrk..', '..krrrrpppprrk..', '..krrrrrpprrrk..', '..krrrrrrrrrrk..', '...kkkkkkkkkk...'],
  dayPad: ['......kkkk......', '.....kwwwwk.....', '....kwwwwwwk....', '....kwppppwk....', '..kkkwpwwpwkkk..', '..kwwwpwwpwwwk..',
    '..kkkwpwwpwkkk..', '....kwpwwpwk....', '....kwppppwk....', '....kwwwwwwk....', '.....kwwwwk.....', '......kkkk......'],
  nightPad: ['.....kkkkkk.....', '....kwwwwwwk....', '....kwvvvvwk....', '..kkkwvwwvwkkk..', '..kwwwvwwvwwwk..', '..kkkwvwwvwkkk..',
    '....kwvwwvwk....', '....kwvwwvwk....', '...kwwvwwvwwk...', '..kwwwvvvvwwwk..', '..kwwwwwwwwwwk..', '...kwwwwwwwwk...', '....kkkkkkkk....', '.....y....y.....'],
  liner: ['................', '......kkkk......', '.....kwwwwk.....', '.....kwggwk.....', '.....kgwwgk.....', '.....kwggwk.....',
    '.....kgwwgk.....', '.....kwggwk.....', '.....kwwwwk.....', '......kkkk......'],
  pants: ['................', '..kkkkkkkkkkkk..', '..kvvvvvvvvvvk..', '..kwwwwwwwwwwk..', '..kvvvvvvvvvvk..', '..kvvvvppvvvvk..',
    '..kvvvppppvvvk..', '...kvvvppvvvk...', '....kvvvvvvk....', '.....kvvvvk.....', '.....kkkkkk.....'],
  tampon: ['......kkkk......', '.....kwwwwk.....', '.....kwwwwk.....', '.....kwwwwk.....', '.....kppppk.....', '.....kwwwwk.....',
    '.....kwwwwk.....', '.....kkkkkk.....', '.......bk.......', '......bk........', '.......bk.......', '........bk......'],
  cup: ['................', '..kkkkkkkkkkkk..', '..kppppppppppk..', '...kpwpppppppk..', '...kpwppppppk...', '....kpwppppk....',
    '....kppppppk....', '.....kppppk.....', '......kkkk......', '.......kk.......', '.......kk.......', '......kkkk......']
};

function drawSprite(name, cx, cy, unit) {
  const rows = SPRITES[name];
  const cols = rows[0].length;
  push(); noStroke(); rectMode(CORNER);
  const ox = cx - (cols * unit) / 2, oy = cy - (rows.length * unit) / 2;
  for (let j = 0; j < rows.length; j++) {
    for (let i = 0; i < rows[j].length; i++) {
      const c = PIX[rows[j][i]];
      if (!c) continue;
      fill(c[0], c[1], c[2]);
      rect(ox + i * unit, oy + j * unit, unit + 0.4, unit + 0.4);
    }
  }
  pop();
}

// 階梯狀像素外框（x, y 為左上角）
function pxBox(x, y, w, h, fillCol, lineCol = [96, 56, 42], u = 4) {
  push(); noStroke(); rectMode(CORNER);
  fill(...lineCol);
  rect(x + u, y, w - u * 2, h); rect(x, y + u, w, h - u * 2);
  fill(...fillCol);
  rect(x + u * 2, y + u, w - u * 4, h - u * 2); rect(x + u, y + u * 2, w - u * 2, h - u * 4);
  pop();
}

function pxButton(btn, x, y, w, h, label, enabled = true, tone = [255, 232, 186]) {
  Object.assign(btn, { x, y, w, h });
  const hot = enabled && viewHover(btn);
  pxBox(x - w / 2, y - h / 2 + 3, w, h, [96, 56, 42]);
  pxBox(x - w / 2, y - h / 2 + (hot ? 1 : 0), w, h, !enabled ? [200, 196, 196] : (hot ? [255, 204, 170] : tone));
  push(); noStroke(); fill(86, 38, 36); textStyle(BOLD);
  textSize(getFittedSingleLineSize(label, w - 16, 15, 10)); text(label, x, y + 1);
  pop();
}

function label(txt, x, y, size, col = [86, 38, 36], maxW = 320) {
  push(); noStroke(); fill(...col); textStyle(BOLD);
  textSize(getFittedSingleLineSize(txt, maxW, size, 9)); text(txt, x, y); pop();
}

function wrapLines(txt, maxW) {
  const lines = [];
  let line = '';
  for (const ch of String(txt)) {
    if (line && textWidth(line + ch) > maxW) {
      if ('，。！？、；：」）'.includes(ch)) { lines.push(line + ch); line = ''; }
      else { lines.push(line); line = ch; }
    } else line += ch;
  }
  if (line) lines.push(line);
  return lines;
}
function paragraph(txt, x, y, maxW, size, col, gap = 1.55) {
  push(); noStroke(); fill(...col); textSize(size); textStyle(BOLD);
  const lines = wrapLines(txt, maxW);
  lines.forEach((l, i) => text(l, x, y + i * size * gap));
  pop();
  return lines.length * size * gap;
}

// 與地圖相同色系的像素場景
function pxBush(x, y, u, dark = [126, 154, 62], light = [190, 196, 74]) {
  push(); noStroke(); rectMode(CORNER);
  fill(...dark); rect(x - 4 * u, y - u, 8 * u, 3 * u); rect(x - 3 * u, y - 3 * u, 6 * u, 2 * u);
  fill(...light); rect(x - 2 * u, y - 4 * u, 3 * u, 2 * u); rect(x - 3 * u, y - 2 * u, 2 * u, u); rect(x + u, y - 3 * u, 2 * u, u);
  pop();
}
function pxGround(x, y, w, h, scroll = 0, base = [128, 160, 90]) {
  push(); noStroke(); rectMode(CORNER);
  fill(...base); rect(x, y, w, h);
  for (let i = 0; i < (w * h) / 700; i++) {
    const gx = x + Math.floor(seededNoise(i, 4.2) * (w - 4) / 4) * 4;
    const gy = y + ((seededNoise(i, 8.8) * h + scroll) % max(4, h - 4));
    fill(...(i % 2 ? [92, 132, 88] : [164, 188, 100])); rect(gx, gy, 4, 4);
  }
  pop();
}
function pxPillar(x, y, w, h) {
  push(); noStroke(); rectMode(CORNER);
  fill(224, 172, 104); rect(x, y, w, 10);
  fill(94, 90, 94); rect(x, y + 10, w * 0.55, h);
  fill(122, 104, 80); rect(x + w * 0.55, y + 10, w * 0.45, h);
  pop();
}
function pxHeart(x, y, u, col = [226, 82, 100]) {
  push(); noStroke(); rectMode(CORNER); fill(...col);
  rect(x - 3 * u, y - 2 * u, 2 * u, u); rect(x + u, y - 2 * u, 2 * u, u);
  rect(x - 4 * u, y - u, 8 * u, 2 * u); rect(x - 3 * u, y + u, 6 * u, u);
  rect(x - 2 * u, y + 2 * u, 4 * u, u); rect(x - u, y + 3 * u, 2 * u, u);
  pop();
}
function pxStar(x, y, u, col = [255, 214, 80]) {
  push(); noStroke(); rectMode(CORNER); fill(...col);
  rect(x - u, y - 4 * u, 2 * u, 8 * u); rect(x - 4 * u, y - u, 8 * u, 2 * u); rect(x - 2 * u, y - 2 * u, 4 * u, 4 * u);
  pop();
}

// --- 開啟／重置 ---
function openEggScene(type, i) {
  releasePlatformTouchControls();
  if (type === 'pit') eggScene = { type: 'gacha', id: i, phase: 'idle', t: 0, result: -1 };
  else { eggScene = { type: TENT_DATA[i].kind, id: i }; resetMiniGame(); }
  eggActionBtn = { x: 0, y: 0, w: 0, h: 0 };
}

function resetMiniGame() {
  const g = eggScene;
  if (g.type === 'soccer') Object.assign(g, { phase: 'intro', t: 0, shot: 0, score: 0, goals: 0, msg: '', ball: null, keeperX: 180, aim: null, power: 0, star: newSoccerStar() });
  if (g.type === 'climb') Object.assign(g, { phase: 'intro', t: 0, frames: 0, meters: 0, lives: 3, lane: 0, x: 180, jump: 0, shield: false, invuln: 0, rows: [], dist: 0, scroll: 0, msg: '', msgT: 0 });
  if (g.type === 'memory') Object.assign(g, { phase: 'intro' });
}

function drawEggScene() {
  const g = eggScene, v = getEggView();
  const titles = { soccer: '足球射門大賽', climb: '勇闖高山', memory: '記憶翻牌對決' };
  push();
  noStroke(); fill(24, 20, 30, 190); rectMode(CORNER); rect(0, 0, width, height);
  translate(v.x, v.y); scale(v.s);
  textAlign(CENTER, CENTER);
  pxBox(0, 0, VW, VH, [255, 244, 222]);
  pxBox(46, 10, 268, 38, [214, 138, 72]);
  label(g.type === 'gacha' ? PIT_DATA[g.id].title : titles[g.type], 180, 30, 19, [255, 250, 236], 240);
  eggActionBtn = { x: 0, y: 0, w: 0, h: 0 };
  eggExtraBtns = [];
  if (g.type === 'gacha') drawGacha(g);
  else if (g.type === 'soccer') drawSoccer(g);
  else if (g.type === 'climb') drawClimb(g);
  else drawMemory(g);
  pxButton(eggCloseBtn, 180, 572, 130, 32, '回到地圖', true, [255, 250, 240]);
  pop();
}

function addEggButton(id, x, y, w, h, text_, enabled = true, tone) {
  const btn = { id };
  pxButton(btn, x, y, w, h, text_, enabled, tone);
  if (enabled) eggExtraBtns.push(btn);
}

// ---------------- 扭蛋 ----------------
function startGachaSpin(g) {
  const all = PIT_DATA[g.id].items.map((_, i) => i);
  const missing = all.filter((i) => !gachaCollected[g.id].has(i)); // 優先抽還沒收集到的
  Object.assign(g, { result: random(missing.length > 0 ? missing : all), phase: 'spin', t: 0 });
  playStarDingSound();
}

function drawCapsule(x, y, r, col, open = 0) {
  push(); stroke(96, 56, 42); strokeWeight(3);
  fill(...col); arc(x - open * 40, y - open * 34, r * 2, r * 2, PI, TWO_PI, CHORD);
  fill(255, 250, 240); arc(x + open * 40, y + open * 34, r * 2, r * 2, 0, PI, CHORD);
  noStroke(); fill(255, 255, 255, 170); rectMode(CORNER);
  rect(x - open * 40 - r * 0.55, y - open * 34 - r * 0.6, r * 0.25, r * 0.25);
  pop();
}

function drawGacha(g) {
  const d = PIT_DATA[g.id];
  g.t++;
  if (g.phase === 'spin' && g.t > 50) { g.phase = 'drop'; g.t = 0; }
  else if (g.phase === 'drop' && g.t > 50) { g.phase = 'wobble'; g.t = 0; }
  else if (g.phase === 'wobble' && g.t > 40) { g.phase = 'open'; g.t = 0; playBigStarPopSound(); }
  else if (g.phase === 'open' && g.t > 30) { g.phase = 'card'; g.t = 0; gachaCollected[g.id].add(g.result); playCorrectDingDongSound(); }

  // 場景
  push(); noStroke(); rectMode(CORNER);
  fill(101, 133, 135); rect(16, 58, 328, 190);
  pop();
  pxPillar(34, 130, 30, 110); pxPillar(300, 100, 30, 140);
  pxGround(16, 240, 328, 180);
  push(); noStroke(); rectMode(CORNER); fill(188, 134, 84); rect(100, 300, 160, 120);
  fill(160, 112, 74); for (let y = 312; y < 420; y += 18) rect(100, y, 160, 3);
  pop();
  [[46, 262], [318, 266], [56, 392], [306, 396]].forEach((p) => pxBush(p[0], p[1], 6));

  const spinning = g.phase === 'spin';
  const shake = spinning ? (floor(frameCount / 3) % 2 ? 3 : -3) : 0;
  const col = d.color;
  const balls = [[244, 130, 150], [255, 208, 90], [130, 196, 150], [140, 170, 230], [190, 150, 220]];
  // 機台
  pxBox(104 + shake, 74, 152, 24, col);
  pxBox(92 + shake, 92, 176, 148, [220, 242, 244]);
  for (let i = 0; i < 17; i++) {
    const jx = spinning ? random(-6, 6) : 0, jy = spinning ? random(-10, 4) : 0;
    const row = floor(i / 6);
    drawCapsule(115 + (i % 6) * 26 + (row % 2) * 8 + jx + shake, 218 - row * 24 + jy, 12, balls[(i * 3) % 5]);
  }
  push(); noStroke(); fill(255, 255, 255, 120); rectMode(CORNER); rect(106 + shake, 104, 10, 70); rect(122 + shake, 104, 5, 30); pop();
  pxBox(80 + shake, 236, 200, 128, col);
  pxBox(104 + shake, 254, 62, 62, [255, 244, 222]);
  push(); translate(135 + shake, 285); rotate(spinning ? floor(g.t / 4) * HALF_PI / 2 : 0); noStroke(); fill(96, 56, 42); rect(-22, -6, 44, 12); pop();
  pxBox(184 + shake, 268, 76, 70, [62, 40, 48]);
  label(d.sign, 180 + shake, 348, 14, [255, 250, 236], 180);

  // 掉落、彈跳、打開
  const cc = balls[g.result >= 0 ? g.result % 5 : 0];
  if (g.phase === 'drop') {
    const p = g.t / 50;
    const y = p < 0.55 ? lerp(300, 420, sq(p / 0.55)) : 420 - abs(sin((p - 0.55) / 0.45 * TWO_PI)) * 36 * (1 - p);
    drawCapsule(lerp(222, 180, p), y - 20, lerp(18, 30, p), cc);
  } else if (g.phase === 'wobble') {
    push(); translate(180, 400); rotate(sin(g.t * 0.7) * 0.35); drawCapsule(0, 0, 30 + g.t * 0.2, cc); pop();
  } else if (g.phase === 'open') {
    const p = g.t / 30;
    for (let i = 0; i < 12; i++) pxStar(180 + cos(i * PI / 6) * (20 + p * 110), 380 + sin(i * PI / 6) * (20 + p * 110), 2.5);
    drawCapsule(180, lerp(400, 330, p), 38, cc, p);
  }

  if (g.phase === 'card') drawGachaCard(g, d);
  else {
    const hint = { idle: '投入一枚幸運幣，轉出你的小卡！', spin: '喀啦喀啦…轉動中！', drop: '扭蛋掉下來了！', wobble: '裡面是什麼呢…', open: '打開啦！' }[g.phase];
    label(hint, 180, 442, 15);
    label('收集進度 ' + gachaCollected[g.id].size + ' / ' + d.items.length, 180, 472, 13, [150, 100, 84]);
    pxButton(eggActionBtn, 180, 520, 180, 40, '轉一次扭蛋', g.phase === 'idle');
  }
}

function drawGachaCard(g, d) {
  const item = d.items[g.result];
  const p = min(1, g.t / 18);
  push(); noStroke(); rectMode(CORNER); fill(24, 20, 30, 140 * p); rect(4, 54, 352, 494); pop();
  push(); translate(180, 280); scale(max(0.05, p), 0.6 + p * 0.4);
  pxBox(-122, -176, 244, 352, d.color, [96, 56, 42], 5);
  pxBox(-108, -162, 216, 324, [255, 250, 238], [255, 214, 120], 4);
  label(d.title, 0, -138, 13, [150, 90, 80], 190);
  if (d.style === 'supply') {
    pxBox(-62, -118, 124, 112, [222, 242, 236]);
    drawSprite(item[2], 0, -62 + sin(frameCount * 0.07) * 3, 6);
    label(item[0], 0, 18, 22, [86, 38, 36], 190);
    paragraph(item[1], 0, 54, 184, 14, [106, 68, 62]);
  } else if (d.style === 'comfort') {
    pxHeart(0, -92, 7, [240, 124, 148]); pxHeart(-66, -108, 3); pxHeart(68, -74, 3);
    label(item[0], 0, -36, 21, [190, 66, 96], 190);
    paragraph(item[1], 0, 10, 180, 17, [96, 48, 56], 1.7);
  } else {
    // 嗆辣卡：鋸齒爆炸框＋小火焰
    push(); noStroke(); fill(255, 196, 70);
    beginShape();
    for (let i = 0; i < 20; i++) { const r = i % 2 ? 30 : 52, a = i * PI / 10; vertex(cos(a) * r * 1.5, -86 + sin(a) * r * 0.82); }
    endShape(CLOSE); pop();
    label('嗆！', 0, -86, 28, [200, 50, 50]);
    label(item[0], 0, -24, 20, [200, 70, 40], 190);
    paragraph(item[1], 0, 22, 180, 17, [86, 38, 36], 1.7);
  }
  [[-92, -144], [92, -144], [-92, 144], [92, 144]].forEach((c) => pxStar(c[0], c[1], 2));
  pop();
  if (p >= 1) {
    label('收集進度 ' + gachaCollected[g.id].size + ' / ' + d.items.length, 180, 488, 13, [255, 244, 220]);
    pxButton(eggActionBtn, 180, 524, 180, 38, '再轉一次');
  }
}

// ---------------- 足球 ----------------
const SOCCER_SHOTS = 8;
const GOAL = { x: 36, y: 122, w: 288, h: 140 };
function newSoccerStar() { return { x: random([70, 110, 250, 290]), y: random([150, 185]) }; }
function soccerPowerValue(g) { const p = (g.t * (0.022 + g.shot * 0.0022)) % 2; return p < 1 ? p : 2 - p; }
function soccerDefenderX(g) { return 180 + sin(frameCount * 0.035) * 100; }

function takeSoccerShot(g) {
  g.power = soccerPowerValue(g);
  const err = abs(g.power - 0.5);
  const perfect = err < 0.09;
  const over = err > 0.4;
  const tx = g.aim.x + (perfect ? 0 : random(-1, 1) * err * 130);
  const ty = over ? GOAL.y - 34 : g.aim.y + (perfect ? 0 : random(-1, 1) * err * 90);
  const fooled = random() < 0.24;
  const keeperTarget = constrain(fooled ? 360 - tx : tx + random(-36, 36), GOAL.x + 26, GOAL.x + GOAL.w - 26);
  g.ball = { tx, ty, t: 0, perfect, keeperTarget, result: null };
  g.phase = 'fly'; g.shot++; g.msg = perfect ? '完美力道！' : '射門！';
}

function finishSoccerShot(g, result) {
  const b = g.ball;
  b.result = result; g.phase = 'result'; g.t = 0;
  const inGoal = result === 'goal';
  if (inGoal) {
    let pts = 1 + (b.perfect ? 1 : 0);
    const gotStar = dist(b.tx, b.ty, g.star.x, g.star.y) < 30;
    if (gotStar) pts += 2;
    g.score += pts; g.goals++;
    g.msg = (gotStar ? '射中星星！' : '進球啦！') + ' +' + pts + ' 分';
    playCorrectDingDongSound();
    if (gotStar) g.star = newSoccerStar();
  } else {
    g.msg = { save: '小熊撲到球了！', block: '被擋下來了！', miss: '球飛出去了…' }[result];
    playDollDengDengSound();
  }
}

function drawSoccer(g) {
  g.t++;
  // 天空、觀眾席、草地
  push(); noStroke(); rectMode(CORNER); fill(101, 133, 135); rect(16, 58, 328, 64);
  for (let i = 0; i < 44; i++) {
    const x = 22 + (i % 22) * 14.5, y = 88 + floor(i / 22) * 16 + (g.phase === 'result' && g.ball.result === 'goal' ? abs(sin(g.t * 0.3 + i)) * -8 : 0);
    fill(...[[246, 150, 170], [255, 208, 80], [150, 214, 236], [190, 196, 74]][i % 4]); rect(x, y, 10, 12);
    fill(250, 208, 176); rect(x + 1, y - 8, 8, 8);
  }
  pop();
  pxGround(16, GOAL.y, 328, 346);
  push(); noStroke(); rectMode(CORNER);
  for (let y = 270; y < 468; y += 56) { fill(255, 255, 255, 22); rect(16, y, 328, 28); }
  fill(62, 98, 88); rect(GOAL.x, GOAL.y, GOAL.w, GOAL.h);
  fill(255, 255, 255, 55);
  for (let x = GOAL.x; x < GOAL.x + GOAL.w; x += 16) rect(x, GOAL.y, 2, GOAL.h);
  for (let y = GOAL.y; y < GOAL.y + GOAL.h; y += 16) rect(GOAL.x, y, GOAL.w, 2);
  fill(255, 250, 240); rect(GOAL.x - 8, GOAL.y - 8, GOAL.w + 16, 8); rect(GOAL.x - 8, GOAL.y, 8, GOAL.h); rect(GOAL.x + GOAL.w, GOAL.y, 8, GOAL.h);
  rect(16, GOAL.y + GOAL.h, 328, 4);
  pop();
  pxBush(30, 462, 5); pxBush(330, 462, 5);
  pxStar(g.star.x, g.star.y, 4 + sin(frameCount * 0.15));

  // 守門員移動與撲救
  const b = g.ball;
  let lean = 0;
  if (g.phase === 'fly') {
    b.t += 1 / 36;
    if (b.t > 0.25) {
      const step = 2.3 + g.shot * 0.2, dx = b.keeperTarget - g.keeperX;
      g.keeperX += constrain(dx, -step, step);
      lean = constrain(dx / 80, -1, 1) * 0.8;
    }
    if (b.t >= 0.5 && !b.checked) {
      b.checked = true;
      if (g.shot > 3 && b.ty > 185 && abs(lerp(180, b.tx, 0.5) - soccerDefenderX(g)) < 22) finishSoccerShot(g, 'block');
    }
    if (g.phase === 'fly' && b.t >= 1) {
      b.t = 1;
      const out = b.tx < GOAL.x + 6 || b.tx > GOAL.x + GOAL.w - 6 || b.ty < GOAL.y + 4;
      const reach = b.ty < 165 ? 27 : 40;
      finishSoccerShot(g, out ? 'miss' : (abs(g.keeperX - b.tx) < reach ? 'save' : 'goal'));
    }
  } else if (g.phase !== 'result') g.keeperX = 180 + sin(frameCount * (0.03 + g.shot * 0.004)) * 74;
  else if (b.result === 'save') lean = constrain((b.tx - 180) / 90, -0.6, 0.6);

  push(); translate(g.keeperX, 228); rotate(lean); drawSprite('keeper', 0, 0, 4.2); pop();
  if (g.shot >= 3 && g.phase !== 'intro' && g.phase !== 'end') drawSprite('bot', soccerDefenderX(g), 310, 3);

  if (g.aim && (g.phase === 'power' || g.phase === 'fly')) {
    push(); noFill(); stroke(255, 232, 110); strokeWeight(3); circle(g.aim.x, g.aim.y, 24);
    line(g.aim.x - 17, g.aim.y, g.aim.x + 17, g.aim.y); line(g.aim.x, g.aim.y - 17, g.aim.x, g.aim.y + 17); pop();
  }
  // 球
  let bx = 180, by = 428, br = 26;
  if (b) {
    const t = b.result === 'block' ? 0.5 : b.t;
    bx = lerp(180, b.tx, t); by = lerp(428, b.ty, t) - sin(t * PI) * 40; br = lerp(26, 18, t);
  }
  push(); noStroke(); fill(40, 40, 40, 60); ellipse(bx, b ? lerp(442, 262, b.t) : 442, br, 7);
  translate(bx, by); rotate(b ? b.t * 12 : 0); stroke(58, 36, 44); strokeWeight(2.5); fill(255); circle(0, 0, br);
  noStroke(); fill(58, 36, 44); rectMode(CENTER); rect(0, 0, br * 0.3, br * 0.3); rect(br * 0.3, -br * 0.2, br * 0.16, br * 0.16); rect(-br * 0.28, br * 0.24, br * 0.16, br * 0.16); pop();
  drawSprite('kicker', g.phase === 'fly' ? 164 : 132, 430, 3.6);

  pxBox(52, 61, 256, 24, [62, 40, 48]);
  label('第 ' + max(1, min(SOCCER_SHOTS, g.shot + (g.phase === 'aim' || g.phase === 'power' ? 1 : 0))) + ' / ' + SOCCER_SHOTS + ' 球 ・ 進球 ' + g.goals + ' ・ ' + g.score + ' 分', 180, 72, 15, [255, 250, 236]);

  if (g.phase === 'intro') {
    pxBox(34, 236, 292, 196, [255, 250, 238]);
    ['① 點球門裡的位置來瞄準', '② 力道條停在綠色區再點一下', '射中星星多 2 分，完美力道多 1 分', '第 4 球起會有機器貓防守低球'].forEach((s, i) => label(s, 180, 264 + i * 26, 14, [86, 38, 36], 266));
    pxButton(eggActionBtn, 180, 400, 150, 36, '開球！');
  } else if (g.phase === 'aim') label('點球門瞄準', 180, 490, 16);
  else if (g.phase === 'power') {
    pxBox(40, 476, 280, 30, [240, 224, 196]);
    push(); noStroke(); rectMode(CORNER);
    fill(240, 146, 60); rect(48, 482, 264, 18);
    fill(255, 208, 80); rect(48 + 264 * 0.25, 482, 264 * 0.5, 18);
    fill(110, 170, 96); rect(48 + 264 * 0.41, 482, 264 * 0.18, 18);
    fill(58, 36, 44); rect(45 + 264 * soccerPowerValue(g), 474, 7, 34);
    pop();
    label('點任意處射門！', 180, 524, 14);
  } else if (g.phase === 'fly') label(g.msg, 180, 490, 17);
  else if (g.phase === 'result') {
    label(g.msg, 180, 490, 19, g.ball.result === 'goal' ? [40, 130, 80] : [190, 60, 70]);
    if (g.t > 70) {
      if (g.shot >= SOCCER_SHOTS) g.phase = 'end';
      else { g.phase = 'aim'; g.ball = null; g.aim = null; }
    }
  } else {
    const rank = g.score >= 18 ? '傳奇射手' : (g.score >= 11 ? '明星前鋒' : (g.score >= 5 ? '潛力新星' : '快樂踢球員'));
    pxBox(48, 280, 264, 150, [255, 250, 238]);
    label('比賽結束！', 180, 308, 20);
    label('進 ' + g.goals + ' 球，共 ' + g.score + ' 分', 180, 338, 16);
    label('稱號：' + rank, 180, 366, 17, [190, 66, 96]);
    pxButton(eggActionBtn, 180, 402, 140, 34, '再玩一次');
  }
}

// ---------------- 爬山 ----------------
const CLIMB_LANE_X = [90, 180, 270];
const CLIMBER_Y = 404;
function climbTitle(m) { return m >= 800 ? '傳說攻頂大師' : (m >= 500 ? '雲端探險王' : (m >= 250 ? '勇氣登山家' : '登山小新芽')); }
function climbMove(g, dir) { if (g.phase === 'play') g.lane = constrain(g.lane + dir, -1, 1); }
function climbJump(g) { if (g.phase === 'play' && g.jump <= 0) { g.jump = 34; playStarDingSound(); } }
function endClimb(g) { g.phase = 'end'; g.t = 0; playCorrectDingDongSound(); }

function spawnClimbRow(g) {
  const r = random(), lane = floor(random(3));
  let row;
  if (g.meters > 80 && r < 0.2) row = { kind: 'log' };
  else if (g.meters > 180 && r < 0.36) row = { kind: 'bird', x: random([30, 330]), vx: 1.6 + min(1.6, g.meters / 500) };
  else if (r < 0.48) row = { kind: random() < 0.6 ? 'cocoa' : 'star', lanes: [lane] };
  else row = { kind: 'rock', lanes: g.meters > 120 && random() < 0.5 ? [lane, (lane + 1) % 3] : [lane] };
  row.y = 70; row.done = false;
  g.rows.push(row);
}

function hurtClimber(g) {
  if (g.invuln > 0) return;
  g.invuln = 60;
  if (g.shield) { g.shield = false; g.msg = '護盾幫你擋住了！'; }
  else { g.lives--; g.msg = '哎呀！體力 -1'; }
  g.msgT = 60; playDollDengDengSound(); triggerScreenShake(14, 6);
  if (g.lives <= 0) endClimb(g);
}

function updateClimb(g) {
  g.frames = (g.frames || 0) + 1; // 遊戲時間越久越快
  const speed = min(9, 2.3 + g.meters / 220 + g.frames / 900);
  g.meters += speed * 0.085; g.scroll += speed; g.dist += speed;
  g.x = lerp(g.x, CLIMB_LANE_X[g.lane + 1], 0.28);
  if (g.jump > 0) g.jump--;
  if (g.invuln > 0) g.invuln--;
  if (g.msgT > 0) g.msgT--;
  if (g.dist > max(165, speed * 44)) { g.dist = 0; spawnClimbRow(g); }
  const airborne = g.jump > 3;
  for (const row of g.rows) {
    row.y += speed;
    if (row.kind === 'bird') { row.x += row.vx; if (row.x > 320 || row.x < 40) row.vx *= -1; }
    if (row.done || abs(row.y - CLIMBER_Y) > 22) continue;
    const onLane = row.lanes && row.lanes.includes(g.lane + 1);
    if (row.kind === 'cocoa' && onLane) {
      row.done = true; g.lives = min(3, g.lives + 1); g.msg = '喝口熱可可，體力回復！'; g.msgT = 60; playStarDingSound();
    } else if (row.kind === 'star' && onLane) {
      row.done = true; g.shield = true; g.msg = '獲得星星護盾！'; g.msgT = 60; playStarDingSound();
    } else if (!airborne && ((row.kind === 'rock' && onLane) || row.kind === 'log' || (row.kind === 'bird' && abs(row.x - g.x) < 36))) {
      row.done = true; hurtClimber(g);
    }
  }
  g.rows = g.rows.filter((r) => r.y < 490);
}

function drawClimbWorld(g) {
  // 高度越高，天色與地表越接近雪地
  const high = g.meters;
  const base = high >= 800 ? [196, 214, 220] : (high >= 500 ? [134, 150, 130] : [128, 160, 90]);
  pxGround(16, 58, 328, 418, g.scroll, base);
  push(); noStroke(); rectMode(CORNER);
  fill(188, 134, 84); rect(48, 58, 264, 418);
  fill(160, 112, 74);
  for (let y = 58 + (g.scroll % 30); y < 470; y += 30) rect(48, y, 264, 4);
  fill(222, 214, 170); rect(44, 58, 6, 418); rect(310, 58, 6, 418); rect(134, 58, 2, 418); rect(224, 58, 2, 418);
  pop();
  for (let i = 0; i < 6; i++) {
    const y = 80 + ((i * 76 + g.scroll) % 380);
    if (i % 2) pxBush(31, y, 3); else pxPillar(20, y - 14, 20, 26);
    pxBush(329, 80 + ((i * 76 + 38 + g.scroll) % 380), 3);
  }
}

function drawClimb(g) {
  g.t++;
  if (g.phase === 'play') updateClimb(g);
  if (g.phase === 'end') { drawCertificate(g); return; }
  drawClimbWorld(g);
  for (const row of g.rows) {
    if (row.y < 72 || row.y > 462) continue;
    if (row.kind === 'log') {
      pxBox(48, row.y - 13, 264, 26, [140, 94, 56]);
      for (let x = 70; x < 300; x += 46) pxBox(x, row.y - 4, 24, 8, [172, 120, 72], [110, 70, 44], 2);
      label('跳！', 180, row.y - 24, 13, [255, 250, 236]);
    } else if (row.kind === 'bird') drawSprite('bird', row.x, row.y + (floor(frameCount / 8) % 2) * 4, 3.2);
    else {
      for (const l of row.lanes) {
        const x = CLIMB_LANE_X[l];
        if (row.done && row.kind !== 'rock') continue;
        if (row.kind === 'rock') { pxBox(x - 26, row.y - 18, 52, 38, [112, 108, 120], [66, 58, 70], 6); push(); noStroke(); fill(160, 156, 168); rect(x - 8, row.y - 8, 18, 8); pop(); }
        else if (row.kind === 'cocoa') { pxBox(x - 14, row.y - 10, 28, 26, [210, 90, 100]); pxBox(x + 10, row.y - 4, 12, 14, [255, 244, 222]); pxHeart(x - 2, row.y + 1, 2, [255, 230, 230]); pxStar(x - 4, row.y - 18, 1.2, [255, 250, 240]); }
        else pxStar(x, row.y, 4);
      }
    }
  }
  const lift = g.jump > 0 ? sin((34 - g.jump) / 34 * PI) * 42 : 0;
  push(); noStroke(); fill(40, 30, 30, 70); ellipse(g.x, CLIMBER_Y + 28, 44 - lift * 0.4, 12); pop();
  if (g.invuln % 10 < 6) drawSprite('climber', g.x, CLIMBER_Y - lift + (lift === 0 ? (floor(frameCount / 9) % 2) * 3 : 0), 3.6);
  if (g.shield) { push(); noFill(); stroke(255, 224, 90, 220); strokeWeight(4); circle(g.x, CLIMBER_Y - lift, 72); pop(); }

  pxBox(22, 62, 136, 34, [255, 250, 238]); label(floor(g.meters) + ' m', 90, 80, 18);
  pxBox(228, 62, 110, 34, [255, 250, 238]);
  for (let i = 0; i < 3; i++) pxHeart(258 + i * 28, 78, 2.6, i < g.lives ? [226, 82, 100] : [200, 192, 190]);
  if (g.msgT > 0) label(g.msg, 180, 116, 15, [255, 250, 236]);

  if (g.phase === 'intro') {
    pxBox(34, 150, 292, 208, [255, 250, 238]);
    ['躲開落石與飛鳥，越爬越高！', '遇到橫木要按「跳」', '熱可可回體力，星星是護盾', '鍵盤：← → 換道，↑ 或空白鍵跳', '爬得越高，獎狀稱號越厲害'].forEach((s, i) => label(s, 180, 178 + i * 27, 14, [86, 38, 36], 266));
    pxButton(eggActionBtn, 180, 327, 150, 36, '出發！');
  } else {
    addEggButton('left', 68, 504, 92, 42, '← 左');
    addEggButton('jump', 180, 504, 110, 42, '跳 ↑', true, [190, 230, 198]);
    addEggButton('right', 292, 504, 92, 42, '右 →');
    addEggButton('finish', 312, 116, 56, 26, '下山', true, [255, 250, 238]);
  }
}

function drawCertificate(g) {
  const m = floor(g.meters);
  pxBox(20, 60, 320, 418, [255, 214, 110], [96, 56, 42], 6);
  pxBox(34, 74, 292, 390, [255, 250, 236], [214, 138, 72], 4);
  [[52, 94], [308, 94], [52, 444], [308, 444]].forEach((c) => pxStar(c[0], c[1], 3));
  label('登 山 獎 狀', 180, 112, 30, [178, 58, 70]);
  label('親愛的小小登山家', 180, 152, 15);
  drawSprite('climber', 180, 214, 4.6);
  pxHeart(126, 206, 3); pxHeart(234, 206, 3);
  label('你成功爬到了', 180, 280, 15);
  label(m + ' 公尺', 180, 318, 40, [214, 110, 40]);
  label('榮獲「' + climbTitle(m) + '」', 180, 362, 20, [178, 58, 70], 270);
  label('特頒此狀，以資鼓勵', 180, 394, 14);
  label('生理期解憂室 ・ ' + new Date().toLocaleDateString('zh-TW'), 180, 434, 12, [150, 100, 84]);
  addEggButton('download', 108, 514, 136, 36, '下載獎狀', true, [190, 230, 198]);
  pxButton(eggActionBtn, 252, 514, 136, 36, '再爬一次');
}

function downloadClimbCertificate(meters) {
  const pg = createGraphics(720, 900);
  pg.textAlign(CENTER, CENTER); pg.noStroke();
  pg.background(255, 214, 110);
  pg.fill(214, 138, 72); pg.rect(30, 30, 660, 840);
  pg.fill(255, 250, 236); pg.rect(46, 46, 628, 808);
  pg.textStyle(BOLD);
  const line_ = (t, y, size, c) => { pg.fill(...c); pg.textSize(size); pg.text(t, 360, y); };
  line_('登 山 獎 狀', 160, 64, [178, 58, 70]);
  line_('親愛的小小登山家', 260, 30, [86, 38, 36]);
  const rows = SPRITES.climber;
  for (let j = 0; j < rows.length; j++) for (let i = 0; i < rows[j].length; i++) {
    const c = PIX[rows[j][i]];
    if (c) { pg.fill(...c); pg.rect(272 + i * 11, 310 + j * 11, 11, 11); }
  }
  line_('你成功爬到了', 540, 30, [86, 38, 36]);
  line_(meters + ' 公尺', 620, 80, [214, 110, 40]);
  line_('榮獲「' + climbTitle(meters) + '」', 710, 40, [178, 58, 70]);
  line_('生理期解憂室 ・ ' + new Date().toLocaleDateString('zh-TW'), 800, 24, [150, 100, 84]);
  saveCanvas(pg, '登山獎狀_' + meters + 'm', 'png');
  removeGraphicsSafely(pg);
}

// ---------------- 翻牌對決 ----------------
const MEMORY_ITEMS = [['暖暖包', 'warmer'], ['熱水袋', 'bottle'], ['日用棉', 'dayPad'], ['夜用棉', 'nightPad'], ['護墊', 'liner'], ['生理褲', 'pants'], ['棉條', 'tampon'], ['月亮杯', 'cup']];
const AI_LEVELS = [{ name: '簡單', recall: 0.3 }, { name: '普通', recall: 0.6 }, { name: '困難', recall: 0.9 }];

function startMemory(g, level) {
  const deck = MEMORY_ITEMS.concat(MEMORY_ITEMS);
  for (let i = deck.length - 1; i > 0; i--) { const j = floor(random(i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  Object.assign(g, {
    phase: 'play', level, turn: 'me', picks: [], wait: 0, score: { me: 0, ai: 0 }, known: new Set(), msg: '你先翻兩張牌！',
    cards: deck.map((d, i) => ({ name: d[0], icon: d[1], x: 63 + (i % 4) * 78, y: 186 + floor(i / 4) * 82, flip: 0, open: false, gone: false, away: 0, owner: null }))
  });
}

function flipMemoryCard(g, i) {
  const c = g.cards[i];
  c.open = true; g.picks.push(i);
  if (random() < AI_LEVELS[g.level].recall) g.known.add(i);
  playStarDingSound();
  if (g.picks.length === 2) g.wait = 60;
  else if (g.turn === 'ai') g.wait = 36;
}

function chooseAiCard(g) {
  const free = g.cards.map((_, i) => i).filter((i) => !g.cards[i].gone && !g.cards[i].open);
  const known = free.filter((i) => g.known.has(i));
  if (g.picks.length === 1) {
    const first = g.cards[g.picks[0]];
    const match = known.find((i) => g.cards[i].name === first.name);
    if (match !== undefined) return match;
  } else {
    const pair = known.find((i) => known.some((j) => j !== i && g.cards[j].name === g.cards[i].name));
    if (pair !== undefined) return pair;
  }
  const unknown = free.filter((i) => !g.known.has(i));
  return random(unknown.length > 0 ? unknown : free);
}

function updateMemory(g) {
  if (g.wait > 0) { g.wait--; return; }
  if (g.picks.length === 2) {
    const [a, b] = g.picks.map((i) => g.cards[i]);
    if (a.name === b.name) {
      a.gone = b.gone = true; a.owner = b.owner = g.turn;
      g.score[g.turn]++;
      g.msg = (g.turn === 'me' ? '你' : 'AI') + '配對成功【' + a.name + '】，再翻一次！';
      playCorrectDingDongSound();
    } else {
      a.open = b.open = false;
      g.turn = g.turn === 'me' ? 'ai' : 'me';
      g.msg = g.turn === 'me' ? '換你了！' : '換 AI 翻牌…';
    }
    g.picks = [];
    g.wait = 30;
    if (g.cards.every((c) => c.gone)) { g.phase = 'end'; g.wait = 0; }
    return;
  }
  if (g.turn === 'ai') flipMemoryCard(g, chooseAiCard(g));
}

function drawMemory(g) {
  push(); noStroke(); rectMode(CORNER); fill(101, 133, 135); rect(16, 58, 328, 82); pop();
  pxGround(16, 138, 328, 340);
  [[24, 142], [336, 142], [24, 476], [336, 476]].forEach((p) => pxBush(p[0], p[1], 3));
  if (g.phase === 'intro') {
    drawSprite('kicker', 108, 112, 4); drawSprite('bot', 252, 112, 4); label('VS', 180, 112, 24, [255, 232, 130]);
    pxBox(34, 168, 292, 142, [255, 250, 238]);
    ['你和 AI 輪流翻兩張牌', '配對成功就收走，並可再翻一次', '沒配對到就換對方', '全部收完後，收集較多組的人獲勝'].forEach((s, i) => label(s, 180, 196 + i * 29, 14, [86, 38, 36], 266));
    label('選擇 AI 的記憶力', 180, 340, 17, [255, 250, 236]);
    AI_LEVELS.forEach((l, i) => addEggButton('level' + i, 180, 384 + i * 48, 170, 36, l.name));
    return;
  }
  if (g.phase === 'play') updateMemory(g);

  ['me', 'ai'].forEach((who, i) => {
    const x = i ? 196 : 22, active = g.phase === 'play' && g.turn === who;
    pxBox(x, 62, 142, 72, active ? [255, 232, 150] : [255, 250, 238]);
    drawSprite(i ? 'bot' : 'kicker', x + 36, 98 + (active ? sin(frameCount * 0.2) * 3 : 0), 3);
    label(i ? 'AI（' + AI_LEVELS[g.level].name + '）' : '你', x + 98, 83, 13, [86, 38, 36], 76);
    label(g.score[who] + ' 組', x + 98, 111, 22, [190, 66, 96]);
  });

  g.cards.forEach((c) => {
    c.flip = constrain(c.flip + (c.open ? 0.14 : -0.14), 0, 1);
    if (c.gone) c.away = min(1, c.away + 0.05);
    if (c.away >= 1) return;
    const tx = c.owner === 'ai' ? 232 : 58;
    push(); translate(lerp(c.x, tx, c.away), lerp(c.y, 98, c.away));
    scale(max(0.06, abs(cos(c.flip * PI))) * (1 - c.away * 0.7), 1 - c.away * 0.7);
    if (c.flip > 0.5) {
      pxBox(-35, -37, 70, 74, c.gone ? [200, 236, 200] : [255, 246, 236]);
      drawSprite(c.icon, 0, -8, 3);
      label(c.name, 0, 24, 11, [86, 38, 36], 60);
    } else {
      pxBox(-35, -37, 70, 74, [214, 138, 72]);
      pxBox(-27, -29, 54, 58, [240, 170, 110], [150, 90, 48], 3);
      pxHeart(0, -1, 3.4, [255, 244, 222]);
    }
    pop();
  });

  if (g.phase === 'play') label(g.msg, 180, 508, 15, [86, 38, 36], 320);
  else {
    const { me, ai } = g.score;
    pxBox(48, 232, 264, 172, [255, 250, 238]);
    label(me > ai ? '你贏了！記憶力超強！' : (me < ai ? 'AI 獲勝，再挑戰一次！' : '平手！不分上下！'), 180, 266, 19, [190, 66, 96], 240);
    drawSprite(me >= ai ? 'kicker' : 'bot', 180, 316, 3.6);
    label('你 ' + me + ' 組 ： AI ' + ai + ' 組', 180, 356, 16);
    pxButton(eggActionBtn, 180, 386, 140, 30, '再玩一次');
  }
}

// ---------------- 彩蛋視窗操作 ----------------
function handleEggSceneTap(px, py) {
  const g = eggScene, p = toView(px, py);
  if (isPointInsideButton(p.x, p.y, eggCloseBtn)) { eggScene = null; return true; }
  const extra = eggExtraBtns.find((b) => isPointInsideButton(p.x, p.y, b));
  if (extra) {
    if (extra.id === 'left') climbMove(g, -1);
    else if (extra.id === 'right') climbMove(g, 1);
    else if (extra.id === 'jump') climbJump(g);
    else if (extra.id === 'finish') endClimb(g);
    else if (extra.id === 'download') downloadClimbCertificate(floor(g.meters));
    else if (extra.id.startsWith('level')) startMemory(g, Number(extra.id.slice(5)));
    eggExtraBtns = [];
    return true;
  }
  if (isPointInsideButton(p.x, p.y, eggActionBtn)) {
    eggActionBtn = { x: 0, y: 0, w: 0, h: 0 };
    if (g.type === 'gacha') { if (g.phase === 'idle' || g.phase === 'card') startGachaSpin(g); }
    else if (g.type === 'soccer' && g.phase === 'intro') g.phase = 'aim';
    else if (g.type === 'climb' && g.phase === 'intro') g.phase = 'play';
    else resetMiniGame();
    return true;
  }
  if (g.type === 'soccer') {
    if (g.phase === 'aim' && p.x >= GOAL.x && p.x <= GOAL.x + GOAL.w && p.y >= GOAL.y && p.y <= GOAL.y + GOAL.h) { g.aim = { x: p.x, y: p.y }; g.phase = 'power'; g.t = 0; }
    else if (g.phase === 'power') takeSoccerShot(g);
  } else if (g.type === 'memory' && g.phase === 'play' && g.turn === 'me' && g.wait === 0 && g.picks.length < 2) {
    const i = g.cards.findIndex((c) => !c.gone && !c.open && abs(p.x - c.x) <= 37 && abs(p.y - c.y) <= 39);
    if (i >= 0) flipMemoryCard(g, i);
  }
  return true;
}

function eggKeyPressed() {
  const g = eggScene;
  if (keyCode === ESCAPE) { eggScene = null; return; }
  if (g.type === 'climb') {
    if (keyCode === LEFT_ARROW || keyCode === 65) climbMove(g, -1);
    if (keyCode === RIGHT_ARROW || keyCode === 68) climbMove(g, 1);
    if (keyCode === UP_ARROW || keyCode === 87 || keyCode === 32) climbJump(g);
  }
}

// =====================================================================
// 首頁遊戲說明（分頁）與第五關測驗說明
// =====================================================================
const GUIDE_PAGES = [
  { title: '歡迎來到生理期解憂室', items: [
    ['故事目標', '沿著山坡道路闖過五個關卡，一路累積生理期知識，最後抵達山頂的旗幟。'],
    ['闖關順序', '完成前一關才會解鎖下一關，通關後角色會沿著道路走過去。'],
    ['適合對象', '不分性別都能玩，了解自己，也學會關心身邊的人。']] },
  { title: '第一關～第二關', items: [
    ['第一關 知識補給站', '翻閱 6 頁小知識。後面的題目多半從這裡延伸，建議看完再出發。'],
    ['第二關 是非題', '移動角色接住星星就會出題，共 5 題，答對得 1 顆星。'],
    ['小心人偶', '碰到掉落的人偶會扣 1 顆星。']] },
  { title: '第三關～第四關', items: [
    ['第三關 選擇題', '兩顆大星星只能選一顆：一顆加星、一顆扣星。接著找關主回答 3 題，答對 +1，答錯 -1。'],
    ['第四關 跑酷', '角色自動前進，跳兩下可二段跳。撞到障礙物扣星，碰到關主回答 2 題。'],
    ['星星歸零', '拿到的星星被扣光時會回到地圖，需要再挑戰。']] },
  { title: '第五關與獎勵卡片', items: [
    ['男女測驗', '選擇男生或女生測驗，共 10 題，每題 10 分。'],
    ['星星卡', '依前四關星星數：9 顆以上生理小高手、5～8 顆生理見習生、其他為生理菜鳥。'],
    ['重新累積', '重玩第二關時，星星會歸零重新計算。']] },
  { title: '地圖彩蛋', items: [
    ['左坡 扭蛋坑洞', '生理期用品區、暖心安慰區、想被嗆區，抽出專屬小卡。'],
    ['右坡 遊戲帳篷', '足球射門、勇闖高山（可領獎狀）、與 AI 翻牌對決。'],
    ['自由探索', '五關全破後點一下角色，就能隨意移動。地圖上還藏著小驚喜！']] },
  { title: '操作方式', items: [
    ['電腦', '← → 或 A D 移動，↑、W 或空白鍵跳躍，滑鼠點選答案。'],
    ['手機與平板', '點畫面上的方向按鈕。手機請直拿，平板請橫放。'],
    ['聲音', '答對與答錯有不同音效，建議打開聲音遊玩。']] }
];
let guidePage = 0;
let guidePrevBtn = { x: 0, y: 0, w: 0, h: 0 };
let guideNextBtn = { x: 0, y: 0, w: 0, h: 0 };
let guideCloseBtn = { x: 0, y: 0, w: 0, h: 0 };

function viewButtonToScreen(v, x, y, w, h) { return { x: v.x + x * v.s, y: v.y + y * v.s, w: w * v.s, h: h * v.s }; }

function drawGuideModal() {
  const v = getEggView(), page = GUIDE_PAGES[guidePage];
  push();
  noStroke(); fill(24, 20, 30, 150); rectMode(CORNER); rect(0, 0, width, height);
  translate(v.x, v.y); scale(v.s); textAlign(CENTER, CENTER);
  pxBox(0, 0, VW, VH, [255, 244, 222]);
  pxBox(46, 12, 268, 38, [214, 138, 72]);
  label('遊戲說明', 180, 32, 20, [255, 250, 236]);
  label(page.title, 180, 76, 18, [178, 58, 70]);
  let y = 100;
  for (const [head, body] of page.items) {
    textSize(13.5); textStyle(BOLD);
    const h = 46 + wrapLines(body, 280).length * 21;
    pxBox(18, y, 324, h, [255, 252, 244]);
    label(head, 180, y + 22, 15, [190, 100, 50]);
    paragraph(body, 180, y + 46, 280, 13.5, [96, 56, 52]);
    y += h + 10;
  }
  label((guidePage + 1) + ' / ' + GUIDE_PAGES.length, 180, 514, 13, [150, 100, 84]);
  const draw_ = (x, yy, w, txt, on) => {
    const b = viewButtonToScreen(v, x, yy, w, 34);
    pxBox(x - w / 2, yy - 17, w, 34, !on ? [210, 204, 200] : (isMouseInsideButton(b) ? [255, 204, 170] : [255, 232, 186]));
    label(txt, x, yy + 1, 14, [86, 38, 36], w - 12);
    return b;
  };
  guidePrevBtn = draw_(70, 514, 100, '← 上一頁', guidePage > 0);
  guideNextBtn = draw_(290, 514, 100, '下一頁 →', guidePage < GUIDE_PAGES.length - 1);
  guideCloseBtn = draw_(180, 562, 140, '關閉說明', true);
  pop();
}

function handleGuideTap(px, py) {
  if (isPointInsideButton(px, py, guideCloseBtn)) { showGuideModal = false; return true; }
  if (isPointInsideButton(px, py, guidePrevBtn)) { guidePage = max(0, guidePage - 1); return true; }
  if (isPointInsideButton(px, py, guideNextBtn)) { guidePage = min(GUIDE_PAGES.length - 1, guidePage + 1); return true; }
  return false;
}

function drawStage5GenderSelectCard() {
  const s = max(0.4, min((width - 16) / 360, (height - 84) / 520, 1.35));
  const v = { s, x: (width - 360 * s) / 2, y: 70 + max(0, (height - 78 - 520 * s) / 2) };
  push();
  translate(v.x, v.y); scale(v.s); textAlign(CENTER, CENTER);
  pxBox(0, 0, 360, 520, [255, 250, 238]);
  label('第五關：男女測驗題', 180, 34, 22, [178, 58, 70]);
  label('遊戲說明', 180, 66, 15, [190, 100, 50]);
  const rules = [
    '1. 選擇一種測驗，共 10 題單選題，題目順序隨機。',
    '2. 點一下選項就送出，不能修改，請看清楚再點。',
    '3. 答對得 10 分，答錯不扣分，滿分 100 分。',
    '4. 完成後可看到星星卡與測驗卡，點卡片能放大，也能下載。'
  ];
  let y = 94;
  push(); textAlign(LEFT, CENTER); textSize(13.5); textStyle(BOLD); noStroke(); fill(96, 56, 52);
  for (const r of rules) for (const l of wrapLines(r, 306)) { text(l, 26, y); y += 22; }
  pop();
  const block = (top, fillCol, title, lines) => {
    pxBox(20, top, 320, 84, fillCol);
    label(title, 180, top + 20, 15);
    lines.forEach((l, i) => label(l, 180, top + 44 + i * 21, 12.5, [96, 56, 52], 296));
  };
  block(232, [224, 236, 255], '男生測驗：生理期男友求生指南', ['情境題，學習怎麼體貼照顧對方', '70 分以上「貼心暖男」，其他「鋼鐵直男」']);
  block(324, [255, 226, 234], '女生測驗：生理期照護知識', ['照護觀念題，看看自己懂多少', '對 8～10 Good／5～7 有待加強／1～4 開玩笑嗎']);
  pop();
  const btn = (x, txt, tone, out) => {
    const hot = isMouseInsideButton(out);
    push(); translate(v.x, v.y); scale(v.s); textAlign(CENTER, CENTER);
    pxBox(x - 72, 432, 144, 52, hot ? [255, 232, 150] : tone);
    label(txt, x, 459, 18);
    pop();
  };
  stage5MaleBtn = viewButtonToScreen(v, 98, 458, 144, 52);
  stage5FemaleBtn = viewButtonToScreen(v, 262, 458, 144, 52);
  btn(98, '男生測驗', [198, 220, 255], stage5MaleBtn);
  btn(262, '女生測驗', [255, 198, 214], stage5FemaleBtn);
}

// --- 地圖頁面的點擊處理 ---
function handleStageMapTap(px, py) {
  if (showStarDepletedModal) { if (isPointInsideButton(px, py, starDepletedReturnBtn)) { showStarDepletedModal = false; return true; } return false; }
  if (eggScene) return handleEggSceneTap(px, py);
  if (selectedStageIndex !== null) {
    if (selectedStageIndex === 0) {
      if (knowledgePageIndex > 0 && isPointInsideButton(px, py, prevPageBtn)) { knowledgePageIndex--; return true; }
      if (knowledgePageIndex < knowledgePages.length - 1 && isPointInsideButton(px, py, nextPageBtn)) { knowledgePageIndex++; return true; }
    }
    if (isPointInsideButton(px, py, modalActionBtn)) {
      const finished = selectedStageIndex;
      completedStages[finished] = true;
      selectedStageIndex = null;
      if (finished < stages.length - 1) {
        unlockedStageIndex = max(unlockedStageIndex, finished + 1);
        triggerExplorerJump(-9.5);
        startExplorerWalkToStage(finished + 1, 'stage');
      }
      return true;
    }
    if (isPointInsideButton(px, py, modalCloseBtn)) { selectedStageIndex = null; return true; }
    return false;
  }
  if (isPointInsideButton(px, py, backBtn)) { isGameStarted = false; freeRoam = false; return true; }
  if (isPointInsideButton(px, py, enterEggBtn)) { const n = getNearbyEgg(); if (n) openEggScene(n.type, n.i); return true; }

  const f = getMapFrame(), s = toScreen(mapExplorer.u, mapExplorer.v);
  if (allStagesCleared() && isPointInsideButton(px, py, { x: s.x, y: s.y - 34 * f.k, w: 50 * f.k, h: 68 * f.k })) {
    freeRoam = !freeRoam;
    mapExplorer.walking = false; mapExplorer.path = []; mapExplorer.pendingAction = null;
    triggerExplorerJump(-8);
    return true;
  }
  if (completedStages[4] && isPointInsideButton(px, py, finishFlagNode)) { startExplorerWalkToStage(4, 'flag'); return true; }
  for (let i = 0; i < PIT_DATA.length; i++) if (isPointInsideButton(px, py, pitHitBoxes[i])) { walkExplorerToEgg('pit', i); return true; }
  for (let i = 0; i < TENT_DATA.length; i++) if (isPointInsideButton(px, py, tentHitBoxes[i])) { walkExplorerToEgg('tent', i); return true; }
  for (let i = 0; i < stageNodes.length; i++) {
    if (i <= unlockedStageIndex && (isPointInsideButton(px, py, stageNodes[i]) || isPointInsideButton(px, py, stageLabelBoxes[i]))) {
      startExplorerWalkToStage(i, 'stage'); return true;
    }
  }
  for (const egg of TINY_EGGS) {
    const e = toScreen(egg.u, egg.v);
    if (dist(px, py, e.x, e.y) < 24 * f.k) { mapToastText = egg.msg; mapToastTimer = 150; playStarDingSound(); return true; }
  }
  if (freeRoam && py > f.y && px >= f.x && px <= f.x + f.w) {
    mapExplorer.path = [{ u: constrain((px - f.x) / f.w, 0.03, 0.97), v: constrain((py - f.y) / f.h, 0.08, 0.99) }];
    mapExplorer.walking = true; mapExplorer.pendingAction = null;
    return true;
  }
  return false;
}

function updateStageCursorStyle() {
  const hit = (b) => isMouseInsideButton(b);
  let hand = false;
  if (showStarDepletedModal) hand = hit(starDepletedReturnBtn);
  else if (eggScene) hand = viewHover(eggCloseBtn) || viewHover(eggActionBtn) || eggExtraBtns.some(viewHover) || eggScene.type === 'soccer' || eggScene.type === 'memory';
  else if (selectedStageIndex !== null) hand = (selectedStageIndex === 0 && (hit(prevPageBtn) || hit(nextPageBtn))) || hit(modalActionBtn) || hit(modalCloseBtn);
  else hand = hit(backBtn) || hit(enterEggBtn) || (completedStages[4] && hit(finishFlagNode)) || pitHitBoxes.some(hit) || tentHitBoxes.some(hit)
    || stageNodes.some((n, i) => i <= unlockedStageIndex && (hit(n) || hit(stageLabelBoxes[i])));
  cursor(hand ? HAND : ARROW);
}

// --- 第五關 ---
function drawStage5ScoreHud() {
  let hud = getStarHudCenter();
  let answeredSoFar = stage5CompletedSummary ? STAGE5_TOTAL_QUESTIONS : min(stage5CurrentIndex, STAGE5_TOTAL_QUESTIONS);
  let hudText = '分數：' + stage5Score + ' 分  (' + answeredSoFar + '/' + STAGE5_TOTAL_QUESTIONS + ' 題)';
  push();
  stroke(212, 112, 128); strokeWeight(2.6); fill(255, 251, 247, 250); rect(hud.x, hud.y, hud.w, hud.h, 28);
  noStroke(); fill(172, 54, 80); textSize(getFittedSingleLineSize(hudText, hud.w - 24, 19, 12)); textStyle(BOLD);
  text(hudText, hud.x, hud.y + 1); pop();
}

function drawStage5Screen() {
  if (stage5CompletedSummary) { updateStage5SummaryAnimation(); drawStage5FullScreenSummary(); return; }
  drawCozyFullScreenBackdrop();
  if (stage5Gender !== null) drawStage5ScoreHud();
  drawStageBackButton(stage5BackToMapBtn, '← 關卡地圖');
  if (stage5Gender === null) drawStage5GenderSelectCard();
  else drawStage5QuizCard();
}

function drawStage5QuizCard() {
  if (!stage5ActiveQuestion) return;
  let cardW = min(width * 0.92, 660), cardH = min(height * 0.78, 495);
  let cardX = width / 2, cardY = height / 2 + 24;
  push(); stroke(214, 126, 138); strokeWeight(3); fill(255, 251, 247, 252); rect(cardX, cardY, cardW, cardH, 28);
  noStroke(); fill(192, 68, 94); textSize(20); textStyle(BOLD); text(stage5Title, cardX, cardY - cardH / 2 + 34);
  fill(164, 96, 110); textSize(13.5); text('作答進度 ' + (stage5CurrentIndex + 1) + ' / ' + STAGE5_TOTAL_QUESTIONS + ' 題', cardX, cardY - cardH / 2 + 62);
  let fittedQ = fitTextInBox(stage5ActiveQuestion.q, cardW - 64, 62, 16, 12.5);
  fill(96, 52, 62); textSize(fittedQ.fontSize); text(fittedQ.text, cardX, cardY - cardH / 2 + 108);

  let rowW = max(180, cardW - 64), rowH = 54, startY = cardY - cardH / 2 + 188, gapY = 66;
  for (let i = 0; i < stage5ActiveQuestion.options.length; i++) {
    let btn = stage5RadioOptionBtns[i];
    btn.w = rowW; btn.h = rowH; btn.x = cardX; btn.y = startY + i * gapY;
    let isPicked = stage5SelectedOptionIdx === i;
    push(); translate(btn.x, btn.y);
    stroke(isPicked ? color(204, 72, 98) : color(228, 178, 188)); strokeWeight(isPicked ? 2.4 : 1.6);
    fill(isPicked ? color(255, 228, 234) : color(255, 250, 248)); rect(0, 0, rowW, rowH, 14);
    stroke(isPicked ? color(198, 62, 90) : color(186, 178, 182)); strokeWeight(2.2); fill(255); circle(-rowW / 2 + 26, 0, 20);
    if (isPicked) { noStroke(); fill(stage5FeedbackIsCorrect ? color(72, 168, 112) : color(214, 76, 98)); circle(-rowW / 2 + 26, 0, 10.4); }
    noStroke(); fill(92, 54, 64); textSize(15); textAlign(LEFT, CENTER); text(stage5ActiveQuestion.options[i], -rowW / 2 + 46, 1);
    pop();
  }
  if (stage5FeedbackTimer <= 0) {
    noStroke(); fill(150, 100, 110); textSize(getFittedSingleLineSize('點一下選項即送出・答對 +10 分・答錯不扣分', cardW - 40, 12.5, 9)); textStyle(BOLD);
    text('點一下選項即送出・答對 +10 分・答錯不扣分', cardX, cardY + cardH / 2 - 22);
  }
  if (stage5FeedbackTimer > 0 && stage5FeedbackText.length > 0) {
    noStroke(); fill(stage5FeedbackIsCorrect ? color(48, 138, 86) : color(192, 54, 78)); textSize(14.5); textStyle(BOLD);
    text(stage5FeedbackText, cardX, cardY + cardH / 2 - 22);
  }
  pop();
}

function drawStage5FullScreenSummary() {
  let layout = getStage5SummaryLayout();
  let starCardSpec = getStarRewardCardSpec(starScore);
  let quizCardSpec = getStage5ScoreCardSpec(stage5Gender, stage5Score, stage5CorrectCount);
  stage5DownloadFirstCardBtn = { x: 0, y: 0, w: 0, h: 0 };
  stage5DownloadSecondCardBtn = { x: 0, y: 0, w: 0, h: 0 };
  stage5FirstCardHitBox = { x: 0, y: 0, w: 0, h: 0 };
  stage5SecondCardHitBox = { x: 0, y: 0, w: 0, h: 0 };

  push();
  let bgGrad = drawingContext.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#ffeef4'); bgGrad.addColorStop(0.5, '#ffe0eb'); bgGrad.addColorStop(1, '#ffd1e2');
  drawingContext.fillStyle = bgGrad; noStroke(); rect(width / 2, height / 2, width, height);
  for (let dec of stage5SummaryDecorItems) dec.display();

  noStroke(); fill(184, 62, 90); textSize(18); textStyle(BOLD);
  text('第五關結算・' + stage5Title + '（' + stage5Score + ' 分）', layout.centerX, layout.topTitleY);
  fill(142, 38, 66); textSize(28);
  text('答對題數：' + stage5CorrectCount + ' / ' + STAGE5_TOTAL_QUESTIONS + ' 題', layout.centerX, layout.correctCountY);

  for (let st of stage5SummaryStars) drawSummaryStarItem(st.x, st.y, st.scale);
  if (stage5SummaryPhase === 'big_star_pop') drawStage5BigStar(layout.centerX, layout.centerStageY, stage5BigStarScale, 255);
  else if (stage5SummaryPhase === 'big_star_explode') drawStage5BigStar(layout.centerX, layout.centerStageY, stage5BigStarScale, max(0, 255 - stage5SummaryTimer * 18));
  drawStage5BigStarExplosionParticles();

  let topRightW = min(150, width * 0.22), topRightH = min(176, height * 0.25);
  let topRightX = width - topRightW / 2 - 20, topRightY = 20 + topRightH / 2;
  let centerCardW = min(310, width * 0.56), centerCardH = min(320, height * 0.42);
  let dlBtnW = min(132, max(96, width * 0.24)), dlBtnH = 30;

  if (stage5SummaryPhase === 'first_card') {
    let easeT = 1 - pow(1 - stage5FirstCardMoveProgress, 3);
    let curX = lerp(layout.centerX, topRightX, easeT), curY = lerp(layout.centerStageY, topRightY, easeT);
    let curW = lerp(centerCardW, topRightW, easeT), curH = lerp(centerCardH, topRightH, easeT);
    push(); translate(curX, curY); scale(stage5FirstCardPopScale);
    drawSingleRewardPngCard(0, 0, curW, curH, starCardSpec, '星星卡片・' + starCardSpec.label, starCardSpec.rangeText); pop();
    stage5FirstCardHitBox = { x: curX, y: curY, w: curW * stage5FirstCardPopScale, h: curH * stage5FirstCardPopScale };
    drawCardDownloadButton(stage5DownloadFirstCardBtn, curX, curY + (curH * stage5FirstCardPopScale) / 2 + 18, dlBtnW, dlBtnH);
  } else if (stage5SummaryPhase === 'second_card') {
    drawSingleRewardPngCard(topRightX, topRightY, topRightW, topRightH, starCardSpec, starCardSpec.label, starCardSpec.rangeText);
    stage5FirstCardHitBox = { x: topRightX, y: topRightY, w: topRightW, h: topRightH };
    drawCardDownloadButton(stage5DownloadFirstCardBtn, topRightX, topRightY + topRightH / 2 + 16, min(topRightW, 118), 28);
    let secScale = max(0.05, stage5SecondCardPopScale), secCenterY = layout.centerStageY - 10;
    push(); translate(layout.centerX, secCenterY); scale(secScale);
    drawSingleRewardPngCard(0, 0, centerCardW, centerCardH, quizCardSpec, '第五關卡片・' + quizCardSpec.label, quizCardSpec.rangeText); pop();
    stage5SecondCardHitBox = { x: layout.centerX, y: secCenterY, w: centerCardW * secScale, h: centerCardH * secScale };
    drawCardDownloadButton(stage5DownloadSecondCardBtn, layout.centerX, secCenterY + (centerCardH * secScale) / 2 + 18, dlBtnW, dlBtnH);
  }

  let sBtnW = min(168, (width - 80) / 2), sBtnH = 42, sBtnGap = 24, btnY = height - 42;
  stage5SummaryMapBtn = { x: layout.centerX - (sBtnW / 2 + sBtnGap / 2), y: btnY, w: sBtnW, h: sBtnH };
  stage5SummaryRetryBtn = { x: layout.centerX + (sBtnW / 2 + sBtnGap / 2), y: btnY, w: sBtnW, h: sBtnH };

  push(); translate(stage5SummaryMapBtn.x, stage5SummaryMapBtn.y); stroke(212, 112, 128); strokeWeight(2.2);
  fill(isPointInsideButton(mouseX, mouseY, stage5SummaryMapBtn) ? color(255, 168, 178) : color(248, 148, 160));
  rect(0, 0, sBtnW, sBtnH, 21); noStroke(); fill(118, 42, 56); textSize(14.5); textStyle(BOLD); text('返回五關地圖', 0, 1); pop();

  push(); translate(stage5SummaryRetryBtn.x, stage5SummaryRetryBtn.y); stroke(214, 126, 138); strokeWeight(2.2);
  fill(isPointInsideButton(mouseX, mouseY, stage5SummaryRetryBtn) ? color(255, 236, 228) : color(255, 251, 248));
  rect(0, 0, sBtnW, sBtnH, 21); noStroke(); fill(142, 62, 78); textSize(14.5); textStyle(BOLD); text('再測驗一次', 0, 1); pop();

  drawEnlargedSummaryCardOverlay(starCardSpec, quizCardSpec);
  pop();
}

function handleStage5RadioClick(optionIdx) {
  if (!stage5ActiveQuestion || stage5FeedbackTimer > 0) return;
  stage5SelectedOptionIdx = optionIdx;
  let isRight = optionIdx === stage5ActiveQuestion.answerIndex;
  stage5FeedbackIsCorrect = isRight;
  if (isRight) { playCorrectDingDongSound(); stage5Score += STAGE5_POINTS_PER_QUESTION; stage5CorrectCount += 1; stage5FeedbackText = '叮咚！答對了，獲得 10 分'; }
  else { playDollDengDengSound(); triggerScreenShake(20, 9); stage5FeedbackText = '這題答錯了（+0 分），繼續下一題吧！'; }
  stage5FeedbackTimer = 24;
}

function updateStage5FeedbackTransition() {
  if (stage5FeedbackTimer > 0) {
    stage5FeedbackTimer--;
    if (stage5FeedbackTimer === 0) {
      stage5SelectedOptionIdx = -1; stage5FeedbackText = ''; stage5CurrentIndex++;
      if (stage5CurrentIndex >= STAGE5_TOTAL_QUESTIONS) startStage5CompletionSummary();
      else stage5ActiveQuestion = stage5Queue[stage5CurrentIndex];
    }
  }
}

// --- 第二、三、四關 ---
function drawStage2Screen() {
  drawStage2Backdrop();
  let groundTopY = getStage2GroundTopY();
  drawStage2Platform(groundTopY, STAGE2_PLATFORM_H);
  if (activeQuestion === null && answeredCount < STAGE2_TOTAL_QUESTIONS) { updateStage2Player(groundTopY); updateStage2FallingItems(groundTopY); }
  for (let item of fallingItems) item.display();
  drawStage2Player(); drawLargeStarScoreHud(answeredCount, STAGE2_TOTAL_QUESTIONS); drawStageBackButton(stage2BackBtn, '← 關卡地圖');
  if (activeQuestion !== null) drawTrueFalseQuestionModal();
}

function drawStage2Backdrop() {
  if (stage2BgLoaded && stage2BgImg && stage2BgImg.width > 0) {
    let s = max(width / stage2BgImg.width, height / stage2BgImg.height);
    push(); translate(width / 2, height / 2); noTint(); image(stage2BgImg, 0, 0, stage2BgImg.width * s, stage2BgImg.height * s); pop();
  } else {
    push(); noStroke(); let grad = drawingContext.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#ffeef3'); grad.addColorStop(0.55, '#ffe2ea'); grad.addColorStop(1, '#ffd4e0');
    drawingContext.fillStyle = grad; rect(width / 2, height / 2, width, height);
    for (let shape of pinkBgShapes) shape.display(); pop();
  }
}

function drawStage2Platform(groundTopY, platformH) {
  drawBrickFloor(groundTopY, platformH, 0, { brickW: 58, brickH: 25, topCapCol: color(198, 86, 108), brickPalette: [color(238, 146, 164), color(228, 130, 150), color(246, 162, 178)] });
  push(); fill(255, 250, 248, 232); noStroke(); rect(width / 2, groundTopY + 24, min(width * 0.88, 460), 22, 11);
  fill(128, 44, 64); textSize(12.5); textStyle(BOLD); text('碰到星星答題（叮）｜ 碰到人偶扣星星（登登）', width / 2, groundTopY + 24); pop();
  drawPlatformDirectionalControls(groundTopY, platformH, true);
}

function updateStage2Player(groundTopY) {
  let goLeft = touchLeftHeld || keyIsDown(LEFT_ARROW) || keyIsDown(65);
  let goRight = touchRightHeld || keyIsDown(RIGHT_ARROW) || keyIsDown(68);
  let jumpPressed = consumePlatformJumpTrigger() || keyIsDown(UP_ARROW) || keyIsDown(87) || keyIsDown(32);
  player.vx = goLeft ? -5.4 : (goRight ? 5.4 : 0);
  if (player.vx !== 0) player.facing = player.vx > 0 ? 1 : -1;
  if (jumpPressed && player.onGround) { player.vy = -13.8; player.onGround = false; }
  player.vy += 0.62; player.x = constrain(player.x + player.vx, player.w / 2 + 10, width - player.w / 2 - 10); player.y += player.vy;
  if (player.y + player.h / 2 >= groundTopY) { player.y = groundTopY - player.h / 2; player.vy = 0; player.onGround = true; }
  if (player.invulnTimer > 0) player.invulnTimer--;
}

function updateStage2FallingItems(groundTopY) {
  if (--fallSpawnTimer <= 0) { fallingItems.push(new FallingEntity(random() < 0.65 ? 'star' : 'drop')); fallSpawnTimer = 62; }
  for (let i = fallingItems.length - 1; i >= 0; i--) {
    let item = fallingItems[i]; item.update();
    if (dist(player.x, player.y, item.x, item.y) <= (player.w + item.size) * 0.44) {
      fallingItems.splice(i, 1);
      if (item.type === 'star') { playStarDingSound(); triggerNextStage2Question(); return; }
      playDollDengDengSound();
      if (player.invulnTimer <= 0) {
        starScore = max(0, starScore - 1); player.invulnTimer = 35; triggerScreenShake(22, 11);
        if (hasEarnedStar && starScore <= 0) { returnToSecondPage(); return; }
      }
      continue;
    }
    if (item.y - item.size / 2 > groundTopY + 20) fallingItems.splice(i, 1);
  }
}

function triggerNextStage2Question() {
  if (stage2QuestionQueue.length === 0) buildShuffledStage2Queue();
  let qIndex = stage2QuestionQueue.shift();
  lastQuestionIndex = qIndex;
  activeQuestion = { index: qIndex, data: stage2Questions[qIndex] };
  player.vx = 0;
}

function drawStage2Player() {
  push(); translate(player.x, player.y);
  if (player.invulnTimer > 0 && floor(frameCount / 4) % 2 === 0) tint(255, 160);
  scale(player.facing, 1);
  if (playerWalkLoaded && playerWalkImg) drawAnimatedPlayerWalk(playerWalkImg, player.h, abs(player.vx) > 0.1 || !player.onGround);
  else { stroke(152, 62, 82); fill(255, 224, 232); rect(0, 0, player.w, player.h, 16); }
  pop();
}

function drawLargeStarScoreHud(currentCount, totalCount) {
  let hud = getStarHudCenter();
  push(); stroke(212, 112, 128); strokeWeight(2.6); fill(255, 251, 247, 250); rect(hud.x, hud.y, hud.w, hud.h, 28);
  noStroke(); fill(172, 54, 80); textSize(20); textStyle(BOLD);
  text('★ 星星：' + starScore + ' 顆  (' + currentCount + '/' + totalCount + ')', hud.x, hud.y + 1); pop();
}

function drawTrueFalseQuestionModal() {
  push(); noStroke(); fill(120, 78, 84, 130); rect(width / 2, height / 2, width, height);
  let modalW = min(width * 0.9, 540), modalH = min(height * 0.68, 340), modalX = width / 2, modalY = height / 2;
  stroke(214, 126, 138); strokeWeight(3); fill(255, 251, 247); rect(modalX, modalY, modalW, modalH, 28);
  noStroke(); fill(196, 82, 104); textSize(19); textStyle(BOLD); text('是非題（第 ' + (answeredCount + 1) + ' / ' + STAGE2_TOTAL_QUESTIONS + ' 題）', modalX, modalY - modalH / 2 + 38);
  let fitted = fitTextInBox(activeQuestion.data.q, modalW - 56, modalH - 155, 16, 13);
  fill(112, 68, 76); textSize(fitted.fontSize); textStyle(NORMAL); text(fitted.text, modalX, modalY - 16);

  trueAnswerBtn = { x: modalX - modalW * 0.2, y: modalY + modalH / 2 - 54, w: min(modalW * 0.34, 150), h: 44 };
  falseAnswerBtn = { x: modalX + modalW * 0.2, y: modalY + modalH / 2 - 54, w: min(modalW * 0.34, 150), h: 44 };

  push(); translate(trueAnswerBtn.x, trueAnswerBtn.y); stroke(196, 96, 116); strokeWeight(2.2);
  fill(isPointInsideButton(mouseX, mouseY, trueAnswerBtn) ? color(255, 178, 190) : color(250, 154, 168));
  rect(0, 0, trueAnswerBtn.w, trueAnswerBtn.h, 22); noStroke(); fill(108, 36, 50); textSize(15); textStyle(BOLD); text('是（O）', 0, 1); pop();

  push(); translate(falseAnswerBtn.x, falseAnswerBtn.y); stroke(214, 126, 138); strokeWeight(2.2);
  fill(isPointInsideButton(mouseX, mouseY, falseAnswerBtn) ? color(255, 236, 228) : color(255, 248, 244));
  rect(0, 0, falseAnswerBtn.w, falseAnswerBtn.h, 22); noStroke(); fill(142, 62, 78); textSize(15); textStyle(BOLD); text('非（X）', 0, 1); pop();
  pop();
}

function submitTrueFalseAnswer(userChoice) {
  if (!activeQuestion) return;
  if (userChoice === activeQuestion.data.answer) { playCorrectDingDongSound(); starScore += 1; hasEarnedStar = true; }
  else { playDollDengDengSound(); triggerScreenShake(22, 11); }
  answeredCount += 1; activeQuestion = null;
  if (answeredCount >= STAGE2_TOTAL_QUESTIONS) {
    completedStages[1] = true; unlockedStageIndex = max(unlockedStageIndex, 2);
    isPlayingStage2 = false; selectedStageIndex = null;
    enterStageMapAndSyncProgress(1);
    startExplorerWalkToStage(2);
  }
}

function drawStage3Screen() {
  drawStage3Backdrop();
  let groundTopY = getStage3GroundTopY();
  drawStage3Platform(groundTopY, STAGE3_PLATFORM_H);
  updateStage3Chests(groundTopY); updateStage3FlyingStars();
  if (activeChoiceQuestion === null && stage3AnsweredCount < STAGE3_TOTAL_QUESTIONS) {
    updateStage3Player(groundTopY); checkStage3ChestInteractions(); checkStage3NpcCollision();
  }
  for (let chest of stage3Chests) drawStage3Chest(chest);
  drawStage3Npc(); drawStage3Player(); drawLargeStarScoreHud(stage3AnsweredCount, STAGE3_TOTAL_QUESTIONS); drawStageBackButton(stage3BackBtn, '← 關卡地圖');
  for (let fs of flyingStars) drawFlyingStar(fs);
  if (chestToastTimer > 0 && chestToastText.length > 0) { drawChestToastBanner(); chestToastTimer--; }
  if (activeChoiceQuestion !== null) drawStage3ChoiceModal();
}

function drawStage3Backdrop() {
  drawSeamlessTiledStageBg(stage3BgLoaded ? stage3BgImg : null, getStage3GroundTopY(), stage3BgScrollX * 0.65);
}

function drawStage3Platform(groundTopY, platformH) {
  drawBrickFloor(groundTopY, platformH, stage3BgScrollX * 0.65, { brickW: 60, brickH: 26, topCapCol: color(184, 74, 96), brickPalette: [color(228, 128, 148), color(216, 114, 136), color(238, 144, 162)] });
  push(); fill(255, 250, 248, 232); noStroke(); rect(width / 2, groundTopY + 25, min(width * 0.9, 520), 22, 11);
  fill(120, 38, 58); textSize(12.5); textStyle(BOLD); text('二選一大星星只能碰一個（叮），再靠近關主完成 3 題選擇題', width / 2, groundTopY + 25); pop();
  drawPlatformDirectionalControls(groundTopY, platformH, true);
}

function updateStage3Chests(groundTopY) {
  let midBaseY = constrain(height * 0.5, 185, groundTopY - 125), centerSpreadX = min(140, width * 0.17);
  for (let i = 0; i < stage3Chests.length; i++) {
    let chest = stage3Chests[i];
    chest.baseX = width / 2 + (i === 0 ? -centerSpreadX : centerSpreadX);
    chest.baseY = midBaseY; chest.x = chest.baseX; chest.y = chest.baseY + sin(frameCount * 0.045 + chest.bobPhase) * chest.bobAmp;
  }
}

function updateStage3FlyingStars() {
  let hud = getStarHudCenter(), targetHudPos = { x: hud.x - hud.w * 0.34, y: hud.y };
  for (let i = flyingStars.length - 1; i >= 0; i--) {
    let fs = flyingStars[i]; fs.progress = min(1, fs.progress + fs.speed);
    let easeT = 1 - pow(1 - fs.progress, 3);
    if (fs.mode === 'toHud') {
      fs.x = lerp(fs.startX, targetHudPos.x, easeT); fs.y = lerp(fs.startY, targetHudPos.y, easeT) + sin(fs.progress * PI) * -55;
      if (fs.progress >= 1) { starScore += 1; hasEarnedStar = true; flyingStars.splice(i, 1); }
    } else {
      let tc = stage3Chests[fs.chestIndex];
      fs.x = lerp(fs.startX, tc ? tc.x : fs.targetX, easeT); fs.y = lerp(fs.startY, tc ? tc.y - 4 : fs.targetY, easeT) + sin(fs.progress * PI) * -35;
      if (fs.progress >= 1) {
        if (tc) tc.closedByPenalty = true; playDollDengDengSound(); starScore = max(0, starScore - 1); triggerScreenShake(22, 11); flyingStars.splice(i, 1);
        if (hasEarnedStar && starScore <= 0) { returnToSecondPage(); return; }
      }
    }
  }
}

function drawFlyingStar(fs) {
  push(); translate(fs.x, fs.y); rotate(frameCount * 0.14); noStroke(); fill(255, 218, 84);
  beginShape(); for (let i = 0; i < 10; i++) { let ang = -HALF_PI + (i * PI) / 5, r = i % 2 === 0 ? 16 : 7.4; vertex(cos(ang) * r, sin(ang) * r); } endShape(CLOSE); pop();
}

function updateStage3Player(groundTopY) {
  let goLeft = touchLeftHeld || keyIsDown(LEFT_ARROW) || keyIsDown(65);
  let goRight = touchRightHeld || keyIsDown(RIGHT_ARROW) || keyIsDown(68);
  let jumpPressed = consumePlatformJumpTrigger() || keyIsDown(UP_ARROW) || keyIsDown(87) || keyIsDown(32);
  stage3Player.vx = goLeft ? -5.6 : (goRight ? 5.6 : 0);
  if (stage3Player.vx !== 0) stage3Player.facing = stage3Player.vx > 0 ? 1 : -1;
  if (jumpPressed && stage3Player.onGround) { stage3Player.vy = -13.8; stage3Player.onGround = false; }
  stage3Player.vy += 0.62; stage3Player.x = constrain(stage3Player.x + stage3Player.vx, stage3Player.w / 2 + 10, width - stage3Player.w / 2 - 10); stage3Player.y += stage3Player.vy;
  stage3BgScrollX += stage3Player.vx * 0.65;
  if (stage3Player.y + stage3Player.h / 2 >= groundTopY) { stage3Player.y = groundTopY - stage3Player.h / 2; stage3Player.vy = 0; stage3Player.onGround = true; }
}

function triggerStage3Chest(chestIndex) {
  if (anyChestTouched) return;
  let chest = stage3Chests[chestIndex]; if (!chest || chest.opened) return;
  playStarDingSound(); anyChestTouched = true;
  for (let other of stage3Chests) other.opened = true;
  if (chest.loot === 'star') {
    flyingStars.push({ mode: 'toHud', chestIndex, startX: chest.x, startY: chest.y - 12, x: chest.x, y: chest.y - 12, progress: 0, speed: 0.032 });
    chestToastText = '叮！獲得星星，星星正飛往右上角計分'; chestToastTimer = 95;
  } else {
    let hud = getStarHudCenter();
    flyingStars.push({ mode: 'toChest', chestIndex, startX: hud.x - hud.w * 0.34, startY: hud.y, x: hud.x - hud.w * 0.34, y: hud.y, targetX: chest.x, targetY: chest.y, progress: 0, speed: 0.034 });
    chestToastText = '叮！觸發懲罰，一顆星星跑進大星星並收起'; chestToastTimer = 95;
  }
}

function checkStage3ChestInteractions() {
  if (anyChestTouched) return;
  for (let i = 0; i < stage3Chests.length; i++) if (!stage3Chests[i].opened && dist(stage3Player.x, stage3Player.y, stage3Chests[i].x, stage3Chests[i].y) <= 72) { triggerStage3Chest(i); return; }
}

function checkStage3NpcCollision() {
  if (hasTriggeredNpcQuiz || activeChoiceQuestion !== null || stage3AnsweredCount >= STAGE3_TOTAL_QUESTIONS) return;
  if (dist(stage3Player.x, stage3Player.y, stage3Npc.x, stage3Npc.y) <= (stage3Player.w + stage3Npc.w) * 0.46) {
    hasTriggeredNpcQuiz = true; stage3Player.vx = 0; presentNextStage3ChoiceQuestion();
  }
}

function presentNextStage3ChoiceQuestion() {
  if (stage3AnsweredCount >= STAGE3_TOTAL_QUESTIONS) return;
  if (stage3QuestionQueue.length === 0) buildShuffledStage3Queue();
  let qIdx = stage3QuestionQueue.shift(), rawQ = stage3ChoiceQuestions[qIdx];
  let shuffled = buildShuffledLabeledOptions(rawQ.options, rawQ.answerIndex);
  activeChoiceQuestion = { index: qIdx, data: { q: rawQ.q, options: shuffled.options, answerIndex: shuffled.answerIndex } };
}

function drawFourPointSparkle(sx, sy, r) {
  push(); translate(sx, sy); noStroke(); fill(255, 214, 24);
  beginShape(); vertex(0, -r); quadraticVertex(0, 0, r, 0); quadraticVertex(0, 0, 0, r); quadraticVertex(0, 0, -r, 0); quadraticVertex(0, 0, 0, -r); endShape(CLOSE); pop();
}

function drawStage3Chest(chest) {
  let isDimmed = anyChestTouched || chest.opened, isOpened = chest.opened && !chest.closedByPenalty && chest.loot === 'star';
  push(); translate(chest.x, chest.y);
  if (!isDimmed && !isOpened) {
    let pulse = 0.92 + sin(frameCount * 0.1 + chest.bobPhase) * 0.14;
    drawFourPointSparkle(-chest.w * 0.54, -chest.h * 0.48, 7.2 * pulse);
    drawFourPointSparkle(0, -chest.h * 0.68, 9.0 * pulse);
    drawFourPointSparkle(chest.w * 0.54, -chest.h * 0.45, 7.2 * pulse);
  }
  scale(isOpened ? 1.12 : (isDimmed ? 0.92 : 1.0 + sin(frameCount * 0.08 + chest.bobPhase) * 0.05));
  noStroke(); fill(isDimmed ? color(214, 184, 118) : color(255, 216, 68));
  beginShape();
  for (let i = 0; i < 10; i++) { let ang = -HALF_PI + (i * PI) / 5, r = i % 2 === 0 ? 48 : 22; vertex(cos(ang) * r, sin(ang) * r); }
  endShape(CLOSE); pop();
}

function drawStage3Player() {
  push(); translate(stage3Player.x, stage3Player.y); scale(stage3Player.facing, 1);
  if (playerWalkLoaded && playerWalkImg) drawAnimatedPlayerWalk(playerWalkImg, stage3Player.h, abs(stage3Player.vx) > 0.1 || !stage3Player.onGround);
  else { stroke(152, 62, 82); fill(255, 224, 232); rect(0, 0, stage3Player.w, stage3Player.h, 16); }
  pop();
}

function drawStage3Npc() {
  push(); translate(stage3Npc.x, stage3Npc.y + sin(frameCount * 0.05) * 3);
  if (gameMasterLoaded && gameMasterImg) drawAnimatedGameMaster(gameMasterImg, stage3Npc.w, stage3Npc.h);
  else { stroke(128, 56, 86); fill(255, 214, 168); circle(0, -8, 42); }
  pop();
}

function drawChestToastBanner() {
  push(); stroke(212, 112, 128); strokeWeight(2); fill(255, 250, 246, 245); rect(width / 2, 104, min(width * 0.78, 440), 42, 21);
  noStroke(); fill(158, 48, 72); textSize(14); textStyle(BOLD); text(chestToastText, width / 2, 105); pop();
}

function drawStage3ChoiceModal() {
  push(); noStroke(); fill(120, 78, 84, 135); rect(width / 2, height / 2, width, height);
  let modalW = min(width * 0.92, 600), modalH = min(height * 0.78, 440), modalX = width / 2, modalY = height / 2;
  stroke(214, 126, 138); strokeWeight(3); fill(255, 251, 247); rect(modalX, modalY, modalW, modalH, 28);
  noStroke(); fill(196, 82, 104); textSize(19); textStyle(BOLD); text('關主選擇題（第 ' + (stage3AnsweredCount + 1) + ' / ' + STAGE3_TOTAL_QUESTIONS + ' 題）', modalX, modalY - modalH / 2 + 34);
  let fittedQ = fitTextInBox(activeChoiceQuestion.data.q, modalW - 56, 76, 15.5, 13);
  fill(112, 68, 76); textSize(fittedQ.fontSize); text(fittedQ.text, modalX, modalY - modalH / 2 + 96);
  for (let i = 0; i < 4; i++) {
    let btn = choiceOptionBtns[i];
    btn.w = modalW - 72; btn.h = 42; btn.x = modalX; btn.y = modalY - modalH / 2 + 166 + i * 52;
    push(); translate(btn.x, btn.y); stroke(214, 126, 138); strokeWeight(2);
    fill(isPointInsideButton(mouseX, mouseY, btn) ? color(255, 198, 208) : color(255, 246, 243));
    rect(0, 0, btn.w, btn.h, 16); noStroke(); fill(124, 48, 64); textSize(13.5); textStyle(BOLD); text(activeChoiceQuestion.data.options[i], 0, 1); pop();
  }
  pop();
}

function submitStage3ChoiceAnswer(optionIdx) {
  if (!activeChoiceQuestion) return;
  if (optionIdx === activeChoiceQuestion.data.answerIndex) { playCorrectDingDongSound(); starScore += 1; hasEarnedStar = true; }
  else { playDollDengDengSound(); starScore = max(0, starScore - 1); triggerScreenShake(22, 11); }
  stage3AnsweredCount += 1; activeChoiceQuestion = null;
  if (hasEarnedStar && starScore <= 0) { returnToSecondPage(); return; }
  if (stage3AnsweredCount < STAGE3_TOTAL_QUESTIONS) presentNextStage3ChoiceQuestion();
  else {
    completedStages[2] = true; unlockedStageIndex = max(unlockedStageIndex, 3);
    isPlayingStage3 = false; selectedStageIndex = null;
    enterStageMapAndSyncProgress(2);
    startExplorerWalkToStage(3);
  }
}

function drawStage4RepeatingBackdrop() {
  drawSeamlessTiledStageBg(stage3BgLoaded ? stage3BgImg : null, getStage4GroundTopY(), stage4BgScrollX);
}

function drawStage4GameMasterChest(x, bottomY, cw, ch, isTriggered, phase) {
  push(); translate(x, bottomY - ch / 2 + (isTriggered ? 0 : sin(frameCount * 0.05 + phase) * 3));
  if (isTriggered) tint(255, 155);
  if (gameMasterLoaded && gameMasterImg) drawAnimatedGameMaster(gameMasterImg, cw, ch);
  else { stroke(128, 56, 86); fill(255, 214, 168); circle(0, -8, 42); }
  pop();
}

function drawStage4PlatformAndFeatures(groundTopY, platformH) {
  drawBrickFloor(groundTopY, platformH, stage4BgScrollX, { brickW: 62, brickH: 26, topCapCol: color(172, 68, 92), brickPalette: [color(218, 118, 140), color(206, 106, 128), color(228, 132, 152)] });
  push();
  for (let obs of stage4DropObstacles) {
    let sx = obs.worldX - stage4BgScrollX;
    if (sx >= -85 && sx <= width + 85) drawObstacleDropSprite(sx, groundTopY - obs.size / 2 - obs.offsetY, obs.size, obs.hit);
  }
  for (let chest of stage4Chests) {
    let sx = chest.worldX - stage4BgScrollX;
    if (sx >= -100 && sx <= width + 100) drawStage4GameMasterChest(sx, groundTopY, chest.w, chest.h, chest.triggered, chest.bobPhase);
  }
  fill(255, 250, 248, 232); noStroke(); rect(width / 2, groundTopY + 25, min(width * 0.92, 560), 22, 11);
  fill(120, 38, 58); textSize(12.5); textStyle(BOLD); text('自動前進・按 ↑ 跳躍（按兩下二段跳）｜ 閃避障礙物、碰到關主答題', width / 2, groundTopY + 25); pop();
  drawPlatformDirectionalControls(groundTopY, platformH, true);
}

function updateStage4Player(groundTopY) {
  stage4BgScrollX += STAGE4_AUTO_SCROLL_SPEED; stage4Player.vx = STAGE4_AUTO_SCROLL_SPEED; stage4Player.facing = 1;
  let jumpPressed = consumePlatformJumpTrigger() || keyIsDown(UP_ARROW) || keyIsDown(87) || keyIsDown(32);
  if (jumpPressed && !stage4JumpKeyLatch) {
    stage4JumpKeyLatch = true;
    if (stage4Player.jumpsUsed < stage4Player.maxJumps) { stage4Player.vy = stage4Player.jumpsUsed === 0 ? -13.6 : -15.4; stage4Player.jumpsUsed++; stage4Player.onGround = false; }
  } else if (!jumpPressed) stage4JumpKeyLatch = false;

  let anchorX = max(115, width * 0.22);
  let targetX = (touchLeftHeld || keyIsDown(LEFT_ARROW) || keyIsDown(65)) ? max(stage4Player.w / 2 + 16, anchorX - 65) : ((touchRightHeld || keyIsDown(RIGHT_ARROW) || keyIsDown(68)) ? min(width * 0.42, anchorX + 65) : anchorX);
  stage4Player.x = lerp(stage4Player.x, targetX, 0.14);
  stage4Player.vy += 0.62; stage4Player.y += stage4Player.vy;
  spawnStage4PlatformFeaturesUpTo(stage4BgScrollX + width * 2.8);

  if (stage4Player.y + stage4Player.h / 2 >= groundTopY) { stage4Player.y = groundTopY - stage4Player.h / 2; stage4Player.vy = 0; stage4Player.onGround = true; stage4Player.jumpsUsed = 0; }
  if (stage4Player.invulnTimer > 0) stage4Player.invulnTimer--;

  for (let obs of stage4DropObstacles) {
    if (obs.hit) continue;
    let sx = obs.worldX - stage4BgScrollX, sy = groundTopY - obs.size / 2 - obs.offsetY;
    if (dist(stage4Player.x, stage4Player.y, sx, sy) <= (stage4Player.w + obs.size) * 0.35) {
      obs.hit = true; playDollDengDengSound();
      if (stage4Player.invulnTimer <= 0) {
        starScore = max(0, starScore - 1); stage4Player.invulnTimer = 35; triggerScreenShake(22, 11);
        if (hasEarnedStar && starScore <= 0) { returnToSecondPage(); return; }
      }
    }
  }
  for (let chest of stage4Chests) {
    if (chest.triggered) continue;
    let sx = chest.worldX - stage4BgScrollX, sy = groundTopY - chest.h / 2;
    if (dist(stage4Player.x, stage4Player.y, sx, sy) <= 72) { chest.triggered = true; stage4Player.vx = 0; presentNextStage4Question(); return; }
  }
}

function presentNextStage4Question() {
  if (stage4AnsweredCount >= STAGE4_TOTAL_QUESTIONS || activeStage4Question !== null) return;
  if (!stage4McqDone) {
    let shuffled = buildShuffledLabeledOptions(stage4ChoiceQuestion.options, stage4ChoiceQuestion.answerIndex);
    activeStage4Question = { kind: 'mcq', data: { q: stage4ChoiceQuestion.q, options: shuffled.options, answerIndex: shuffled.answerIndex } };
  } else if (!stage4TfDone) activeStage4Question = { kind: 'tf', data: stage4CircleCrossQuestion };
}

function drawStage4Player() {
  push(); translate(stage4Player.x, stage4Player.y);
  if (stage4Player.invulnTimer > 0 && floor(frameCount / 4) % 2 === 0) tint(255, 160);
  scale(stage4Player.facing, 1);
  if (playerWalkLoaded && playerWalkImg) drawAnimatedPlayerWalk(playerWalkImg, stage4Player.h, true);
  else { stroke(152, 62, 82); fill(255, 224, 232); rect(0, 0, stage4Player.w, stage4Player.h, 16); }
  pop();
}

function drawStage4Screen() {
  drawStage4RepeatingBackdrop();
  let groundTopY = getStage4GroundTopY();
  drawStage4PlatformAndFeatures(groundTopY, STAGE4_PLATFORM_H);
  if (activeStage4Question === null && stage4AnsweredCount < STAGE4_TOTAL_QUESTIONS) updateStage4Player(groundTopY);
  drawStage4Player(); drawLargeStarScoreHud(stage4AnsweredCount, STAGE4_TOTAL_QUESTIONS); drawStageBackButton(stage4BackBtn, '← 關卡地圖');
  if (activeStage4Question !== null) {
    if (activeStage4Question.kind === 'mcq') drawStage4ChoiceModal();
    else drawStage4CircleCrossModal();
  }
}

function drawStage4ChoiceModal() {
  push(); noStroke(); fill(120, 78, 84, 135); rect(width / 2, height / 2, width, height);
  let modalW = min(width * 0.92, 600), modalH = min(height * 0.78, 440), modalX = width / 2, modalY = height / 2;
  stroke(214, 126, 138); strokeWeight(3); fill(255, 251, 247); rect(modalX, modalY, modalW, modalH, 28);
  noStroke(); fill(196, 82, 104); textSize(19); textStyle(BOLD); text('選擇題（第 ' + (stage4AnsweredCount + 1) + ' / ' + STAGE4_TOTAL_QUESTIONS + ' 題）', modalX, modalY - modalH / 2 + 34);
  let fittedQ = fitTextInBox(activeStage4Question.data.q, modalW - 56, 76, 15.5, 13);
  fill(112, 68, 76); textSize(fittedQ.fontSize); text(fittedQ.text, modalX, modalY - modalH / 2 + 96);
  for (let i = 0; i < 4; i++) {
    let btn = choiceOptionBtns[i];
    btn.w = modalW - 72; btn.h = 42; btn.x = modalX; btn.y = modalY - modalH / 2 + 166 + i * 52;
    push(); translate(btn.x, btn.y); stroke(214, 126, 138); strokeWeight(2);
    fill(isPointInsideButton(mouseX, mouseY, btn) ? color(255, 198, 208) : color(255, 246, 243));
    rect(0, 0, btn.w, btn.h, 16); noStroke(); fill(124, 48, 64); textSize(13.5); textStyle(BOLD); text(activeStage4Question.data.options[i], 0, 1); pop();
  }
  pop();
}

function drawStage4CircleCrossModal() {
  push(); noStroke(); fill(120, 78, 84, 135); rect(width / 2, height / 2, width, height);
  let modalW = min(width * 0.9, 540), modalH = min(height * 0.68, 340), modalX = width / 2, modalY = height / 2;
  stroke(214, 126, 138); strokeWeight(3); fill(255, 251, 247); rect(modalX, modalY, modalW, modalH, 28);
  noStroke(); fill(196, 82, 104); textSize(19); textStyle(BOLD); text('圈叉是非題（第 ' + (stage4AnsweredCount + 1) + ' / ' + STAGE4_TOTAL_QUESTIONS + ' 題）', modalX, modalY - modalH / 2 + 38);
  let fitted = fitTextInBox(activeStage4Question.data.q, modalW - 56, modalH - 155, 16, 13);
  fill(112, 68, 76); textSize(fitted.fontSize); textStyle(NORMAL); text(fitted.text, modalX, modalY - 16);

  stage4CircleBtn = { x: modalX - modalW * 0.2, y: modalY + modalH / 2 - 54, w: min(modalW * 0.34, 150), h: 46 };
  stage4CrossBtn = { x: modalX + modalW * 0.2, y: modalY + modalH / 2 - 54, w: min(modalW * 0.34, 150), h: 46 };

  push(); translate(stage4CircleBtn.x, stage4CircleBtn.y); stroke(196, 96, 116); strokeWeight(2.2);
  fill(isPointInsideButton(mouseX, mouseY, stage4CircleBtn) ? color(255, 178, 190) : color(250, 154, 168));
  rect(0, 0, stage4CircleBtn.w, stage4CircleBtn.h, 23); noStroke(); fill(108, 36, 50); textSize(17); textStyle(BOLD); text('圈（○）', 0, 1); pop();

  push(); translate(stage4CrossBtn.x, stage4CrossBtn.y); stroke(214, 126, 138); strokeWeight(2.2);
  fill(isPointInsideButton(mouseX, mouseY, stage4CrossBtn) ? color(255, 236, 228) : color(255, 248, 244));
  rect(0, 0, stage4CrossBtn.w, stage4CrossBtn.h, 23); noStroke(); fill(142, 62, 78); textSize(17); textStyle(BOLD); text('叉（✕）', 0, 1); pop();
  pop();
}

function submitStage4ChoiceAnswer(optionIdx) {
  if (!activeStage4Question || activeStage4Question.kind !== 'mcq') return;
  if (optionIdx === activeStage4Question.data.answerIndex) { playCorrectDingDongSound(); starScore += 1; hasEarnedStar = true; }
  else { playDollDengDengSound(); starScore = max(0, starScore - 1); triggerScreenShake(22, 11); }
  stage4McqDone = true; stage4AnsweredCount += 1; activeStage4Question = null;
  if (hasEarnedStar && starScore <= 0) { returnToSecondPage(); return; }
  checkStage4Completion();
}

function submitStage4CircleCrossAnswer(userCircle) {
  if (!activeStage4Question || activeStage4Question.kind !== 'tf') return;
  if (userCircle === activeStage4Question.data.answer) { playCorrectDingDongSound(); starScore += 1; hasEarnedStar = true; }
  else { playDollDengDengSound(); starScore = max(0, starScore - 1); triggerScreenShake(22, 11); }
  stage4TfDone = true; stage4AnsweredCount += 1; activeStage4Question = null;
  if (hasEarnedStar && starScore <= 0) { returnToSecondPage(); return; }
  checkStage4Completion();
}

function checkStage4Completion() {
  if (stage4AnsweredCount >= STAGE4_TOTAL_QUESTIONS) {
    completedStages[3] = true; unlockedStageIndex = max(unlockedStageIndex, 4);
    isPlayingStage4 = false; selectedStageIndex = null;
    enterStageMapAndSyncProgress(3);
    startExplorerWalkToStage(4);
  }
}

function drawStarDepletedModal() {
  push(); noStroke(); fill(120, 78, 84, 130); rect(width / 2, height / 2, width, height);
  let modalW = min(width * 0.84, 420), modalH = 220, modalX = width / 2, modalY = height / 2;
  stroke(214, 126, 138); strokeWeight(3); fill(255, 251, 247); rect(modalX, modalY, modalW, modalH, 28);
  noStroke(); fill(196, 68, 92); textSize(24); textStyle(BOLD); text('星星被扣光', modalX, modalY - 26);
  starDepletedReturnBtn = { x: modalX, y: modalY + 46, w: 156, h: 44 };
  push(); translate(starDepletedReturnBtn.x, starDepletedReturnBtn.y); stroke(212, 112, 128); strokeWeight(2.2);
  fill(isPointInsideButton(mouseX, mouseY, starDepletedReturnBtn) ? color(255, 168, 178) : color(248, 148, 160));
  rect(0, 0, 156, 44, 22); noStroke(); fill(118, 42, 56); textSize(15); textStyle(BOLD); text('返回頁面', 0, 1); pop();
  pop();
}

// --- 首頁與「山坡道路＋終點旗幟」關卡地圖 ---
function drawFullScreenBackground() {
  if (bgLoaded && bgImg && bgImg.width > 0) {
    let s = max(width / bgImg.width, height / bgImg.height);
    push(); translate(width / 2, height / 2); noTint(); image(bgImg, 0, 0, bgImg.width * s, bgImg.height * s); pop();
  } else {
    push(); noStroke(); let grad = drawingContext.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#fff5ee'); grad.addColorStop(0.5, '#ffece6'); grad.addColorStop(1, '#fbe0d9');
    drawingContext.fillStyle = grad; rect(width / 2, height / 2, width, height); pop();
  }
}

function drawCozyFullScreenBackdrop() {
  drawFullScreenBackground();
  push(); noStroke(); fill(255, 249, 244, 135); rect(width / 2, height / 2, width, height); pop();
  for (let d of cozyDecors) { d.update(); d.display(); }
}

function drawTitleBanner(floatOffsetY) {
  let titleX = width / 2, titleY = height * 0.32 + floatOffsetY, bottomY = titleY + 95;
  if (titleLoaded && titleImg) {
    let ratio = min(min(width * 0.78, 680) / titleImg.width, (height * 0.34) / titleImg.height);
    push(); translate(titleX, titleY); noTint(); image(titleImg, 0, 0, titleImg.width * ratio, titleImg.height * ratio); pop();
    bottomY = titleY + (titleImg.height * ratio) / 2 + 22;
  } else {
    push(); translate(titleX, titleY); stroke(214, 120, 134); strokeWeight(3.5); fill(255, 250, 246); rect(0, 0, min(width * 0.78, 520), 110, 28);
    noStroke(); fill(204, 88, 112); textSize(42); textStyle(BOLD); text('生理期解憂室', 0, -10); pop();
  }
  return bottomY;
}

function drawMenuButtons(topStartY, floatOffsetY) {
  let btnW = constrain(width * 0.34, 220, 310), btnH = constrain(height * 0.068, 48, 58), gapY = btnH + 16;
  startBtn = { x: width / 2, y: max(topStartY + btnH / 2, height * 0.55 + floatOffsetY), w: btnW, h: btnH };
  guideBtn = { x: width / 2, y: startBtn.y + gapY, w: btnW, h: btnH };
  let isHoverStart = !showGuideModal && isPointInsideButton(mouseX, mouseY, startBtn);
  let isHoverGuide = !showGuideModal && isPointInsideButton(mouseX, mouseY, guideBtn);
  startBtnScale = lerp(startBtnScale, isHoverStart ? 1.05 : 1.0, 0.15);
  guideBtnScale = lerp(guideBtnScale, isHoverGuide ? 1.05 : 1.0, 0.15);

  push(); translate(startBtn.x, startBtn.y); scale(startBtnScale); stroke(212, 112, 128); strokeWeight(2.5);
  fill(isHoverStart ? color(255, 168, 178) : color(248, 148, 160)); rect(0, 0, btnW, btnH, 24);
  noStroke(); fill(118, 42, 56); textSize(19); textStyle(BOLD); text('遊戲開始', 0, 1); pop();

  push(); translate(guideBtn.x, guideBtn.y); scale(guideBtnScale); stroke(218, 134, 146); strokeWeight(2.2);
  fill(isHoverGuide ? color(255, 244, 236) : color(255, 251, 247)); rect(0, 0, btnW, btnH, 24);
  noStroke(); fill(142, 68, 82); textSize(19); textStyle(BOLD); text('遊戲說明', 0, 1); pop();
}

function fitTextInBox(rawText, maxBoxW, maxBoxH, preferredSize, minSize) {
  const singleBlockText = String(rawText).replace(/\s*\n+\s*/g, ' ').trim();
  let currentSize = preferredSize, formattedText = singleBlockText;
  while (currentSize > minSize) {
    textSize(currentSize);
    let lines = [], line = '';
    for (let ch of singleBlockText) {
      if (textWidth(line + ch) > max(20, maxBoxW - 12) && line.length > 0) { lines.push(line); line = ch; }
      else line += ch;
    }
    if (line.length > 0) lines.push(line);
    if (lines.length * currentSize * 1.42 <= maxBoxH) { formattedText = lines.join('\n'); break; }
    currentSize -= 0.5;
  }
  return { fontSize: currentSize, text: formattedText };
}

function drawStageDetailModal(index) {
  let stage = stages[index], isKnowledgeStage = index === 0;
  push(); noStroke(); fill(20, 8, 14, 175); rect(width / 2, height / 2, width, height);
  let modalW = min(width * 0.92, 620), modalH = min(height * 0.84, 490), modalX = width / 2, modalY = height / 2;
  stroke(214, 126, 138); strokeWeight(3); fill(255, 251, 247); rect(modalX, modalY, modalW, modalH, 28);
  noStroke(); fill(196, 82, 104); textSize(20); textStyle(BOLD); text(stage.title, modalX, modalY - modalH / 2 + 34);

  let actionBtnY = modalY + modalH / 2 - 64, navRowY = actionBtnY - 68, closeBtnY = modalY + modalH / 2 - 20;
  if (isKnowledgeStage) {
    let pageData = knowledgePages[knowledgePageIndex];
    fill(176, 84, 102); textSize(14); text('第 ' + (knowledgePageIndex + 1) + ' 頁：' + pageData.heading + ' (' + (knowledgePageIndex + 1) + '/' + knowledgePages.length + ')', modalX, modalY - modalH / 2 + 64);
    let boxH = max(110, navRowY - 28 - (modalY - modalH / 2 + 84)), boxY = modalY - modalH / 2 + 84 + boxH / 2;
    stroke(238, 198, 204); fill(255, 247, 243); rect(modalX, boxY, modalW - 64, boxH, 16);
    let fitted = fitTextInBox(pageData.body, modalW - 88, boxH - 20, 14.5, 11.5);
    noStroke(); fill(112, 68, 76); textSize(fitted.fontSize); textStyle(NORMAL); text(fitted.text, modalX, boxY);

    prevPageBtn = { x: modalX - modalW * 0.26, y: navRowY, w: 104, h: 36 };
    nextPageBtn = { x: modalX + modalW * 0.26, y: navRowY, w: 104, h: 36 };
    push(); translate(prevPageBtn.x, prevPageBtn.y); stroke(214, 126, 138); fill(knowledgePageIndex > 0 ? color(255, 248, 243) : color(248, 240, 238)); rect(0, 0, 104, 36, 18); noStroke(); fill(152, 66, 82); textSize(13.5); textStyle(BOLD); text('← 上一頁', 0, 1); pop();
    push(); translate(nextPageBtn.x, nextPageBtn.y); stroke(214, 126, 138); fill(knowledgePageIndex < knowledgePages.length - 1 ? color(255, 248, 243) : color(248, 240, 238)); rect(0, 0, 104, 36, 18); noStroke(); fill(152, 66, 82); textSize(13.5); textStyle(BOLD); text('下一頁 →', 0, 1); pop();
  } else {
    let boxH = max(110, actionBtnY - 34 - (modalY - modalH / 2 + 64)), boxY = modalY - modalH / 2 + 64 + boxH / 2;
    stroke(238, 198, 204); fill(255, 247, 243); rect(modalX, boxY, modalW - 64, boxH, 16);
    let fitted = fitTextInBox(stage.desc, modalW - 88, boxH - 20, 15, 12);
    noStroke(); fill(118, 74, 82); textSize(fitted.fontSize); textStyle(NORMAL); text(fitted.text, modalX, boxY);
  }

  modalActionBtn = { x: modalX, y: actionBtnY, w: min(modalW * 0.64, 280), h: 42 };
  push(); translate(modalActionBtn.x, modalActionBtn.y); stroke(212, 112, 128); strokeWeight(2);
  fill(isPointInsideButton(mouseX, mouseY, modalActionBtn) ? color(255, 168, 178) : color(248, 148, 160));
  rect(0, 0, modalActionBtn.w, modalActionBtn.h, 21); noStroke(); fill(118, 42, 56); textSize(14); textStyle(BOLD); text(stage.actionLabel, 0, 1); pop();

  modalCloseBtn = { x: modalX, y: closeBtnY, w: 120, h: 26 };
  noStroke(); fill(158, 106, 116); textSize(12); text('稍後再看（關閉）', modalCloseBtn.x, modalCloseBtn.y); pop();
}

function isPointInsideButton(px, py, btn) {
  if (!btn || btn.w <= 0 || btn.h <= 0 || Number.isNaN(px) || Number.isNaN(py)) return false;
  let pad = isTouchOrMobileOrTablet ? 6 : 0;
  return abs(px - btn.x) <= btn.w / 2 + pad && abs(py - btn.y) <= btn.h / 2 + pad;
}
function isMouseInsideButton(btn) { return isPointInsideButton(mouseX, mouseY, btn); }

function updateCursorStyle() { const hand = showGuideModal
    ? [guidePrevBtn, guideNextBtn, guideCloseBtn].some(isMouseInsideButton)
    : isMouseInsideButton(startBtn) || isMouseInsideButton(guideBtn);
  cursor(hand ? HAND : ARROW); }
function updateStage2CursorStyle() { cursor((activeQuestion ? (isMouseInsideButton(trueAnswerBtn) || isMouseInsideButton(falseAnswerBtn)) : isMouseInsideButton(stage2BackBtn)) ? HAND : ARROW); }
function updateStage3CursorStyle() {
  if (activeChoiceQuestion) { for (let b of choiceOptionBtns) if (isMouseInsideButton(b)) { cursor(HAND); return; } cursor(ARROW); return; }
  cursor(isMouseInsideButton(stage3BackBtn) ? HAND : ARROW);
}
function updateStage4CursorStyle() {
  if (activeStage4Question) {
    if (activeStage4Question.kind === 'mcq') { for (let b of choiceOptionBtns) if (isMouseInsideButton(b)) { cursor(HAND); return; } }
    else if (isMouseInsideButton(stage4CircleBtn) || isMouseInsideButton(stage4CrossBtn)) { cursor(HAND); return; }
    cursor(ARROW); return;
  }
  cursor(isMouseInsideButton(stage4BackBtn) ? HAND : ARROW);
}
function updateStage5CursorStyle() {
  updateStage5FeedbackTransition();
  if (stage5CompletedSummary) {
    cursor(enlargedSummaryCardKey || isMouseInsideButton(stage5FirstCardHitBox) || isMouseInsideButton(stage5SecondCardHitBox) || isMouseInsideButton(stage5SummaryMapBtn) || isMouseInsideButton(stage5SummaryRetryBtn) || isMouseInsideButton(stage5DownloadFirstCardBtn) || isMouseInsideButton(stage5DownloadSecondCardBtn) ? HAND : ARROW);
    return;
  }
  if (isMouseInsideButton(stage5BackToMapBtn) || (stage5Gender === null && (isMouseInsideButton(stage5MaleBtn) || isMouseInsideButton(stage5FemaleBtn)))) { cursor(HAND); return; }
  if (stage5FeedbackTimer <= 0 && stage5ActiveQuestion) for (let i = 0; i < stage5ActiveQuestion.options.length; i++) if (isMouseInsideButton(stage5RadioOptionBtns[i])) { cursor(HAND); return; }
  cursor(ARROW);
}

function keyPressed() {
  ensureAudioContext();
  if (!isGameStarted || isPlayingStage2 || isPlayingStage3 || isPlayingStage4 || isPlayingStage5) return;
  if (eggScene) {
    eggKeyPressed();
  } else if (freeRoam && keyCode === ENTER) {
    const near = getNearbyEgg();
    if (near) openEggScene(near.type, near.i);
  }
}

function handleSingleTapAt(px, py) {
  ensureAudioContext();
  if (isGameStarted && isPlayingStage2) {
    if (activeQuestion) { if (isPointInsideButton(px, py, trueAnswerBtn)) { submitTrueFalseAnswer(true); return true; } if (isPointInsideButton(px, py, falseAnswerBtn)) { submitTrueFalseAnswer(false); return true; } return false; }
    if (isPointInsideButton(px, py, stage2BackBtn)) { isPlayingStage2 = false; activeQuestion = null; fallingItems = []; releasePlatformTouchControls(); return true; }
    return handlePlatformControlPressAt(px, py);
  }
  if (isGameStarted && isPlayingStage3) {
    if (activeChoiceQuestion) { for (let i = 0; i < choiceOptionBtns.length; i++) if (isPointInsideButton(px, py, choiceOptionBtns[i])) { submitStage3ChoiceAnswer(i); return true; } return false; }
    if (isPointInsideButton(px, py, stage3BackBtn)) { isPlayingStage3 = false; activeChoiceQuestion = null; flyingStars = []; releasePlatformTouchControls(); return true; }
    return handlePlatformControlPressAt(px, py);
  }
  if (isGameStarted && isPlayingStage4) {
    if (activeStage4Question) {
      if (activeStage4Question.kind === 'mcq') { for (let i = 0; i < choiceOptionBtns.length; i++) if (isPointInsideButton(px, py, choiceOptionBtns[i])) { submitStage4ChoiceAnswer(i); return true; } }
      else { if (isPointInsideButton(px, py, stage4CircleBtn)) { submitStage4CircleCrossAnswer(true); return true; } if (isPointInsideButton(px, py, stage4CrossBtn)) { submitStage4CircleCrossAnswer(false); return true; } }
      return false;
    }
    if (isPointInsideButton(px, py, stage4BackBtn)) { isPlayingStage4 = false; activeStage4Question = null; releasePlatformTouchControls(); return true; }
    return handlePlatformControlPressAt(px, py);
  }
  if (isGameStarted && isPlayingStage5) {
    if (stage5CompletedSummary) {
      if (enlargedSummaryCardKey) { enlargedSummaryCardKey = null; return true; }
      if (isPointInsideButton(px, py, stage5DownloadFirstCardBtn)) { const s = getStarRewardCardSpec(starScore); downloadRewardCardPng(s, '星星卡片・' + s.label, s.rangeText, '星星卡片_' + s.label); return true; }
      if (stage5SummaryPhase === 'second_card' && isPointInsideButton(px, py, stage5DownloadSecondCardBtn)) { const q = getStage5ScoreCardSpec(stage5Gender, stage5Score, stage5CorrectCount); downloadRewardCardPng(q, '第五關卡片・' + q.label, q.rangeText, '第五關卡片_' + q.label); return true; }
      if (isPointInsideButton(px, py, stage5FirstCardHitBox)) { enlargedSummaryCardKey = 'first'; return true; }
      if (stage5SummaryPhase === 'second_card' && isPointInsideButton(px, py, stage5SecondCardHitBox)) { enlargedSummaryCardKey = 'second'; return true; }
      if (isPointInsideButton(px, py, stage5SummaryMapBtn)) { isPlayingStage5 = false; stage5ActiveQuestion = null; return true; }
      if (isPointInsideButton(px, py, stage5SummaryRetryBtn)) { initStage5Game(false); return true; }
      return false;
    }
    if (isPointInsideButton(px, py, stage5BackToMapBtn)) { isPlayingStage5 = false; stage5ActiveQuestion = null; return true; }
    if (stage5Gender === null) {
      if (isPointInsideButton(px, py, stage5MaleBtn)) { startStage5QuizForGender('male'); return true; }
      if (isPointInsideButton(px, py, stage5FemaleBtn)) { startStage5QuizForGender('female'); return true; }
      return false;
    }
    if (stage5FeedbackTimer <= 0 && stage5ActiveQuestion) {
      for (let i = 0; i < stage5ActiveQuestion.options.length; i++) if (isPointInsideButton(px, py, stage5RadioOptionBtns[i])) { handleStage5RadioClick(i); return true; }
    }
    return false;
  }
  if (isGameStarted) return handleStageMapTap(px, py);
  if (showGuideModal) return handleGuideTap(px, py);
  if (isPointInsideButton(px, py, startBtn)) {
    requestLandscapeFullscreenIfTablet();
    enterStageMapAndSyncProgress(-1);
    return true;
  }
  if (isPointInsideButton(px, py, guideBtn)) { requestLandscapeFullscreenIfTablet(); guidePage = 0; showGuideModal = true; return true; }
  return false;
}

function mousePressed() { if (frameCount - lastTouchPressFrame < 14) return; handleSingleTapAt(mouseX, mouseY); }
function mouseReleased() { releasePlatformTouchControls(); }
function touchStarted() {
  ensureAudioContext(); isTouchOrMobileOrTablet = true; lastTouchPressFrame = frameCount;
  if (touches && touches.length > 0) { handleSingleTapAt(touches[0].x, touches[0].y); return false; }
  handleSingleTapAt(mouseX, mouseY); return false;
}
function touchEnded() { releasePlatformTouchControls(); return false; }

function windowResized() {
  detectDeviceType();
  const { vw, vh } = getViewportSize();
  resizeCanvas(vw, vh);
  invalidateMapBackground();
  initPinkBgShapes();
  initStage5SummaryDecors();
}
// =====================================================================
// 新增：金幣、錢包、釣魚、魚類收集冊、草叢小動物、手機拍照與相簿
// =====================================================================
const FISH = [ // 名稱, 金幣, 最短cm, 最長cm, 顏色
  ['小丑魚',1,6,11,'#f28c38'],['孔雀魚',1,3,6,'#6ac6d8'],['泥鰍',1,8,20,'#9a7b55'],['吳郭魚',1,15,40,'#8d9aa0'],['沙丁魚',1,10,20,'#a9c3d6'],['金魚',1,5,18,'#ee6a4c'],
  ['鯽魚',2,10,30,'#b8a46a'],['香魚',2,12,25,'#b9cf7a'],['鯖魚',2,25,45,'#4f7f9c'],['秋刀魚',2,25,35,'#7d93b5'],['河豚',2,10,35,'#d9c36a'],
  ['鱸魚',3,30,70,'#6f8a6a'],['鯉魚',3,30,80,'#d98a4a'],['鰻魚',3,40,90,'#5e5a4a'],['比目魚',3,25,60,'#a58c6c'],
  ['鮭魚',4,50,100,'#e8857a'],['石斑魚',4,40,120,'#8a6a5a'],['翻車魚',4,100,250,'#98a8c0'],
  ['黑鮪魚',5,120,280,'#34507a'],['彩虹龍魚',5,50,90,'#c86ac8']
];
const ANIMALS = [['小兔子','#fff4ee','蹭蹭你的手，耳朵抖呀抖～'],['小松鼠','#c8804a','抱著果實，對你眨眨眼～'],['小橘貓','#f0a44a','呼嚕呼嚕，翻肚肚要摸摸～'],['小刺蝟','#a88a6c','把刺收好，鼻子碰碰你～'],['小雞','#ffd84a','啾啾啾，黏在你腳邊～']];
const GRASS = [{u:0.72,v:0.82},{u:0.34,v:0.70},{u:0.78,v:0.51},{u:0.29,v:0.34}];
const LOG_SPOT = { u: 0.72, v: 0.125 };
const SAVE_KEY = 'periodAdventureSave';

// 扭蛋新增卡片
PIT_DATA[0].items.push(['量多型衛生棉','經血量多的時候使用，仍要記得按時更換。','dayPad'],['加長夜用','翻身比較多的人，可以選更長的款式。','nightPad'],['暖腹貼','隔著衣物使用，睡覺時不建議貼著。','warmer'],['備用生理褲','放一件在包包，突然來也不慌。','pants']);
PIT_DATA[1].items.push(['熱可可券','喝點溫暖的，慢慢放鬆下來。'],['早睡券','今晚早點睡，身體會謝謝你。'],['散步券','有力氣的話，出去走走也很好。'],['哭哭券','想哭就哭，情緒沒有對錯。'],['求助券','需要幫忙就開口，有人願意幫你。'],['幸運券','祝你今天遇到一件小好事。']);
PIT_DATA[2].items.push(['冰飲勇者','肚子在抗議了，你還在加冰塊？'],['久坐雕像','坐到長根了嗎？起來動一動。'],['早餐失蹤','早餐呢？被你的賴床吃掉了？'],['手機黏黏','再滑下去，天都要亮了喔。'],['硬撐專家','「我沒事」說得很熟，臉色可沒配合。'],['迷糊收納','暖暖包買了三包，一包都找不到？']);

const S = { coins: 0, fish: {}, photos: [] };
try {
  const d = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (d) { Object.assign(S, d.s); (d.g || []).forEach((a, i) => a.forEach((n) => gachaCollected[i].add(n))); }
} catch (e) {}
function saveGame() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify({ s: S, g: gachaCollected.map((x) => [...x]) })); } catch (e) {}
}

let X = null;          // 目前的視窗 { type, ... }
let xBtns = [];
let grassCool = GRASS.map(() => false);
let bonusGiven = false;
let toastMsg = '', toastT = 0;
const photoCache = new Map();

function toast(m) { toastMsg = m; toastT = 160; }
function addCoins(n) { S.coins += n; saveGame(); }
function spendCoin() {
  if (S.coins < 1) { toast('金幣不夠！到海上的木頭釣魚賺金幣吧'); return false; }
  addCoins(-1); return true;
}
function openView(type, data = {}) { X = { type, t: 0, page: 0, ...data }; xBtns = []; mapExplorer.walking = false; mapExplorer.path = []; }
function btn(x, y, w, h, text_, fn, tone) {
  const b = { fn };
  pxButton(b, x, y, w, h, text_, true, tone);
  xBtns.push(b);
}

// ---------------- 像素風圖案（與地圖背景同樣的色塊畫法與配色） ----------------
const INK = '#60382a';
// 以 u×u 色塊填滿多邊形
function pxPoly(c, pts, col, u = 2) {
  c.noStroke(); c.fill(col);
  const ys = pts.map((p) => p[1]);
  for (let y = Math.min(...ys); y < Math.max(...ys); y += u) {
    const m = y + u / 2, xs = [];
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; if ((a[1] > m) !== (b[1] > m)) xs.push(a[0] + (m - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); });
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const l = Math.round(xs[i] / u) * u, r = Math.round(xs[i + 1] / u) * u;
      if (r > l) c.rect(l, y, r - l, u);
    }
  }
}
function pxOval(c, x, y, rx, ry, col, line = INK, u = 2) {
  const ring = (a, b) => Array.from({ length: 24 }, (_, i) => [x + Math.cos(i * Math.PI / 12) * a, y + Math.sin(i * Math.PI / 12) * b]);
  if (line) pxPoly(c, ring(rx + u, ry + u), line, u);
  pxPoly(c, ring(rx, ry), col, u);
}
function pxShape(c, pts, col) { // 外框多邊形
  [[-2, 0], [2, 0], [0, -2], [0, 2]].forEach((o) => pxPoly(c, pts.map((p) => [p[0] + o[0], p[1] + o[1]]), INK));
  pxPoly(c, pts, col);
}
function pxDot(c, x, y, w, h, col) { c.noStroke(); c.fill(col); c.rect(x, y, w, h); }

function paintFish(c, i, x, y, s, flip = 1) {
  const col = FISH[i][4], ry = i === 17 || i === 10 ? 18 : (i === 13 ? 6 : 12);
  c.push(); c.rectMode(CORNER); c.translate(x, y); c.scale(s * flip, s);
  pxShape(c, [[-18, 0], [-34, -14], [-28, 0], [-34, 14]], col);
  pxShape(c, [[-8, -ry + 2], [4, -ry - 9], [10, -ry + 2]], col);
  pxOval(c, 0, 0, 22, ry, col);
  pxOval(c, -1, ry * 0.45, 15, ry * 0.35, '#fff0d8', null);
  pxOval(c, -4, -ry * 0.5, 12, 2, 'rgba(255,255,255,0.45)', null);
  if (i === 0) [-10, 4].forEach((k) => pxDot(c, k, -10, 4, 20, '#fffaee'));
  else if (i === 19) ['#ffd84a', '#6ac6d8', '#8ad07a'].forEach((k, n) => pxDot(c, -12 + n * 8, -8, 4, 14, k));
  else for (let n = 0; n < 6; n++) pxDot(c, -14 + n * 4, n % 2 ? -4 : 0, 2, 2, 'rgba(60,40,40,0.4)'); // 魚鱗
  pxDot(c, 5, -ry + 4, 2, ry, 'rgba(60,40,40,0.35)'); // 鰓
  pxDot(c, 11, -6, 6, 6, '#ffffff'); pxDot(c, 13, -4, 4, 4, '#281c20'); pxDot(c, 18, 3, 4, 2, INK);
  c.pop();
}
function paintAnimal(c, k, x, y, s, happy) {
  const col = ANIMALS[k][1], belly = '#fff6e4';
  c.push(); c.rectMode(CORNER); c.translate(x, y); c.scale(s);
  pxOval(c, 0, 30, 24, 4, 'rgba(40,30,30,0.3)', null);
  if (k === 0) [-9, 9].forEach((e) => { pxOval(c, e, -34, 5, 15, col); pxOval(c, e, -33, 2, 10, '#f4a6b0', null); });
  if (k === 1) { pxOval(c, 24, -4, 13, 24, col); pxOval(c, 26, -8, 6, 15, '#e8a870', null); }
  if (k === 2) { pxOval(c, 22, 14, 6, 14, col); [-1, 1].forEach((d) => { pxShape(c, [[d * 20, -14], [d * 16, -36], [d * 4, -23]], col); pxPoly(c, [[d * 16, -18], [d * 15, -29], [d * 8, -22]], '#f4a6b0'); }); }
  if (k === 3) for (let a = 165; a <= 375; a += 30) { const q = (d, r) => [Math.cos((a + d) * Math.PI / 180) * r, -2 + Math.sin((a + d) * Math.PI / 180) * r]; pxShape(c, [q(-16, 22), q(0, 37), q(16, 22)], '#7a5c46'); }
  if (k === 1 || k === 2) [-6, 2, 10].forEach((n) => pxDot(c, k === 1 ? 22 : 20, n, 8, 2, '#9a5a30'));
  pxOval(c, 0, 14, 17, 15, col); pxOval(c, 0, 17, 10, 10, belly, null);
  [-9, 9].forEach((e) => pxOval(c, e, 28, 6, 3, belly));
  pxOval(c, 0, -8, 21, 18, col); pxOval(c, 0, -1, 11, 7, belly, null);
  pxOval(c, -8, -20, 7, 3, 'rgba(255,255,255,0.4)', null);
  if (k === 4) pxShape(c, [[-2, -24], [2, -34], [8, -26]], col);
  [-10, 8].forEach((e) => {
    if (happy) { pxDot(c, e - 2, -10, 2, 2, INK); pxDot(c, e, -12, 4, 2, INK); pxDot(c, e + 4, -10, 2, 2, INK); }
    else { pxDot(c, e - 1, -13, 5, 7, '#3c2422'); pxDot(c, e, -12, 2, 2, '#ffffff'); }
  });
  [-16, 11].forEach((e) => pxDot(c, e, -3, 6, 4, 'rgba(255,120,140,0.6)'));
  pxPoly(c, [[-4, -4], [4, -4], [0, 2]], k === 4 ? '#ee8a30' : '#7a4038');
  if (k === 2) [-24, 16].forEach((e) => { pxDot(c, e, -2, 8, 1, INK); pxDot(c, e, 2, 8, 1, INK); });
  c.pop();
}
function paintBush(c, x, y, s, sway = 0) {
  c.push(); c.rectMode(CORNER); c.translate(x, y); c.scale(s);
  for (let j = -4; j <= 4; j++) pxPoly(c, [[j * 6 - 3, 8], [j * 7 + sway, -20 + Math.abs(j) * 3], [j * 6 + 3, 8]], j % 2 ? '#a4b642' : '#3e6258');
  [[-18, 4, 12, 8], [18, 4, 12, 8], [0, 2, 16, 11]].forEach((b) => { pxOval(c, b[0], b[1], b[2], b[3], '#7e9a3e', '#3e6258'); pxOval(c, b[0] - 3, b[1] - 3, b[2] * 0.5, b[3] * 0.4, '#a4b644', null); });
  [[-14, -2], [12, 4], [4, -8]].forEach((p) => { pxDot(c, p[0] - 2, p[1], 6, 2, '#fff4ee'); pxDot(c, p[0], p[1] - 2, 2, 6, '#fff4ee'); pxDot(c, p[0], p[1], 2, 2, '#ffc83c'); });
  c.pop();
}
function paintWater(c, x, y, w, h, t) {
  c.push(); c.rectMode(CORNER); pxDot(c, x, y, w, h, '#658587');
  for (let j = 0; j * 18 + 14 < h; j++) for (let i = 0; i < 6; i++) {
    const wx = Math.floor((i * 67 + j * 41 + t * (0.4 + (j % 3) * 0.3)) % (w - 24) / 3) * 3, wy = y + j * 18 + 8 + Math.round(Math.sin(t * 0.05 + i + j) * 2) * 2;
    pxDot(c, x + wx, wy, 15, 3, (i + j) % 3 ? '#78969a' : '#c6d8cc'); pxDot(c, x + wx + 3, wy + 3, 15, 3, '#56747c');
  }
  c.pop();
}
function paintPillar(c, x, y, w, h) { // 地圖上的水面石柱
  pxDot(c, x, y + 9, w * 0.55, h, '#5e5a5e'); pxDot(c, x + w * 0.55, y + 9, w * 0.45, h, '#7a6850');
  pxDot(c, x, y, w, 9, '#e0ac68'); pxDot(c, x, y + 9 + h, w, 3, '#c6d8cc');
}
function paintBait(c, x, y) {
  pxShape(c, [[x - 10, y - 8], [x + 10, y - 8], [x + 8, y + 10], [x - 8, y + 10]], '#d25a64');
  pxDot(c, x - 11, y - 11, 22, 4, '#fff4de'); pxDot(c, x - 6, y - 2, 12, 6, '#fff4de');
  [[-5, -14], [-3, -17], [0, -18], [2, -15], [5, -16]].forEach((p) => pxDot(c, x + p[0], y + p[1], 3, 4, '#e8857a'));
}
function paintLog(c, x, y, s, rod = true) {
  c.push(); c.rectMode(CORNER); c.translate(x, y); c.scale(s);
  pxDot(c, -54, 12, 100, 3, '#c6d8cc');
  pxShape(c, [[-50, -10], [38, -10], [38, 12], [-50, 12], [-54, 4], [-54, -4]], '#8c5e38');
  [[-42, -5, 22], [-10, 1, 28], [-34, 7, 18]].forEach((l) => pxDot(c, l[0], l[1], l[2], 2, '#6e462c'));
  pxDot(c, -46, -9, 78, 2, '#ac784a');
  pxOval(c, 38, 1, 7, 11, '#d6a66c'); pxOval(c, 38, 1, 3, 6, '#ac784a', null);
  if (rod) {
    for (let i = 0; i < 24; i++) pxDot(c, -32 + i * 2, -10 - i * 2.2, 4, 4, i < 7 ? '#d68a48' : INK); // 釣竿
    pxOval(c, -20, -20, 4, 4, '#b8c4cc'); pxDot(c, -21, -21, 2, 2, INK); // 捲線器
    for (let i = 0; i < 14; i++) pxDot(c, 17 + i, -60 + i * 4.4, 1.5, 4, '#fffaf0');
    pxOval(c, 31, 2, 3, 5, '#d64650'); pxDot(c, 28, -2, 7, 3, '#fffaf0');
  }
  paintBait(c, 2, -20);
  c.pop();
}

// ---------------- 照片 ----------------
function makePhoto(spec) {
  const key = JSON.stringify(spec);
  if (photoCache.has(key)) return photoCache.get(key);
  const g = createGraphics(240, 300);
  const n = (i, k) => seededNoise(i + (spec.seed || 0), k);
  if (spec.mode === 'river' || spec.mode === 'fish') {
    paintWater(g, 0, 0, 240, 300, spec.seed);
    paintPillar(g, 18, 24, 34, 40); paintPillar(g, 186, 52, 30, 30);
    if (spec.mode === 'river') { paintLog(g, 120, 190, 1.3); paintFish(g, 1, 60, 262, 0.7); paintFish(g, 5, 186, 120, 0.6, -1); }
    else for (let i = 0; i < 18; i++) pxOval(g, n(i, 1) * 240, n(i, 2) * 300, 3, 3, '#c6d8cc', null);
  } else {
    pxDot(g, 0, 0, 240, 150, '#b4d8dc'); pxDot(g, 0, 0, 240, 45, '#9cc8d4');
    [[46, 38], [176, 58]].forEach((p) => [[0, 0, 26], [-22, 5, 16], [22, 5, 18]].forEach((q) => pxOval(g, p[0] + q[0], p[1] + q[1], q[2], q[2] * 0.55, '#fffaf0', null, 3)));
    pxPoly(g, [[0, 132], [62, 68], [128, 132]], '#5c8490', 3); pxPoly(g, [[80, 132], [164, 52], [240, 120], [240, 132]], '#658587', 3);
    pxPoly(g, [[144, 72], [164, 52], [184, 68], [172, 74], [164, 68], [154, 78]], '#fffaf0', 3);
    paintWater(g, 0, 126, 240, 36, spec.seed);
    pxDot(g, 0, 156, 240, 144, '#80a05a');
    pxOval(g, 30, 178, 80, 26, '#80a05a', '#ded6aa', 3); pxOval(g, 214, 186, 84, 34, '#5c8458', '#ded6aa', 3);
    for (let i = 0; i < 260; i++) pxDot(g, Math.floor(n(i, 3) * 80) * 3, 162 + Math.floor(n(i, 4) * 46) * 3, 3, 3, i % 2 ? '#6c8c4a' : '#a0bc66');
    pxPoly(g, [[105, 156], [123, 156], [190, 300], [46, 300]], '#ded6aa', 3); pxPoly(g, [[108, 156], [120, 156], [182, 300], [54, 300]], '#bc8654', 3);
    for (let y = 168; y < 300; y += 15) for (let i = 0; i < 4; i++) pxDot(g, 108 - (y - 156) * 0.4 + i * (6 + (y - 156) * 0.22), y, 8, 3, '#a0704a');
    pxDot(g, 114, 98, 3, 58, INK); pxPoly(g, [[117, 98], [142, 108], [117, 118]], '#d6505a');
    paintBush(g, 30, 214, 0.9); paintBush(g, 208, 244, 1.1); paintBush(g, 22, 288, 1.2);
  }
  if (spec.mode === 'fish') paintFish(g, spec.fish, 124, 150, 3.2);
  if (spec.mode === 'animal') { paintAnimal(g, spec.animal, 120, 214, 2.2, true); paintBush(g, 60, 282, 1); paintBush(g, 188, 286, 0.9); }
  if (spec.mode === 'selfie') {
    if (playerWalkImg && playerWalkLoaded) {
      const fw = playerWalkImg.width / PLAYER_WALK_FRAMES;
      g.image(playerWalkImg, 20, 130, 150 * fw / playerWalkImg.height, 150, 0, 0, fw, playerWalkImg.height);
    } else { pxOval(g, 76, 236, 24, 34, '#e86884'); pxOval(g, 76, 182, 30, 30, '#50302a'); pxOval(g, 76, 190, 22, 21, '#ffdcbe', null); [66, 84].forEach((e) => pxDot(g, e, 186, 4, 6, INK)); pxDot(g, 72, 200, 9, 3, '#d6505a'); }
    paintAnimal(g, spec.animal, 166, 232, 1.6, true);
  }
  g.noFill(); g.stroke('#fff4de'); g.strokeWeight(8); g.rect(0, 0, 240, 300);
  photoCache.set(key, g);
  if (photoCache.size > 40) { const [k, old] = photoCache.entries().next().value; removeGraphicsSafely(old); photoCache.delete(k); }
  return g;
}
function openCamera(animal, fish, mode) {
  const caught = Object.keys(S.fish).map(Number);
  openView('phone', { animal: animal ?? floor(random(ANIMALS.length)), fish: fish ?? (caught.length ? random(caught) : null), mode: mode || (animal == null ? 'scene' : 'selfie'), seed: floor(random(999)), shot: null, flash: 0 });
}
function drawPhone() {
  pxBox(40, 8, 280, 536, [70, 54, 66], [40, 28, 36], 8);
  const spec = X.shot || { mode: X.mode, animal: X.animal, fish: X.fish, seed: X.seed };
  image(makePhoto(spec), 180, 218, 240, 300);
  if (X.flash > 0) { noStroke(); fill(255, X.flash * 25); rect(180, 218, 240, 300); X.flash--; }
  if (X.shot) {
    label('已儲存到相簿 ♡', 180, 392, 15, [255, 244, 220]);
    btn(125, 440, 100, 36, '下載照片', () => saveCanvas(makePhoto(spec), '冒險照片_' + Date.now(), 'png'));
    btn(235, 440, 100, 36, '再拍一張', () => { X.shot = null; X.seed = floor(random(999)); });
    btn(180, 490, 150, 34, '打開相簿', () => openView('album'));
    return;
  }
  [['selfie', '合照'], ['animal', '動物'], ['scene', '風景'], ['river', '河流'], ['fish', '魚']].forEach(([m, n], i) => btn(80 + i * 50, 394, 46, 28, n, () => {
    if (m === 'fish' && X.fish === null) toast('先釣到一隻魚，才能拍魚喔');
    else X.mode = m;
  }, X.mode === m ? [255, 190, 190] : undefined));
  btn(180, 468, 90, 50, '● 拍照', () => {
    X.shot = { ...spec }; X.flash = 10;
    S.photos.unshift(X.shot); S.photos.length = min(S.photos.length, 30); saveGame(); playStarDingSound();
  });
}

// ---------------- 釣魚 ----------------
function castLine() {
  Object.assign(X, { phase: 'wait', t: 0, wait: random(80, 220) });
  playStarDingSound();
}
function reelIn() {
  const tier = random(100);
  const coins = tier < 40 ? 1 : tier < 68 ? 2 : tier < 85 ? 3 : tier < 95 ? 4 : 5;
  const i = random(FISH.map((f, n) => n).filter((n) => FISH[n][1] === coins));
  const len = floor(random(FISH[i][2], FISH[i][3] + 1));
  const rec = S.fish[i] || { n: 0, max: 0 };
  Object.assign(X, { phase: 'jump', t: 0, fish: i, len, isNew: rec.n === 0 });
  S.fish[i] = { n: rec.n + 1, max: max(rec.max, len) };
  addCoins(coins); playBigStarPopSound();
}
function drawFishing() {
  X.t++;
  paintWater(window, 8, 58, 344, 464, frameCount);
  for (let i = 0; i < 4; i++) {
    const d = i % 2 ? 1 : -1, x = 40 + ((frameCount * (0.6 + i * 0.2) * d + i * 97) % 280 + 280) % 280;
    noStroke(); fill(40, 66, 80, 110); ellipse(x, 140 + i * 72, 40, 15); triangle(x - d * 18, 140 + i * 72, x - d * 30, 132 + i * 72, x - d * 30, 148 + i * 72);
  }
  paintPillar(window, 26, 70, 34, 30); paintPillar(window, 296, 92, 30, 42);
  paintLog(window, 100, 430, 1.6, false); paintBush(window, 36, 516, 0.9); paintBush(window, 326, 516, 0.9);
  for (let i = 0; i < 26; i++) { noStroke(); fill(i < 8 ? '#d68a48' : INK); rect(56 + i * 2.6, 420 - i * 3, 5, 5); }
  const bite = X.phase === 'bite';
  if (X.phase === 'wait' || bite) {
    const by = 300 + sin(frameCount * (bite ? 0.7 : 0.08)) * (bite ? 9 : 3);
    stroke(255, 250, 240); strokeWeight(1); line(123, 345, 220, by); line(220, by, 220, by + 24); noStroke(); fill('#e8857a'); rect(220, by + 24, 9, 3); rect(226, by + 18, 3, 8);
    noFill(); ellipse(220, by + 6, 28 + (frameCount % 30), 8);
    noStroke(); fill(214, 70, 80); circle(220, by, 15);
  }
  if (X.phase === 'wait' && X.t > X.wait) { X.phase = 'bite'; X.t = 0; playDollDengDengSound(); }
  else if (bite && X.t > 120) { X.phase = 'idle'; toast('魚跑掉了，再試一次！'); }

  if (X.phase === 'idle') btn(180, 490, 170, 42, '甩竿釣魚', castLine);
  if (X.phase === 'wait') label('靜靜等待魚兒上鉤…', 180, 490, 15, [255, 250, 236]);
  if (bite) { label('！', 220, 260, 40, [255, 232, 130]); btn(180, 490, 170, 46, '快收竿！', reelIn, [255, 190, 190]); }
  if (X.phase === 'jump') {
    const p = X.t / 60;
    push(); translate(lerp(220, 180, p), 300 - sin(p * PI) * 170); rotate(p * TWO_PI); paintFish(window, X.fish, 0, 0, 1.6); pop();
    for (let i = 0; i < 8; i++) { noStroke(); fill(220, 240, 240, 255 * (1 - p)); circle(220 + cos(i) * p * 60, 300 - abs(sin(i)) * p * 70, 7); }
    if (X.t >= 60) { X.phase = 'card'; playCorrectDingDongSound(); }
  }
  if (X.phase === 'card') {
    const f = FISH[X.fish];
    pxBox(50, 130, 260, 310, [255, 250, 238], [96, 56, 42], 5);
    label(X.isNew ? '新魚種！' : '釣到了！', 180, 158, 14, [214, 110, 80]);
    paintFish(window, X.fish, 184, 232, 2.4);
    label(f[0], 180, 300, 22);
    label('長度 ' + X.len + ' 公分', 180, 332, 15);
    label('獲得 ' + f[1] + ' 枚金幣', 180, 358, 15, [180, 120, 30]);
    btn(122, 405, 108, 34, '繼續釣魚', castLine);
    btn(238, 405, 108, 34, '拍下牠', () => openCamera(null, X.fish, 'fish'));
    btn(180, 490, 150, 34, '魚類收集冊', () => openView('book'));
  }
}

// ---------------- 選單、錢包、收集冊、相簿、小動物 ----------------
function drawView() {
  const v = getEggView();
  push();
  rectMode(CORNER); noStroke(); fill(24, 20, 30, 190); rect(0, 0, width, height);
  translate(v.x, v.y); scale(v.s); rectMode(CENTER); imageMode(CENTER); textAlign(CENTER, CENTER);
  xBtns = [];
  if (X.type !== 'phone') pxBox(0, 0, VW, VH, [255, 244, 222]);
  const head = (t) => { pxBox(46, 10, 268, 38, [214, 138, 72]); label(t, 180, 30, 19, [255, 250, 236], 240); };
  if (X.type === 'menu') {
    head('我的背包');
    [['錢包', () => openView('wallet')], ['相簿', () => openView('album')], ['魚類收集冊', () => openView('book')], ['拿出手機拍照', () => openCamera()]].forEach(([n, fn], i) => btn(180, 130 + i * 70, 210, 46, n, fn));
    if (allStagesCleared()) btn(180, 410, 210, 46, freeRoam ? '結束自由探索' : '開始自由探索', () => { freeRoam = !freeRoam; X = null; }, [190, 230, 198]);
  } else if (X.type === 'wallet') {
    head('錢包');
    pxBox(70, 150, 220, 180, [176, 108, 72]); pxBox(200, 210, 100, 56, [214, 150, 100]);
    noStroke(); fill(255, 210, 80); circle(140, 238, 70); label('$', 140, 238, 34, [160, 100, 30]);
    label('共有 ' + S.coins + ' 枚金幣', 180, 372, 24);
    label('釣魚、找小動物、闖完全部關卡都能獲得', 180, 410, 13, [150, 100, 84]);
  } else if (X.type === 'book') {
    head('魚類收集冊 ' + Object.keys(S.fish).length + '/' + FISH.length);
    FISH.forEach((f, i) => {
      const x = 54 + (i % 4) * 84, y = 96 + floor(i / 4) * 90, r = S.fish[i];
      pxBox(x - 39, y - 40, 78, 84, r ? [222, 242, 236] : [224, 216, 208]);
      if (!r) { label('？', x, y, 26, [150, 130, 120]); return; }
      paintFish(window, i, x + 3, y - 14, 0.9);
      label(f[0], x, y + 14, 12, [86, 38, 36], 72);
      label(r.max + 'cm ×' + r.n, x, y + 31, 10, [150, 100, 84], 72);
    });
  } else if (X.type === 'album') {
    head('相簿');
    if (X.big != null) {
      image(makePhoto(S.photos[X.big]), 180, 248, 280, 350);
      btn(122, 468, 108, 34, '下載照片', () => saveCanvas(makePhoto(S.photos[X.big]), '冒險照片_' + Date.now(), 'png'));
      btn(238, 468, 108, 34, '回相簿', () => { X.big = null; });
    } else {
      if (!S.photos.length) label('還沒有照片，去拍第一張吧！', 180, 250, 15);
      S.photos.slice(X.page * 6, X.page * 6 + 6).forEach((p, i) => {
        const x = 70 + (i % 3) * 110, y = 140 + floor(i / 3) * 160, id = X.page * 6 + i;
        pxBox(x - 50, y - 63, 100, 132, [255, 255, 250]);
        image(makePhoto(p), x, y - 4, 86, 108);
        xBtns.push({ x, y, w: 100, h: 132, fn: () => { X.big = id; } });
      });
      if (X.page > 0) btn(100, 468, 90, 32, '上一頁', () => X.page--);
      if ((X.page + 1) * 6 < S.photos.length) btn(260, 468, 90, 32, '下一頁', () => X.page++);
    }
  } else if (X.type === 'animal') {
    const a = ANIMALS[X.animal];
    head('遇見' + a[0] + '！');
    label('撿到 ' + X.coins + ' 枚金幣', 180, 80, 16, [180, 120, 30]);
    paintAnimal(window, X.animal, 180 + (X.petted ? sin(frameCount * 0.2) * 8 : 0), 260 + sin(frameCount * 0.1) * 4, 2.8, X.petted);
    xBtns.push({ x: 180, y: 250, w: 150, h: 170, fn: () => { X.petted = true; X.t = 0; playStarDingSound(); } });
    if (!X.petted) label('點一下小動物摸摸牠', 180, 380, 15);
    else {
      X.t++;
      for (let i = 0; i < 4; i++) pxHeart(90 + i * 60, 180 - ((frameCount + i * 25) % 60), 3, [232, 104, 132]);
      label(a[2], 180, 370, 16);
      if (X.t > 40) { label('要拍照嗎？', 180, 416, 17); btn(122, 462, 100, 38, '是', () => openCamera(X.animal)); btn(238, 462, 100, 38, '不要', () => { X = null; }); }
    }
  } else if (X.type === 'fishing') { head('海上釣魚'); drawFishing(); }
  else drawPhone();
  if (X) {
    const toMap = () => { X = null; };
    if (X.type === 'menu') btn(180, 572, 130, 32, '回到地圖', toMap, [255, 250, 240]);
    else {
      btn(108, 572, 120, 32, '回到背包', () => openView('menu'), [255, 232, 186]);
      btn(252, 572, 120, 32, '回到地圖', toMap, [255, 250, 240]);
    }
  }
  pop();
}

// ---------------- 接上原本的遊戲流程 ----------------
const baseMap = drawFullScreenStageMap;
drawFullScreenStageMap = function () {
  baseMap();
  if (!isGameStarted || isPlayingStage2 || isPlayingStage3 || isPlayingStage4 || isPlayingStage5 || eggScene) return;
  const f = getMapFrame(), me = toScreen(mapExplorer.u, mapExplorer.v), l = toScreen(LOG_SPOT.u, LOG_SPOT.v);
  paintLog(window, l.x, l.y + sin(frameCount * 0.05) * 3, f.k * 0.75);
  label('點我釣魚', l.x, l.y + 24 * f.k, 12, [255, 250, 236], 90);
  GRASS.forEach((g, i) => {
    const p = toScreen(g.u, g.v);
    paintBush(window, p.x, p.y, f.k * 0.8, sin(frameCount * 0.05 + i) * 2);
    const d = dist(me.x, me.y, p.x, p.y);
    if (d > 80 * f.k) grassCool[i] = false;
    else if (d < 36 * f.k && !grassCool[i] && !X && selectedStageIndex === null && !mapExplorer.pendingAction) {
      grassCool[i] = true;
      const coins = floor(random(1, 4));
      addCoins(coins); openView('animal', { animal: floor(random(ANIMALS.length)), coins, petted: false }); playCorrectDingDongSound();
    }
  });
  if (X) drawView();
};
const baseUpdateExplorer = updateMapExplorer;
updateMapExplorer = function () { if (!X) baseUpdateExplorer(); };

const baseMapTap = handleStageMapTap;
handleStageMapTap = function (px, py) {
  if (X) {
    const p = toView(px, py), b = [...xBtns].reverse().find((o) => isPointInsideButton(p.x, p.y, o));
    if (b) { xBtns = []; b.fn(); }
    return true;
  }
  if (!eggScene && !showStarDepletedModal && selectedStageIndex === null) {
    const f = getMapFrame(), s = toScreen(mapExplorer.u, mapExplorer.v), l = toScreen(LOG_SPOT.u, LOG_SPOT.v);
    if (isPointInsideButton(px, py, { x: s.x, y: s.y - 34 * f.k, w: 50 * f.k, h: 68 * f.k })) { openView('menu'); return true; }
    if (dist(px, py, l.x, l.y) < 46 * f.k) { openView('fishing', { phase: 'idle' }); return true; }
    const g = GRASS.find((q) => { const p = toScreen(q.u, q.v); return dist(px, py, p.x, p.y) < 30 * f.k; });
    if (g) { walkExplorerTo(g, null, null); return true; }
  }
  return baseMapTap(px, py);
};

const baseSpin = startGachaSpin;
startGachaSpin = function (g) { if (spendCoin()) baseSpin(g); };
const baseEgg = drawEggScene;
drawEggScene = function () {
  const g = eggScene;
  // 小遊戲從說明畫面開始時扣 1 枚金幣
  if (g.type !== 'gacha' && g.lastPhase === 'intro' && g.phase !== 'intro' && !spendCoin()) g.phase = 'intro';
  g.lastPhase = g.phase;
  baseEgg();
  label('金幣 ' + S.coins, width / 2, 14, 14, [255, 232, 130]);
};

const baseDraw = draw;
draw = function () {
  if (!bonusGiven && allStagesCleared()) { bonusGiven = true; addCoins(1); toast('全部闖關完成！獲得 1 枚金幣'); }
  baseDraw();
  if (toastT > 0) {
    toastT--;
    push(); rectMode(CENTER); noStroke(); fill(36, 32, 40, 230); rect(width / 2, 100, min(width - 24, 360), 34, 17);
    label(toastMsg, width / 2, 101, 14, [255, 244, 220], min(width - 40, 340)); pop();
  }
};
const baseKey = keyPressed;
keyPressed = function () { if (!X) baseKey(); else if (keyCode === ESCAPE) X = null; };