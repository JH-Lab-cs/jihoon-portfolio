export const formeltPreview = {
  src: 'assets/screens/formelt-preview.png', width: 1120, height: 728,
  en: {
    title: 'Preview before saving',
    alt: 'Formelt shows the lake illustration as a WebP with a quality slider and the output file size.',
    caption: 'PNG 122.5 KB → WebP 40.6 KB · 1280 × 800',
  },
  ko: {
    title: '저장 전 미리보기',
    alt: 'Formelt에서 호수 그림을 WebP로 변환한 미리보기와 화질 조절 막대, 출력 용량.',
    caption: 'PNG 122.5 KB → WebP 40.6 KB · 1280 × 800',
  },
};

export const projectMedia = [
  {
    "project": "forma",
    "images": [
      {
        "src": "assets/screens/formelt.png",
        "width": 890,
        "height": 560,
        "en": {
          "title": "Formelt 1.3.2 · Format selection",
          "alt": "A transparent sample icon in Formelt with PNG, WebP and GIF options.",
          "caption": "The English interface shows a multilingual filename and a transparency preview. Output formats appear before the file tools."
        },
        "ko": {
          "title": "Formelt 1.3.2 · 변환 형식 선택",
          "alt": "투명한 샘플 아이콘을 불러온 Formelt와 PNG, WebP, GIF 선택 목록.",
          "caption": "영문 화면에서 여러 언어가 섞인 파일 이름과 투명 배경을 확인했습니다. 자주 쓰는 변환 형식을 파일 도구보다 먼저 보여 줍니다."
        }
      },
      {
        "src": "assets/screens/forma-queue.png",
        "width": 1120,
        "height": 728,
        "en": {
          "title": "Forma 1.0 · Six inputs, one queue",
          "alt": "Forma in dark mode with images, video and audio in a queue and per-file format controls.",
          "caption": "Windows build under Wine with six sample files. The MOV row uses GIF while other rows retain their own formats."
        },
        "ko": {
          "title": "Forma 1.0 · 여섯 파일의 일괄 설정",
          "alt": "사진, 영상, 음원 여섯 개와 행별 출력 형식을 보여 주는 Forma의 어두운 화면.",
          "caption": "Windows 빌드를 Wine에서 실행한 화면입니다. 샘플 여섯 개 중 MOV 한 줄만 GIF로 바꾸고 다른 행은 각자의 설정을 유지합니다."
        }
      }
    ]
  },
  {
    "project": "folder-preview",
    "images": [
      {
        "src": "assets/screens/folder-preview.png",
        "width": 860,
        "height": 604,
        "en": {
          "title": "Inside a sample folder",
          "alt": "The folder preview window lists documents, images and media files with a ZIP archive selected.",
          "caption": "The viewer running under Wine with a test directory. The active row and keyboard hints stay in the same window."
        },
        "ko": {
          "title": "폴더 안을 살펴보는 미리보기 창",
          "alt": "샘플 폴더 안의 문서와 이미지, 영상이 나열되고 ZIP 파일이 선택된 미리보기 창.",
          "caption": "Wine에서 테스트용 폴더를 연 화면입니다. 현재 선택한 행과 이동·열기·닫기 단축키를 한 창에서 확인할 수 있습니다."
        }
      }
    ]
  },
  {
    "project": "forma-photo",
    "images": [
      {
        "src": "assets/screens/forma-photo.png",
        "width": 1450,
        "height": 930,
        "en": {
          "title": "Splitting an inventory sheet",
          "alt": "Forma Photo displays six illustrated items on a transparent grid next to the game image panel.",
          "caption": "The three-by-two grid divides a 576 × 384 sheet into six 192-pixel cells. Each item can become a layer or a separate PNG."
        },
        "ko": {
          "title": "게임 이미지 도구로 소지품 여섯 개 분리",
          "alt": "투명 배경 위의 소지품 여섯 개와 가로 3칸, 세로 2칸을 지정한 Forma Photo 게임 이미지 패널.",
          "caption": "576 × 384 크기의 시트를 192픽셀 정사각형 여섯 칸으로 나눴습니다. 아이템마다 레이어를 만들거나 PNG로 따로 저장할 수 있습니다."
        }
      }
    ]
  },
  {
    "project": "forma-slides",
    "images": [
      {
        "src": "assets/screens/forma-slides.png",
        "width": 1380,
        "height": 900,
        "en": {
          "title": "Checking a five-slide pitch",
          "alt": "Forma Slides shows an illustrated game pitch with speaker notes and a rehearsal panel on the right.",
          "caption": "At 300 characters per minute, the five slides have an estimated reading time of 39 seconds. The rehearsal panel shows no missing titles or notes."
        },
        "ko": {
          "title": "기획 발표 다섯 장을 한눈에 점검",
          "alt": "Forma Slides에서 게임 기획 발표를 열고 오른쪽 패널에 노트 193자와 낭독 시간 39초를 표시한 모습.",
          "caption": "다섯 장의 제목과 노트를 모두 채웠습니다. 분당 300자로 읽으면 대본 193자의 예상 낭독 시간은 39초입니다."
        }
      }
    ]
  },
  {
    "project": "forma-write",
    "images": [
      {
        "src": "assets/screens/forma-write.png",
        "width": 1440,
        "height": 960,
        "en": {
          "title": "Finding a repeated ID",
          "alt": "The manuscript panel highlights a duplicate dialogue ID in paragraphs three and eight and disables JSON export.",
          "caption": "For this test I copied the first ID to the last line. The issue points to both paragraphs, and the JSON controls stay disabled until I fix it."
        },
        "ko": {
          "title": "중복된 ID를 문서 안에서 찾기",
          "alt": "Forma Write 원고 도구가 8문단과 3문단의 ID 중복을 표시하고 대사 JSON 저장 버튼을 비활성화한 모습.",
          "caption": "마지막 줄의 ID를 첫 대사와 같게 바꾼 테스트 화면입니다. 두 문단 번호를 확인하고 오류를 고칠 때까지 JSON 저장과 복사를 할 수 없습니다."
        }
      }
    ]
  },
  {
    project: 'placia',
    images: [
      {
        src: 'assets/screens/placia-atlas.webp', width: 1320, height: 2868,
        en: { title: 'Trips on a map', alt: 'Placia Atlas screen with sample travel clusters across Korea, Japan, and Taiwan.', caption: 'This iOS simulator screenshot shows how the Atlas groups sample trips by location.' },
        ko: { title: '지도 위에 모인 여행의 기억', alt: '한국·일본·대만의 샘플 여행 기록이 모여 있는 Placia Atlas 화면.', caption: '고정 샘플 데이터로 실행한 iOS 시뮬레이터 화면입니다. 여행의 기억을 장소별로 모아 보여줍니다.' },
      },
      {
        src: 'assets/screens/placia-capsules.webp', width: 1320, height: 2868,
        en: { title: 'A collection of trips', alt: 'Placia Capsules screen showing sample trips to Tokyo, Jeju, and Taipei.', caption: 'The same fixture session groups sample photos into travel capsules, with dates and review status.' },
        ko: { title: '여행별로 정리한 캡슐', alt: '도쿄·제주·타이베이의 샘플 여행을 보여주는 Placia Capsules 화면.', caption: '같은 샘플 사진을 여행별로 묶었습니다. 각 캡슐에서 여행 기간과 검토 상태를 확인할 수 있습니다.' },
      },
    ],
  },
  {
    project: 'whiskory',
    images: [
      {
        src: 'assets/screens/whiskory-collection.png', width: 1265, height: 1039,
        en: { title: 'The whiskey collection workspace', alt: 'Whiskory web app with collection filters, journal and recommendation navigation, and a signed-out empty collection.', caption: 'I took this screenshot on September 5, 2026, while running the web app locally. It shows the empty collection before sign-in, with the development badge visible.' },
        ko: { title: '위스키 컬렉션 작업 공간', alt: '컬렉션 필터, 시음 기록과 추천 메뉴를 갖춘 Whiskory 웹 앱의 로그인 전 빈 화면.', caption: '2026년 9월 5일, 웹 앱을 로컬에서 실행한 화면입니다. 로그인 전의 빈 컬렉션과 목록 필터, 개발 환경 표시를 볼 수 있습니다.' },
      },
    ],
  },
];

