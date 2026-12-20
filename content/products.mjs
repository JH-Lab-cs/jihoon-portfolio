export const productProfiles = [
  {
    "slug": "pack-job",
    "en": {
      "title": "A co-op cleanup game with a hungry mimic",
      "summary": "I’m building a first-person game for one to four players. Clean a hazardous site and get back to the boat. The mimic on your shoulder can swallow valuables or give a teammate a ride.",
      "context": "The boat leaves in 20 seconds. Do you sell one more valuable or go back for a teammate? I tied cleaning, hauling and extraction together so the crew still has a decision to make in the final seconds. The main mode is co-op cleanup. I’m also developing online prop hide-and-seek.",
      "workflow": [
        {
          "title": "Scrub the floor",
          "detail": "I designed the cleaning tools so players could mop, scrub with a sponge or blast stains with a pressure washer. A solo player starts with 60% of the dirt a crew would face on the same job."
        },
        {
          "title": "Carry cargo or a teammate",
          "detail": "Your mimic can spit out a valuable for a teammate to pick up and sell. If it swallows a teammate, you can set them down nearby or launch them across the room."
        },
        {
          "title": "Get back in 20 seconds",
          "detail": "The crew can call the boat at 70% clean on easy, 80% on normal and 90% on hard. You can keep cleaning and selling until departure. A teammate riding in your mimic escapes with you."
        }
      ]
    },
    "ko": {
      "title": "미믹과 함께하는 협동 청소 게임",
      "summary": "1~4명이 위험한 현장을 청소하고 배로 탈출하는 1인칭 게임을 만들고 있습니다. 어깨 위의 미믹이 귀중품은 물론 뒤처진 동료까지 통째로 삼켜 옮깁니다.",
      "context": "배가 떠나기까지 20초. 눈앞의 귀중품을 하나 더 팔까요, 아직 돌아오지 않은 동료를 데리러 갈까요? 마지막 순간까지 팀원들과 상의할 일이 생기도록 청소와 운반, 탈출을 한 판에 엮었습니다. 협동 청소가 주 모드이고, 온라인 사물 숨바꼭질도 개발하고 있습니다.",
      "workflow": [
        {
          "title": "청소 도구로 얼룩 지우기",
          "detail": "대걸레와 스펀지, 고압 세척기로 바닥을 닦을 수 있게 만들었습니다. 혼자서도 감당할 수 있도록 시작할 때의 오염량을 협동 플레이의 60%로 맞췄습니다."
        },
        {
          "title": "미믹으로 물건과 동료 나르기",
          "detail": "미믹이 삼킨 귀중품을 바닥에 내려놓으면 동료가 주워 대신 팔 수 있습니다. 동료를 삼켰을 때는 가까이 내려주거나 멀리 발사할 수도 있습니다."
        },
        {
          "title": "남은 20초 안에 탈출하기",
          "detail": "청소율이 쉬움 70%, 보통 80%, 어려움 90%에 도달하면 배를 부를 수 있습니다. 출발할 때까지 청소와 판매를 계속할 수 있고, 미믹에 탄 동료도 함께 탈출합니다."
        }
      ]
    }
  },
  {
    "slug": "forma",
    "en": {
      "title": "Convert photos, video, audio and documents on your own computer.",
      "summary": "I worried a hacked conversion site could leak personal information in my photos. I built Forma so I could convert photos on my computer without uploading them to a server.",
      "context": "I often convert game icons to WebP and HEIC photos from my phone to JPG. Forma runs on macOS and Windows and suggests formats for each file. In one batch I can turn a gameplay recording into a GIF and convert an icon to WebP while preserving its transparency.",
      "workflow": [
        {
          "title": "Add a mixed folder",
          "detail": "Forma identifies supported inputs locally and shows the filename, size and output choice on each row."
        },
        {
          "title": "Check individual files",
          "detail": "Preview a file, choose a shared preset and change the target on individual rows. Images with transparency have a restricted set of output formats."
        },
        {
          "title": "Save a new copy",
          "detail": "Forma checks a temporary output before saving a new copy in Converted by default. You can retry individual failed rows."
        }
      ]
    },
    "ko": {
      "title": "사진·영상·음원·문서를 내 컴퓨터에서 일괄 변환",
      "summary": "변환 사이트가 해킹당하면 제가 올린 사진 속 개인정보까지 유출될까 걱정됐습니다. 그래서 외부 서버에 사진을 올리지 않고 제 컴퓨터에서 바로 변환할 수 있는 Forma를 만들었습니다.",
      "context": "게임을 만들 때는 아이콘을 WebP로, 일상에서는 휴대폰으로 찍은 HEIC 사진을 JPG로 자주 바꿨습니다. macOS와 Windows에서 쓰는 Forma는 파일마다 맞는 형식을 제안합니다. 한 번에 게임 녹화 영상은 GIF로, 아이콘은 투명도를 유지한 WebP로 바꿀 수 있습니다.",
      "workflow": [
        {
          "title": "한꺼번에 추가",
          "detail": "파일이나 폴더를 넣으면 기기 안에서 형식을 확인하고 이름, 용량, 출력 형식을 한 줄씩 표시합니다."
        },
        {
          "title": "파일마다 설정",
          "detail": "미리보기로 내용을 확인하고 공통 설정을 적용합니다. 투명 이미지에는 JPG 출력을 제한하고, 필요한 파일만 다른 형식으로 바꿀 수 있습니다."
        },
        {
          "title": "원본과 따로 저장",
          "detail": "임시 결과를 검사한 뒤 기본 폴더인 Converted에 새 파일로 저장합니다. 실패한 항목만 다시 시도할 수 있습니다."
        }
      ]
    }
  },
  {
    "slug": "folder-preview",
    "en": {
      "title": "Press Space to look inside a file or folder.",
      "summary": "A Windows utility that previews the current File Explorer selection in a temporary window. Move between files, inspect a folder, then return to your selection.",
      "context": "When filenames tell you little, opening each item in a different program makes it easy to lose your place. This viewer keeps folders, documents and media in a single window and leaves the default file associations alone.",
      "workflow": [
        {
          "title": "Select an item",
          "detail": "With focus in the Explorer file list, press Space to inspect a selection. Editing a filename leaves Space available for typing."
        },
        {
          "title": "Browse in place",
          "detail": "Step through neighboring files or enter a subfolder. Only the rows that fit the current view need to be drawn."
        },
        {
          "title": "Return to Explorer",
          "detail": "Press Space or Escape to close the viewer. The tray app continues to listen for the next eligible selection."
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
      "title": "Cut a sprite sheet into game-ready images.",
      "summary": "I wanted to edit one item on a sheet without disturbing the rest. I added a game image panel to PhotoCraft so I could split the sheet into layers or export individual PNGs with their original positions.",
      "context": "PhotoCraft 0.24.6 provides the Rust image engine, layer editor and PSD support. My changes add transparent canvas presets, a grid preview and two ways to extract sprites. The original document stays open with its edit history intact.",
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
      "title": "Rehearse a pitch without leaving the slide editor.",
      "summary": "When I move slides around, I need the script to follow. I added a rehearsal panel to DeckCraft that spots missing notes, estimates speaking time and saves the script in presentation order.",
      "context": "DeckCraft 0.20.0 supplies the Rust presentation editor and PPTX support. I added Korean templates, including an editable five-slide game pitch. The rehearsal panel uses the notes attached to each slide as the script.",
      "workflow": [
        {
          "title": "Start with a pitch",
          "detail": "Replace the sample artwork, the first playable decision and the playtest questions with your own."
        },
        {
          "title": "Check the talk",
          "detail": "Jump to visible slides missing a title or notes and adjust the reading speed to estimate the length of the talk."
        },
        {
          "title": "Take the script",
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
          "title": "비어 있는 장 찾기",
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
      "title": "Turn a dialogue draft into game data.",
      "summary": "Copying lines from a script into a second file makes it easy to mix up speakers or reuse an ID. I added a manuscript panel to WordCraft that checks dialogue as I write and exports it to JSON.",
      "context": "WordCraft 0.21.0 provides the Rust document editor and DOCX support. I added templates for a game design brief and a dialogue script, plus speaker totals, recording time estimates and links from errors back to the original paragraphs.",
      "workflow": [
        {
          "title": "Write the scene",
          "detail": "Use a heading for the scene, then give each line an ID, a speaker and the text to record."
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
      title: 'Travel plans and photo memories, organized in one place.',
      summary: 'An on-device travel app for organizing photos by place, revisiting trips, and keeping itineraries, checklists, and budgets together.',
      context: 'Placia connects the practical details of planning a trip with the photos and places people want to remember afterward. Its local-first product model keeps travel records on the device. Account and device services are being developed alongside the app.',
      workflow: [
        { title: 'Organize photos', detail: 'Bring travel photos and their places together to revisit a trip.' },
        { title: 'Plan a trip', detail: 'Keep itineraries, checklists, budgets, and reservation records in the same travel workspace.' },
        { title: 'Keep a personal record', detail: 'Review and update travel memories on the device.' },
      ],
    },
    ko: {
      title: '여행 계획과 사진 속 기억을 한곳에 정리하는 앱',
      summary: '여행 사진을 장소별로 정리하고 지난 여행을 돌아보며, 일정·체크리스트·예산을 기기 안에서 관리하는 여행 앱입니다.',
      context: 'Placia는 여행을 준비할 때 필요한 정보와 여행 후 남기는 사진·장소 기록을 연결합니다. 여행 자료를 기기에 보관하는 구조를 바탕으로 개발하고 있으며, 앱과 함께 계정·기기 관리 서비스를 구현하고 있습니다.',
      workflow: [
        { title: '사진과 장소 정리', detail: '여행 사진을 장소와 함께 모아 지난 여행을 돌아봅니다.' },
        { title: '여행 계획 관리', detail: '일정, 체크리스트, 예산과 예약 정보를 여행 기록 안에서 관리합니다.' },
        { title: '나만의 기록 보관', detail: '기기에 남긴 여행의 기억을 살펴보고 수정합니다.' },
      ],
    },
  },
  {
    slug: 'whiskory',
    en: {
      title: 'A personal whiskey collection and tasting journal.',
      summary: 'Keep track of your bottles, record tasting notes, explore recommendations, and choose what to share across web and mobile.',
      context: 'Whiskory is for people who want to remember what they own, what they have tasted, and what they might try next. Collection management, recommendations, and optional sharing connect through a shared backend. The native app is still in development.',
      workflow: [
        { title: 'Manage a collection', detail: 'Keep a record of your whiskey bottles in a personal collection.' },
        { title: 'Record your taste', detail: 'Save tasting notes and explore recommendations for your next bottle.' },
        { title: 'Choose what to share', detail: 'Control public visibility through an image publication and review workflow under development.' },
      ],
    },
    ko: {
      title: '내 위스키 컬렉션과 취향을 기록하는 서비스',
      summary: '보유한 위스키와 시음 기록을 관리하고, 추천을 탐색하며 원하는 기록을 선택해 공유하는 웹·모바일 서비스입니다.',
      context: 'Whiskory는 어떤 위스키를 가지고 있고, 어떤 맛을 느꼈으며, 다음에 무엇을 마셔볼지 기록하는 서비스입니다. 컬렉션 관리, 추천, 선택적 공유가 같은 백엔드로 연결되며 네이티브 앱을 함께 개발하고 있습니다.',
      workflow: [
        { title: '컬렉션 관리', detail: '내가 보유한 위스키를 개인 컬렉션에 기록합니다.' },
        { title: '시음과 취향 기록', detail: '시음 노트를 남기고 다음에 마셔볼 위스키의 추천을 탐색합니다.' },
        { title: '선택적 공유', detail: '공개 범위를 정하고 이미지를 공유할 수 있도록 심사 흐름을 개발합니다.' },
      ],
    },
  },
  {
    slug: 'resol-routine',
    en: {
      title: 'Daily English practice with a clearer view of progress.',
      summary: 'A listening and reading app for Korean secondary-school learners, connecting vocabulary review and quiz history with parent reports.',
      context: 'Resol Routine brings listening, reading, and vocabulary review into a daily learning routine. Students build a record of their practice, while linked parents can review progress through reports when they have the required access. The app and its synchronization services are in development.',
      workflow: [
        { title: 'Practice each day', detail: 'Work through English listening and reading activities.' },
        { title: 'Review vocabulary', detail: 'Complete quizzes and revisit answers and personal vocabulary.' },
        { title: 'Follow progress', detail: 'Connect study history with reports for an authorized, linked parent.' },
      ],
    },
    ko: {
      title: '매일의 영어 학습과 복습을 연결하는 앱',
      summary: '중·고등학생의 듣기·읽기 학습과 단어 복습을 돕고, 퀴즈 기록을 학부모 리포트로 연결하는 영어 학습 앱입니다.',
      context: 'Resol Routine은 영어 듣기, 읽기, 단어 복습을 매일의 학습 루틴으로 연결합니다. 학생은 학습 기록을 쌓고 답안을 다시 확인하며, 연결된 학부모는 이용 권한에 따라 학습 현황을 살펴봅니다. 앱과 학습 기록의 동기화 기능을 개발하고 있습니다.',
      workflow: [
        { title: '매일 듣기·읽기', detail: '영어 듣기와 읽기 활동을 진행합니다.' },
        { title: '단어와 답안 복습', detail: '퀴즈를 풀고 답안과 개인 단어장을 다시 확인합니다.' },
        { title: '학습 현황 확인', detail: '학습 기록을 연결된 학부모가 권한에 따라 확인하는 리포트로 모읍니다.' },
      ],
    },
  },
  {
    slug: 'quant-research',
    en: {
      title: 'Financial filings prepared for systematic research.',
      summary: 'An offline research pipeline that validates SEC filing packages and extracts XBRL facts, units, and reporting periods.',
      context: 'This personal quant research project prepares financial disclosure data for further analysis. The reviewed implementation focuses on validating and preserving filing packages and extracting structured XBRL data. Trading strategies and backtests are outside the completed scope.',
      workflow: [
        { title: 'Prepare filings', detail: 'Supply SEC filing packages to the offline validation pipeline.' },
        { title: 'Extract financial data', detail: 'Read XBRL facts with their units and reporting periods.' },
        { title: 'Preserve research inputs', detail: 'Keep validated filing material as a basis for later analysis.' },
      ],
    },
    ko: {
      title: '공시 데이터를 검증하고 정리하는 투자 연구 도구',
      summary: 'SEC 공시 파일을 검증·보관하고 XBRL 재무 관측값과 단위, 보고기간을 추출하는 오프라인 연구 프로젝트입니다.',
      context: '개인 퀀트 연구를 위해 재무 공시 자료를 분석 가능한 입력으로 정리하는 프로젝트입니다. 확인한 구현은 공시 패키지의 검증·보관과 구조화된 XBRL 데이터 추출에 집중합니다. 투자 전략과 백테스트는 완료 범위에 포함하지 않습니다.',
      workflow: [
        { title: '공시 자료 준비', detail: 'SEC 공시 패키지를 오프라인 검증 파이프라인에 입력합니다.' },
        { title: '재무 정보 추출', detail: 'XBRL 관측값과 연결된 단위·보고기간을 읽어냅니다.' },
        { title: '연구 입력 보관', detail: '검증한 공시 자료를 후속 분석의 기초 자료로 남깁니다.' },
      ],
    },
  },
  {
    slug: 'resol-math',
    en: {
      title: 'A photo-based math learning prototype.',
      summary: 'An archived Flutter app exploring problem capture, additional input, and result review, with useful workflows preserved for later adaptation.',
      context: 'Resol App — Math explored a learning experience beginning with a photo of a problem. The prototype includes capture, upload, additional input, and result-screen flows. Development ended before establishing a complete, integrated solving service; source and related tests were retained for reuse.',
      workflow: [
        { title: 'Capture a problem', detail: 'The prototype starts with camera capture and an image-upload flow.' },
        { title: 'Add context', detail: 'Provide requested details and follow the processing status.' },
        { title: 'Review a result', detail: 'Result-screen and image-coordinate work are preserved with the archived source.' },
      ],
    },
    ko: {
      title: '사진 입력으로 시작하는 수학 학습 프로토타입',
      summary: '문제 촬영, 추가 정보 입력과 결과 확인 흐름을 탐색한 Flutter 앱입니다. 개발 종료 후 주요 기능을 재사용 자료로 정리했습니다.',
      context: 'Resol App — Math는 수학 문제를 사진으로 입력하는 학습 경험을 탐색했습니다. 촬영, 업로드, 추가 입력, 결과 화면의 흐름을 구현한 프로토타입으로, 완전히 통합된 풀이 서비스를 확인하기 전에 개발을 종료했습니다. 소스와 관련 테스트는 후속 작업을 위한 자료로 보관했습니다.',
      workflow: [
        { title: '문제 촬영', detail: '카메라 촬영과 이미지 업로드로 시작하는 흐름을 구현했습니다.' },
        { title: '추가 정보 입력', detail: '추가 입력과 처리 상태 조회로 풀이 요청 과정을 탐색했습니다.' },
        { title: '결과 화면 확인', detail: '결과 화면과 이미지 좌표 처리 코드를 원본 소스와 함께 보관했습니다.' },
      ],
    },
  },
];
