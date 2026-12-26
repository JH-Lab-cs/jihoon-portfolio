export const productProfiles = [
  {
    "slug": "pack-job",
    "en": {
      "title": "A co-op cleanup game with a hungry mimic",
      "summary": "In this first-person game for one to four players, you clean up dangerous sites and escape by boat. The mimic on your shoulder can swallow loot or carry a teammate to safety.",
      "context": "The boat leaves in 20 seconds. Do you sell one last item or go back for a teammate? That’s the final call in the main co-op cleanup mode. I’m also working on an online hide-and-seek mode where players disguise themselves as props.",
      "workflow": [
        {
          "title": "Scrub the floor",
          "detail": "Use a mop, sponge, or pressure washer. If you play solo, there’s 40% less dirt to clean."
        },
        {
          "title": "Carry cargo or a teammate",
          "detail": "Hand off loot to another player or use the mimic to carry and launch a teammate."
        },
        {
          "title": "Get back in 20 seconds",
          "detail": "You can call the boat once you’ve cleaned 70% of the site on Easy, 80% on Normal, or 90% on Hard. You can sell loot until the boat leaves. Anyone inside your mimic escapes with you."
        }
      ]
    },
    "ko": {
      "title": "미믹과 함께하는 협동 청소 게임",
      "summary": "1~4명이 위험한 현장을 청소하고 배로 탈출하는 1인칭 게임입니다. 어깨 위의 미믹이 귀중품과 동료를 삼켜 옮깁니다.",
      "context": "출항까지 20초. 귀중품을 하나 더 팔까요, 남은 동료를 구하러 갈까요? 협동 청소 모드의 마지막 선택입니다. 온라인 사물 숨바꼭질도 개발 중입니다.",
      "workflow": [
        {
          "title": "청소 도구로 얼룩 지우기",
          "detail": "대걸레와 스펀지, 고압 세척기로 얼룩을 지웁니다. 혼자 플레이할 때는 청소할 양이 40% 줄어듭니다."
        },
        {
          "title": "미믹으로 물건과 동료 나르기",
          "detail": "미믹이 삼킨 물건은 다른 팀원에게 넘기고, 동료는 가까이 내려주거나 멀리 발사할 수 있습니다."
        },
        {
          "title": "남은 20초 안에 탈출하기",
          "detail": "쉬움에서는 70%, 보통에서는 80%, 어려움에서는 90%를 청소하면 배를 부를 수 있습니다. 출항 직전까지 귀중품을 팔 수 있고, 미믹에 탄 동료도 함께 탈출합니다."
        }
      ]
    }
  },
  {
    "slug": "forma",
    "en": {
      "title": "Convert images, video, audio, and documents on your computer",
      "summary": "I built Formelt (formerly Forma) to convert photos without uploading them. In version 1.3.2, you can select individual PDF pages and set a file size limit for MP4 exports.",
      "context": "I convert game icons to WebP and HEIC photos to JPG. I built Formelt for Windows x64 and Macs with Apple silicon. I’ve tested the latest build on macOS. It supports Korean, English, and Simplified Chinese and can still read your Forma presets.",
      "workflow": [
        {
          "title": "Add a folder",
          "detail": "Drop in a folder with different file types to see each file’s name, size, and output format."
        },
        {
          "title": "Adjust file settings",
          "detail": "Apply a preset to the whole batch, then fine-tune individual files. Formelt limits when you can save transparent images as JPGs."
        },
        {
          "title": "Save a new copy",
          "detail": "Formelt checks each file before saving it in the Converted folder. If a conversion fails, you can retry just that file."
        }
      ]
    },
    "ko": {
      "title": "사진·영상·음원·문서를 내 컴퓨터에서 일괄 변환",
      "summary": "사진을 서버에 올리지 않고 변환하고 싶어 만들었습니다. Forma에서 이름을 바꾼 Formelt 1.3.2에서는 PDF의 특정 페이지만 변환하거나 MP4 파일의 최대 용량을 지정할 수 있습니다.",
      "context": "게임 아이콘은 WebP로, HEIC 사진은 JPG로 바꿉니다. Windows x64와 Apple Silicon Mac용으로 빌드했고, 최신 버전의 동작은 macOS에서 확인했습니다. 한국어·영어·중국어 간체를 지원하며 기존 Forma 프리셋도 그대로 쓸 수 있습니다.",
      "workflow": [
        {
          "title": "폴더 추가하기",
          "detail": "폴더를 넣으면 파일별로 이름과 용량, 출력 형식을 보여 줍니다."
        },
        {
          "title": "파일별로 설정하기",
          "detail": "공통 설정을 적용한 뒤 개별 파일만 바꿀 수 있습니다. 투명 이미지에는 JPG 출력을 제한합니다."
        },
        {
          "title": "원본과 따로 저장하기",
          "detail": "결과를 검사한 뒤 Converted 폴더에 저장합니다. 실패한 파일만 다시 시도할 수 있습니다."
        }
      ]
    }
  },
  {
    "slug": "folder-preview",
    "en": {
      "title": "Preview files and folders with the space bar",
      "summary": "Press Space in Windows File Explorer to preview a file or browse a folder. Close the preview to pick up where you left off.",
      "context": "When filenames tell you little, opening each item in a different program makes it easy to lose your place. I built a single viewer for folders, documents, and media that leaves your default apps alone.",
      "workflow": [
        {
          "title": "Select an item",
          "detail": "Select a file or folder in Explorer and press Space. If you’re renaming a file, the space bar still works as usual."
        },
        {
          "title": "Browse in place",
          "detail": "Step through neighboring files or enter a subfolder. Only the rows that fit the current view need to be drawn."
        },
        {
          "title": "Return to Explorer",
          "detail": "Press Space or Escape to close the viewer. The tray app stays ready for the next preview."
        }
      ]
    },
    "ko": {
      "title": "탐색기에서 스페이스바로 파일과 폴더 미리보기",
      "summary": "Windows 탐색기에서 선택한 항목을 임시 창으로 열어 보는 도구입니다. 파일을 넘겨 보거나 하위 폴더를 확인한 뒤 원래 작업으로 돌아갑니다.",
      "context": "이름이 비슷한 자료를 하나씩 열면 프로그램이 바뀔 때마다 보던 위치를 잃기 쉽습니다. 기본 앱 연결을 건드리지 않고 한 창에서 폴더, 문서와 미디어를 확인할 수 있게 만들었습니다.",
      "workflow": [
        {
          "title": "항목 선택",
          "detail": "탐색기 파일 목록에 포커스가 있을 때 Space를 누릅니다. 이름을 고치는 중에는 스페이스바로 평소처럼 공백을 입력합니다."
        },
        {
          "title": "창 안에서 탐색",
          "detail": "옆 파일로 이동하거나 하위 폴더를 엽니다. 창 크기가 달라져도 선택한 항목이 보이도록 목록 위치를 맞춥니다."
        },
        {
          "title": "탐색기로 복귀",
          "detail": "Space나 Esc로 창을 닫으면 트레이 앱만 다음 입력을 기다립니다. 단축키는 트레이 메뉴에서 끌 수도 있습니다."
        }
      ]
    }
  },
  {
    "slug": "forma-photo",
    "en": {
      "title": "Split a sprite sheet into individual images",
      "summary": "I wanted to edit one item on a sheet without disturbing the rest. I added a game image panel to PhotoCraft so I could split the sheet into layers or export individual PNGs with their original positions.",
      "context": "PhotoCraft 0.24.6 provides the Rust image engine, layer editor, and PSD support. My changes add transparent canvas presets, a grid preview, and two ways to extract sprites. The original document stays open with its edit history intact.",
      "workflow": [
        {
          "title": "Choose a grid",
          "detail": "Open the six-item sample or your own sheet. Set the rows and columns and preview cell boundaries over the canvas."
        },
        {
          "title": "Edit one item",
          "detail": "Copy each cell into its own layer in a new document. Changing an item leaves the source untouched."
        },
        {
          "title": "Export PNGs",
          "detail": "Trim fully transparent edges and save the PNGs with a sprites.json file that records where each piece belongs."
        }
      ]
    },
    "ko": {
      "title": "아이템 시트 한 장을 레이어와 PNG로 나누기",
      "summary": "아이템을 한 장에 모아 그려도 게임에서는 한 개씩 씁니다. 매번 영역을 선택해 복사하고 여백을 자르는 일을 줄이려고 PhotoCraft에 게임 이미지 도구를 추가했습니다.",
      "context": "PhotoCraft 0.24.6의 Rust 이미지 엔진과 레이어 편집, PSD 입출력을 활용했습니다. 여기에 게임 아이콘용 투명 캔버스와 격자 미리보기를 만들고, 원본의 편집 이력을 유지한 채 아이템을 꺼내는 두 가지 방법을 더했습니다.",
      "workflow": [
        {
          "title": "격자 맞추기",
          "detail": "소지품 여섯 개가 든 예제나 직접 그린 시트를 열고, 가로·세로 칸 수를 정해 캔버스에서 분할선을 확인합니다."
        },
        {
          "title": "아이템 따로 편집하기",
          "detail": "각 칸을 새 문서의 개별 레이어로 복사합니다. 한 아이템을 숨기거나 수정해도 원본은 그대로 남습니다."
        },
        {
          "title": "좌표와 함께 저장하기",
          "detail": "완전히 투명한 테두리를 잘라낸 뒤 PNG와 각 조각의 원래 위치를 담은 sprites.json을 함께 저장합니다."
        }
      ]
    }
  },
  {
    "slug": "forma-slides",
    "en": {
      "title": "Rehearse a pitch in the slide editor",
      "summary": "When I reorder slides, I want my script to follow. I added a rehearsal panel to DeckCraft that flags missing notes, estimates speaking time, and saves the script in slide order.",
      "context": "DeckCraft 0.20.0 supplies the Rust presentation editor and PPTX support. I added Korean templates, including an editable five-slide game pitch. The rehearsal panel uses the notes attached to each slide as the script.",
      "workflow": [
        {
          "title": "Start with a pitch",
          "detail": "Customize the game pitch template with your artwork, the first choice a player makes, and your playtest questions."
        },
        {
          "title": "Review your notes",
          "detail": "Jump to visible slides missing a title or notes and adjust the reading speed to estimate the length of the talk."
        },
        {
          "title": "Export your script",
          "detail": "Copy the script or save it as a new text file. Hidden slides stay out of the rehearsal."
        }
      ]
    },
    "ko": {
      "title": "슬라이드를 고치며 발표 대본까지 점검하기",
      "summary": "게임 기획 발표를 준비하다 슬라이드 순서를 바꾸면 따로 적어 둔 대본도 다시 맞춰야 합니다. 발표자 노트를 그대로 대본으로 쓸 수 있도록 DeckCraft에 발표 점검 패널을 추가했습니다.",
      "context": "DeckCraft 0.20.0의 Rust 편집기와 PPTX 입출력을 기반으로 한글 서식과 발표 점검 기능을 만들었습니다. 게임의 첫 선택과 플레이 테스트 질문을 담은 다섯 장짜리 예제도 직접 편집할 수 있습니다.",
      "workflow": [
        {
          "title": "기획 발표 열기",
          "detail": "게임 기획 발표 서식에서 그림과 문장을 내 게임에 맞게 바꿉니다. 각 장에서 할 말은 발표자 노트에 씁니다."
        },
        {
          "title": "빠진 제목과 노트 찾기",
          "detail": "제목이나 노트가 빠진 장으로 바로 이동합니다. 분당 낭독 글자 수를 조절하면 전체 예상 시간이 바뀝니다."
        },
        {
          "title": "대본 가져가기",
          "detail": "숨긴 장을 제외하고 현재 순서대로 대본을 복사하거나 새 TXT 파일로 저장합니다."
        }
      ]
    }
  },
  {
    "slug": "forma-write",
    "en": {
      "title": "Turn a dialogue script into game data",
      "summary": "Copying lines from a script into a second file makes it easy to mix up speakers or reuse an ID. I added a manuscript panel to WordCraft that checks dialogue as I write and exports it to JSON.",
      "context": "WordCraft 0.21.0 provides the Rust document editor and DOCX support. I added templates for a game design brief and a dialogue script, plus line counts for each speaker, recording time estimates, and links from errors back to the original paragraphs.",
      "workflow": [
        {
          "title": "Write the scene",
          "detail": "Use a heading for the scene, then give each line an ID, a speaker, and the text to record."
        },
        {
          "title": "Fix issues in place",
          "detail": "Select an issue to jump back to the paragraph. Check the line count and estimated recording time for each speaker."
        },
        {
          "title": "Export in order",
          "detail": "Save the draft as DOCX. Export the checked dialogue as a separate UTF-8 JSON array in document order."
        }
      ]
    },
    "ko": {
      "title": "대사집에서 게임용 JSON 내보내기",
      "summary": "대사를 문서에 쓰고 게임용 데이터에 다시 옮기다 보면 화자가 바뀌거나 같은 ID를 두 번 쓰기 쉽습니다. 원고에서 오류를 바로 고칠 수 있도록 WordCraft에 대사 검사와 JSON 내보내기를 추가했습니다.",
      "context": "WordCraft 0.21.0의 Rust 문서 편집기와 DOCX 입출력을 바탕으로 게임 기획서와 대사집 서식을 만들었습니다. 원고 도구에서 화자별 분량과 예상 녹음 시간을 보고 문제가 있는 문단으로 이동할 수 있습니다.",
      "workflow": [
        {
          "title": "장면과 대사 쓰기",
          "detail": "장면 제목 아래에 ID, 화자, 대사를 세로줄로 구분해 한 문단씩 씁니다."
        },
        {
          "title": "원문에서 바로 고치기",
          "detail": "중복 ID 안내를 누르면 해당 문단으로 이동합니다. 수정하면 화자별 대사 수와 예상 녹음 시간을 다시 계산합니다."
        },
        {
          "title": "순서대로 내보내기",
          "detail": "편집할 원본은 DOCX로 남기고 검사를 통과한 대사는 문서 순서대로 UTF-8 JSON 배열에 담아 별도 파일로 저장합니다."
        }
      ]
    }
  },
  {
    slug: 'placia',
    en: {
      title: 'A travel journal that links photos to places',
      summary: 'Plan a trip, track expenses, and browse photos by location. Your travel records stay on your device.',
      context: 'I’m building both the travel app and the backend that handles sign-in and device registration. Itineraries, reservations, and photos stay on your device.',
      workflow: [
        { title: 'Organize photos', detail: 'Find photos from a trip by the places you visited.' },
        { title: 'Plan a trip', detail: 'Keep your itinerary, checklist, budget, and reservations together for each trip.' },
        { title: 'Revisit a trip', detail: 'Review and edit your travel journal on your device.' },
      ],
    },
    ko: {
      title: '장소별로 사진을 모아 보는 여행 기록 앱',
      summary: '여행 일정과 예산을 짜고, 지출을 기록하고, 다녀온 장소별로 사진을 찾아볼 수 있습니다. 여행 기록은 기기에 보관합니다.',
      context: '여행 앱과 함께 로그인과 기기 등록을 처리하는 백엔드를 개발하고 있습니다. 일정과 예약 내역, 사진은 기기에 저장합니다.',
      workflow: [
        { title: '사진 찾기', detail: '방문한 장소를 기준으로 그곳에서 찍은 사진을 찾습니다.' },
        { title: '여행 계획 세우기', detail: '여행별로 일정, 체크리스트, 예산과 예약 정보를 한곳에 모읍니다.' },
        { title: '지난 여행 돌아보기', detail: '기기에 저장한 여행 기록을 다시 읽고 수정합니다.' },
      ],
    },
  },
  {
    slug: 'whiskory',
    en: {
      title: 'A whiskey collection and tasting journal',
      summary: 'Track the bottles you own, write tasting notes, and find whiskeys to try next. You choose which entries to share.',
      context: 'The web and mobile apps share a backend for collections, recommendations, and sharing. I’m still building the native app.',
      workflow: [
        { title: 'Manage a collection', detail: 'Keep a record of your whiskey bottles in a personal collection.' },
        { title: 'Write tasting notes', detail: 'Save tasting notes and explore recommendations for your next bottle.' },
        { title: 'Choose what to share', detail: 'Choose which entries to make public. I’m working on a review step for shared photos.' },
      ],
    },
    ko: {
      title: '내 위스키 컬렉션과 취향을 기록하는 서비스',
      summary: '보유한 위스키와 시음 노트를 기록하고 다음에 마셔 볼 위스키를 추천받습니다. 원하는 기록만 골라 공유할 수 있습니다.',
      context: '하나의 백엔드에서 컬렉션과 추천, 공유 범위를 관리합니다. 네이티브 앱은 개발 중입니다.',
      workflow: [
        { title: '컬렉션 관리', detail: '소장한 위스키를 한 병씩 등록합니다.' },
        { title: '시음과 취향 기록', detail: '시음 노트를 남기고 추천 목록에서 다음에 마셔 볼 위스키를 고릅니다.' },
        { title: '공유할 기록 고르기', detail: '공개할 기록을 직접 선택합니다. 공유할 사진을 검토하는 기능은 개발 중입니다.' },
      ],
    },
  },
  {
    slug: 'resol-routine',
    en: {
      title: 'Daily English practice and progress reports',
      summary: 'I built this app for middle and high school students in Korea to practice listening and reading, review vocabulary, and see how they did on quizzes.',
      context: 'Students can review their answers on another device. Parents can see progress reports only if their accounts are linked and they have permission. I’m still developing the app and its sync service.',
      workflow: [
        { title: 'Practice each day', detail: 'Work through English listening and reading activities.' },
        { title: 'Review vocabulary', detail: 'Take a quiz, check your answers, and revisit words you’ve saved.' },
        { title: 'Follow progress', detail: 'Parents with access can track progress through reports based on completed quizzes.' },
      ],
    },
    ko: {
      title: '영어 듣기·읽기 학습과 복습을 돕는 앱',
      summary: '중고등학생이 매일 영어를 듣고 읽으며 단어를 복습하고 퀴즈 결과를 확인할 수 있도록 만들었습니다.',
      context: '학생은 기기를 바꿔도 답안을 다시 볼 수 있습니다. 학부모는 자녀 계정과 연결되어 있고 열람 권한이 있어야 학습 리포트를 볼 수 있습니다. 앱과 기록 동기화 기능을 개발 중입니다.',
      workflow: [
        { title: '매일 듣기·읽기', detail: '매일 영어 지문을 듣고 읽습니다.' },
        { title: '단어와 답안 복습', detail: '퀴즈를 풀고 답안과 개인 단어장을 다시 확인합니다.' },
        { title: '학습 현황 확인', detail: '열람 권한이 있는 학부모는 퀴즈 기록을 바탕으로 만든 리포트에서 자녀의 학습 현황을 확인합니다.' },
      ],
    },
  },
  {
    slug: 'quant-research',
    en: {
      title: 'An offline tool for analyzing SEC filings',
      summary: 'I built a tool that checks SEC filings and extracts financial figures from XBRL along with their units and reporting periods.',
      context: 'I wanted to trace each figure back to its source, so the tool keeps the original filing with the extracted data. It doesn’t evaluate trading strategies or run backtests.',
      workflow: [
        { title: 'Prepare filings', detail: 'Load a set of SEC filings and check the files locally.' },
        { title: 'Extract financial data', detail: 'Read XBRL facts with their units and reporting periods.' },
        { title: 'Keep the sources', detail: 'Save the original filings so you can verify the figures later.' },
      ],
    },
    ko: {
      title: '미국 증권거래위원회 공시를 분석하는 도구',
      summary: '미국 증권거래위원회(SEC) 공시 파일을 검증하고 XBRL에서 재무 수치와 단위, 보고 기간을 추출하는 오프라인 도구입니다.',
      context: '수치를 원문에서 다시 확인할 수 있도록 공시 자료와 추출 결과를 함께 보관합니다. 투자 전략과 백테스트는 다루지 않습니다.',
      workflow: [
        { title: '공시 자료 준비', detail: 'SEC 공시 자료를 불러와 컴퓨터에서 파일을 검증합니다.' },
        { title: '재무 정보 추출', detail: 'XBRL에서 재무 수치와 해당 단위, 보고 기간을 읽어냅니다.' },
        { title: '공시 원문 보관', detail: '나중에 수치를 다시 확인할 수 있도록 공시 원문을 보관합니다.' },
      ],
    },
  },
  {
    slug: 'resol-math',
    en: {
      title: 'A math app that starts with a photo',
      summary: 'I built a Flutter prototype that lets students photograph a math problem, add details, and review the result on screen.',
      context: 'I finished the upload and results screens, then archived the code and tests before I finished building the solver.',
      workflow: [
        { title: 'Capture a problem', detail: 'Take a photo of a math problem and upload it.' },
        { title: 'Add context', detail: 'Fill in missing details and check the status of the request.' },
        { title: 'Review a result', detail: 'I kept the code for the results screen and for mapping coordinates back to the photo.' },
      ],
    },
    ko: {
      title: '사진으로 수학 문제를 입력하는 학습 앱',
      summary: '학생이 수학 문제를 촬영하고 필요한 정보를 추가한 뒤 결과를 확인할 수 있도록 Flutter로 화면을 만들었습니다.',
      context: '촬영부터 결과 확인까지 화면을 구현했습니다. 풀이 서비스를 모두 연결하기 전에 개발을 종료하고 코드와 테스트를 보관했습니다.',
      workflow: [
        { title: '문제 촬영', detail: '수학 문제를 사진으로 찍어 업로드합니다.' },
        { title: '추가 정보 입력', detail: '빠진 정보를 입력하고 요청의 처리 상태를 확인합니다.' },
        { title: '결과 화면 확인', detail: '결과 화면과 이미지 좌표 처리 코드를 원본 소스와 함께 보관했습니다.' },
      ],
    },
  },
];