export const desk = {
  src: 'assets/pixel-desk.webp', width: 1672, height: 941,
  mimic: { src: 'assets/windowsill-mimic.png', x: 233, y: 589, size: 68 },
};
export const covers = [
  { slug: 'pack-job', src: 'assets/pack-job-g5-header.png', width: 920, height: 430, en: '', ko: '' },
  { slug: 'forma', src: 'assets/formelt.png', width: 64, height: 64, en: 'Local file conversion · 1.3.2', ko: '로컬 파일 변환 · 1.3.2' },
  { slug: 'placia', src: 'assets/placia.png', width: 180, height: 180, en: 'Travel journal', ko: '여행 기록과 사진 정리' },
  { slug: 'folder-preview', src: 'assets/folder-preview.png', width: 64, height: 64, en: 'File previews for Windows', ko: 'Windows 파일 미리보기' },
];

export const editors = [
  { slug: 'forma-photo', src: 'assets/forma-photo.png', width: 128, height: 128, upstream: 'PhotoCraft 0.24.6', en: 'Sprite sheets · PSD', ko: '게임 이미지 분할 · PSD' },
  { slug: 'forma-slides', src: 'assets/forma-slides.png', width: 128, height: 128, upstream: 'DeckCraft 0.20.0', en: 'Pitch rehearsal · PPTX', ko: '발표 대본 점검 · PPTX' },
  { slug: 'forma-write', src: 'assets/forma-write.png', width: 128, height: 128, upstream: 'WordCraft 0.21.0', en: 'Game dialogue · DOCX', ko: '게임 대사 편집 · DOCX' },
];
export const sprite = 'assets/forma-sprite.png';

export const gameplay = { poster: 'assets/pack-job-g5-main.png', src: 'assets/pack-job-play.mp4' };

export const performanceTrials = 'assets/formelt-1.3.2-performance.csv';
export const mp4Trials = 'assets/formelt-1.3.2-mp4.csv';

export const publicAssets = [
  gameplay.poster, gameplay.src, mp4Trials, performanceTrials, formeltPreview.src,
  'style.css', 'script.js', 'assets/favicon.svg', desk.src, desk.mimic.src,
  ...covers.map((cover) => cover.src),
  ...editors.map((editor) => editor.src), sprite,
  ...projectMedia.flatMap((item) => item.images.map((image) => image.src)),
];
