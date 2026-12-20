export const projects = [
  {
    "slug": "pack-job",
    "name": "PACK JOB",
    "category": "CO-OP GAME",
    "tags": [
      "Unity",
      "C#",
      "Multiplayer"
    ],
    "kind": "case",
    "en": {
      "status": "In development",
      "title": "Keeping the floor in sync for the whole crew",
      "summary": "If I can still see a stain my teammate just scrubbed away, we end up cleaning the same spot twice. I packed five dirt levels into 22 bits so the entire floor and all four players fit in one 1,024-byte update.",
      "problem": "Sending only the tiles that changed is cheap on a quiet floor. But if the update that clears a stain goes missing, a client can keep drawing it until another change arrives. Rejoining players also need a complete starting point. The crew packet has room for 1,024 bytes, including its header.",
      "decision": "I send a full copy of the dirt levels with each crew update. The host decides what each tool actually cleaned. Guests can rebuild the floor from a single valid snapshot of the current contract. Only the encoding of the dirt levels needs to change.",
      "implementation": "The simulation already uses 21 dirt levels per tile. A separate field needs five bits, leaving 11 unused values. Treating five adjacent entries as digits in base 21 gives 4,084,101 possible groups. All of them fit in 22 bits. This preserves every level while saving three bits per full group.",
      "tradeoff": "A complete snapshot costs the same on a quiet floor as it does when four people are cleaning. There’s also extra arithmetic to pack and unpack the digits. In exchange, the receiver needs no history of missed changes. The largest layout uses the entire packet, so adding a field means revisiting this budget.",
      "verification": "A PlayMode test selects the largest tile count among 128 seeds for contract four and writes a four-player frame. It checks the byte limit with the outer header, decodes the result and compares every dirt value. Mismatched seeds and invalid densities are tested separately.",
      "result": "1,024 bytes at the layout limit",
      "resultDetail": "For 1,392 tiles and four players, 766 bytes of dirt data plus 258 bytes of other state and headers fit exactly. Individual five-bit fields would require 1,128 bytes in total.",
      "boundary": "This is a size calculation and a local serialization test. A full snapshot repairs dropped dirt updates once a valid packet arrives. It cannot guarantee delivery or prove live Steam performance."
    },
    "ko": {
      "status": "개발 중",
      "title": "동료가 닦은 바닥을 모두에게 똑같이 보여주려면",
      "summary": "동료가 방금 지운 얼룩이 내 화면에만 남아 있으면 둘이 같은 바닥을 또 닦게 됩니다. 이 문제를 풀기 위해 얼룩 다섯 칸을 22비트로 묶어, 네 명의 상태와 바닥 전체를 1,024바이트 안에 담았습니다.",
      "problem": "바뀐 칸만 보내면 청소하는 사람이 적을 때는 전송량이 작습니다. 그런데 얼룩이 사라지는 순간의 패킷을 놓치면, 아무도 그 자리를 다시 닦지 않는 한 내 화면에 얼룩이 남을 수 있습니다. 재접속한 사람에게도 현재 바닥 전체를 알려 줘야 합니다. 헤더를 포함해 한 번에 보낼 수 있는 크기는 1,024바이트입니다.",
      "decision": "호스트가 각 도구로 얼마나 닦았는지 판정하고, 매번 모든 칸의 오염도를 함께 보냅니다. 게스트는 현재 계약에 맞는 상태를 한 번만 받아도 바닥을 복원할 수 있습니다. 문제는 청소 감각을 그대로 두고 전송 크기를 줄이는 일이었습니다.",
      "implementation": "게임에서 한 칸의 오염도는 이미 21단계입니다. 한 칸에 5비트를 쓰면 표현 가능한 32개 값 중 11개가 남습니다. 그래서 다섯 칸을 21진수의 다섯 자리로 묶었습니다. 가능한 조합은 4,084,101개로, 22비트 안에 전부 들어갑니다. 오염도를 한 단계도 버리지 않고 다섯 칸마다 3비트를 아낍니다.",
      "tradeoff": "네 명이 동시에 닦을 때와 아무도 움직이지 않을 때의 전송량이 같습니다. 묶고 푸는 계산도 추가됩니다. 대신 게스트는 놓친 변경 내역을 보관하거나 다시 요청할 필요가 없습니다. 가장 큰 구성에서는 여유가 0바이트라 새 필드를 추가할 때마다 전체 크기를 다시 계산해야 합니다.",
      "verification": "네 번째 계약에서 시드 128개로 맵을 만들고 그중 칸이 가장 많은 맵으로 4인 상태를 구성했습니다. PlayMode 테스트는 외부 헤더까지 더한 크기가 한도를 지키는지, 다시 읽은 모든 칸의 오염도가 원본과 같은지 확인합니다. 시드가 다르거나 허용 범위를 벗어난 오염도도 별도로 검사합니다.",
      "result": "최대 구성에서 정확히 1,024바이트",
      "resultDetail": "4인 기준 1,392칸의 오염도 766바이트와 나머지 상태 및 헤더 258바이트를 합한 값입니다. 한 칸에 5비트씩 할당하면 같은 데이터에 1,128바이트가 필요합니다.",
      "boundary": "위 수치는 코드에 정의된 최대 크기로 계산했고, 직렬화 동작은 로컬에서 검증했습니다. 누락된 상태를 복구하려면 이후 정상 패킷이 도착해야 합니다. 실제 Steam 환경에서의 지연 시간과 전달률은 이 검사로 알 수 없습니다."
    }
  },
  {
    "slug": "forma",
    "name": "Forma",
    "category": "DESKTOP APP",
    "tags": [
      "Rust",
      "Iced",
      "macOS",
      "Windows"
    ],
    "kind": "case",
    "en": {
      "status": "Personal build",
      "title": "Why I convert game art and photos locally",
      "summary": "I worried a hack could expose personal information in photos I uploaded. I built Forma to convert files locally and chose Rust to keep large batches fast and memory use low.",
      "problem": "If you drop 100 images onto a converter, you need to see the filenames and choose an output format first. Starting a helper for each quick header read and decoding large images just to draw tiny previews made that first interaction expensive.",
      "decision": "I kept file inspection separate from rendering. The queue can use the metadata to pick formats, and the UI requests thumbnails for visible rows. Conversion still reads the original file at full quality.",
      "implementation": "One worker handles up to 16 short header checks per batch. The scheduler prioritizes inspection, then looks for missing thumbnails in the visible range. For large PNGs that support the fast path, it samples one scanline at a time instead of holding a full decoded image for a small preview.",
      "tradeoff": "Scrolling back can trigger another decode once a preview has been evicted. Interlaced, animated or EXIF-bearing PNGs take the full decoding path. Those cases keep the original interpretation of the image at the cost of additional work.",
      "verification": "On an Apple Silicon Mac I compared one run per build with 100 hard links to one 4,096 × 4,096 PNG. The 1,120 × 728 window used Retina scaling. Each list timing includes the same 0.6-second readiness wait. The optimized first view held 15 thumbnails.",
      "result": "The list was ready 8.202 seconds sooner",
      "resultDetail": "The time to use the list fell from 11.061 to 2.859 seconds. On the first scroll to the bottom, peak combined resident memory fell from 247.7 to 178.7 MiB.",
      "boundary": "These are single-run measurements on repeated input. The timer stops before conversion. Other inputs or machines can behave differently. A separate sync client can still upload files saved into a synced folder."
    },
    "ko": {
      "status": "개인용 빌드",
      "title": "게임 이미지와 사진을 로컬에서 변환하는 이유",
      "summary": "변환 사이트가 해킹당해 사진 속 개인정보가 유출될까 걱정됐습니다. 그래서 업로드 없이 제 컴퓨터에서 돌아가는 Forma를 만들었습니다. 처리 속도를 높이고 메모리 사용량을 줄이려고 Rust를 선택했습니다.",
      "problem": "사진을 한꺼번에 넣으면 파일 형식을 판별하는 짧은 작업에도 보조 프로세스를 시작하는 비용이 반복됐습니다. 목록에 작게 표시할 이미지 한 장을 위해 큰 원본 전체를 메모리에 펼치는 일도 있었습니다. 파일 수가 늘수록 첫 조작이 늦어졌습니다.",
      "decision": "파일 정보 확인과 화면에 표시할 축소판 생성을 분리했습니다. 형식을 고르는 데 필요한 정보부터 읽고, 보이는 행의 축소판은 뒤에 채웁니다. 최종 변환은 원본 파일로 진행합니다.",
      "implementation": "한 프로세스에서 헤더를 최대 16개씩 읽습니다. 검사할 파일이 더 없으면 화면 범위 안에서 축소판이 필요한 행을 찾습니다. 조건에 맞는 대형 PNG는 한 줄씩 읽어 필요한 픽셀만 추려서 축소판을 만듭니다.",
      "tradeoff": "한참 아래로 스크롤했다가 돌아오면 메모리에서 비운 축소판을 다시 계산해야 합니다. 인터레이스, 애니메이션, EXIF 정보가 있는 PNG는 처리 방식에 따라 표시가 달라질 수 있어 전체 디코딩 경로를 유지했습니다.",
      "verification": "Apple Silicon Mac에서 4,096 × 4,096 PNG 한 장의 하드 링크 100개를 넣고 변경 전후를 한 번씩 실행했습니다. Retina 배율에서 창 크기는 1,120 × 728로 맞췄고 두 측정값 모두 준비 상태를 확인하기 위한 대기 시간 0.6초를 포함합니다. 개선 후 첫 화면에 보관한 축소판은 15개였습니다.",
      "result": "목록을 쓸 수 있을 때까지 8.202초 단축",
      "resultDetail": "목록 준비 시간은 11.061초에서 2.859초로 줄었습니다. 처음 맨 아래까지 스크롤할 때 측정한 최대 합산 상주 메모리는 247.7 MiB에서 178.7 MiB로 줄었습니다.",
      "boundary": "한 파일을 반복한 단발 측정이며 실제 변환 작업을 시작하기 전까지 잰 시간입니다. 파일 종류와 기기에 따라 결과는 달라집니다. 변환은 로컬에서 이뤄지지만, 동기화 폴더를 저장 위치로 고르면 별도의 동기화 앱이 파일을 전송할 수 있습니다."
    }
  },
  {
    "slug": "folder-preview",
    "name": "folder preview",
    "category": "WINDOWS UTILITY",
    "tags": [
      "Rust",
      "Win32",
      "Iced"
    ],
    "kind": "case",
    "en": {
      "status": "Personal build",
      "title": "A five-second preview, an all-day shortcut",
      "summary": "Press Space to preview a file. I moved playback into a separate process so closing the window also shuts down the decoder.",
      "problem": "Space already has a job in a filename, a search box or another app. I wanted it to open a preview only when a file list owned the focus. I also wanted an idle tray icon to stay independent of image decoding, audio and the window itself.",
      "decision": "A small resident process listens for changes in focus and registers the shortcut only in eligible file views. When you press Space it checks the selection again and starts a separate viewer. That viewer owns the window and the decoded content.",
      "implementation": "The tray process passes a bounded request through standard input. The viewer validates the request before opening the selection. For a folder it creates rows for the visible area and reads a child directory when you enter it. Closing the window ends the viewer process.",
      "tradeoff": "A new process adds startup time to each preview. In return, keeping the shortcut available does not require keeping the playback engine alive. If another program owns Space, the tray menu still offers a way to open a file.",
      "verification": "I ran the Windows x64 build under Wine, switched focus 40 times and checked that the shortcut was released after the tray app quit. I closed a folder with Space, a video with Escape and a third window with its close control, then checked that each viewer process exited.",
      "result": "All three viewer processes exited",
      "resultDetail": "Exit took 347 ms for the folder, 314 ms for the video and 269 ms for the window close control. These timings measure process termination after a close request.",
      "boundary": "The Windows build was cross-compiled on a Mac. Wine let me exercise focus and process lifetime with test windows. Native Explorer tabs, selection behavior and real Windows hardware still need a separate check."
    },
    "ko": {
      "status": "개인용 빌드",
      "title": "미리보기 창을 닫으면 엔진도 함께 종료",
      "summary": "스페이스바로 파일을 열어 몇 초만 보고 닫아도 재생 엔진은 계속 남을 수 있습니다. 단축키와 미리보기를 별도 프로세스로 분리했습니다.",
      "problem": "파일명을 고치거나 검색어를 입력할 때는 스페이스바로 공백을 넣어야 합니다. 파일 목록에서만 단축키가 동작해야 하고, 다음 입력을 기다리는 동안에는 창과 미디어 엔진을 계속 유지할 이유가 없습니다.",
      "decision": "트레이 프로그램은 포커스가 바뀔 때마다 현재 파일 목록에서 단축키를 쓸 수 있는지 확인합니다. 스페이스바를 누르면 선택 항목을 다시 확인하고 별도 미리보기 프로세스를 시작합니다. 창과 디코딩한 자료는 이 프로세스가 소유합니다.",
      "implementation": "트레이가 표준 입력으로 크기를 제한한 요청을 보내면 미리보기 쪽에서 형식과 내용을 확인합니다. 폴더는 화면에 보이는 행부터 만들고, 하위 폴더는 들어갈 때 읽습니다. 창을 닫으면 미리보기 프로세스도 끝납니다.",
      "tradeoff": "매번 새 프로세스를 시작하는 만큼 창을 열 때 비용이 듭니다. 대신 단축키를 기다리는 동안 재생 엔진이 남지 않습니다. 다른 프로그램이 이미 스페이스바를 쓰고 있으면 트레이 메뉴에서 파일을 직접 열 수 있습니다.",
      "verification": "Wine에서 Windows x64 빌드로 포커스를 40회 전환하고 트레이 종료 뒤에 단축키가 반환되는지 확인했습니다. 폴더는 Space, 동영상은 Esc, 일반 창은 닫기 버튼을 사용한 뒤 각각의 프로세스가 끝나는 시점까지 확인했습니다.",
      "result": "세 가지 닫기 동작에서 모두 정상 종료",
      "resultDetail": "닫기 요청부터 프로세스가 끝날 때까지 폴더는 347ms, 동영상은 314ms, 일반 창은 269ms가 걸렸습니다. 창을 여는 속도와는 구분해서 측정했습니다.",
      "boundary": "Mac에서 교차 빌드한 Windows 실행 파일을 Wine과 테스트 창으로 확인했습니다. 실제 Windows 탐색기의 여러 탭과 항목 선택, 기기별 동작은 별도 확인이 필요합니다."
    }
  },
  {
    "slug": "forma-photo",
    "name": "Forma Photo",
    "category": "IMAGE EDITOR",
    "tags": [
      "Rust",
      "egui",
      "PNG",
      "PSD"
    ],
    "kind": "case",
    "en": {
      "status": "Personal build",
      "title": "Trim the empty space and keep the position",
      "summary": "Cropping away transparent pixels changes the origin of a sprite. I kept the crop coordinates alongside each PNG so the game can place it back in the original cell.",
      "problem": "A bottle and a cloak can share the same size cell but have different amounts of transparent padding. If I center both cropped PNGs, their positions change. Dropping a blank cell would also shift the numbering of every frame after it.",
      "decision": "I export a rectangle for the original cell and a second rectangle for the visible pixels inside it. Even an empty frame gets a file and an index. The guide lines are drawn over the canvas and stay out of the output.",
      "implementation": "A background job reads a snapshot of the visible layers. For each cell, it scans the alpha channel for the outermost nonzero pixels. It encodes one PNG at a time and writes the cell, crop and texture dimensions to sprites.json.",
      "tradeoff": "The export keeps a full composite in memory, and encoding one image at a time limits parallelism. In return, I avoid holding every encoded sprite at once. The tool accepts only a grid that divides the source exactly.",
      "verification": "I split a 576 × 384 inventory sheet into six images and assembled them again using the recorded coordinates. I compared alpha and visible color at every pixel. I also reopened the six-layer PSD with a separate reader.",
      "result": "All 221,184 pixel positions checked",
      "resultDetail": "The six PNGs reconstructed the sample sheet. Each of the six layers read with psd-tools also matched its corresponding cropped image.",
      "boundary": "These checks cover the sample artwork and ordinary pixel layers. Editing in Photoshop and preservation of smart objects and complex effects remain unverified."
    },
    "ko": {
      "status": "개인용 빌드",
      "title": "투명 여백을 잘라도 아이템 위치가 바뀌지 않게",
      "summary": "빈 공간을 잘라내면 PNG의 왼쪽 위 기준점도 달라집니다. 잘라낸 조각을 원래 위치에 놓을 수 있도록 이미지와 함께 좌표를 저장했습니다.",
      "problem": "같은 크기의 칸에 담긴 기름병과 망토도 투명한 여백의 크기는 다릅니다. 잘라낸 그림을 칸 가운데에 놓으면 원래 자리에서 어긋납니다. 빈 칸을 건너뛰면 뒤에 있는 프레임의 번호까지 달라집니다.",
      "decision": "원래 칸의 위치와 칸 안에서 그림이 시작하는 위치를 나눠 기록합니다. 빈 칸에도 파일과 번호를 남깁니다. 분할선은 화면에만 그려서 저장한 이미지에 섞이지 않게 했습니다.",
      "implementation": "백그라운드 작업이 화면에 보이는 레이어를 합친 사본을 읽습니다. 각 칸을 한 줄씩 훑어 알파값이 0보다 큰 픽셀의 범위를 찾습니다. 한 번에 PNG 한 장씩 압축하고 칸과 잘라낸 영역, 출력 크기를 sprites.json에 기록합니다.",
      "tradeoff": "합성한 원본 한 장은 메모리에 남고, 순서대로 압축하기 때문에 병렬 처리에는 한계가 있습니다. 대신 모든 조각의 압축 결과를 한꺼번에 보관할 필요가 없습니다. 격자는 원본 크기를 정확히 나눌 수 있을 때만 허용합니다.",
      "verification": "576 × 384 크기의 소지품 예제를 여섯 장으로 나눈 다음, 저장한 좌표대로 다시 조립했습니다. 모든 픽셀에서 투명도와 눈에 보이는 색을 비교하고, 별도 판독기로 PSD의 여섯 레이어도 다시 열었습니다.",
      "result": "원본의 221,184개 픽셀을 모두 대조",
      "resultDetail": "PNG 여섯 장으로 예제 시트를 복원했습니다. psd-tools로 읽은 PSD 레이어 여섯 개도 각 조각과 일치했습니다.",
      "boundary": "예제 그림과 일반 픽셀 레이어를 확인했습니다. Photoshop에서 직접 열고 편집하는 과정이나 스마트 개체와 복잡한 효과의 보존 여부는 확인하지 않았습니다."
    }
  },
  {
    "slug": "forma-slides",
    "name": "Forma Slides",
    "category": "PRESENTATION EDITOR",
    "tags": [
      "Rust",
      "egui",
      "PPTX"
    ],
    "kind": "case",
    "en": {
      "status": "Personal build",
      "title": "Why reread 100 slides after one edit?",
      "summary": "A change to slide two should not require reading the other 99 scripts. I reused per-slide summaries while keeping the rehearsal time in sync with the deck.",
      "problem": "Slide order, hidden slides and missing notes all affect rehearsal. A count saved under a slide number can point to the wrong content after a reorder. Reading every note on every redraw wastes work while the presenter is thinking.",
      "decision": "I keep a short label, a character count, an issue flag and a weak reference to the slide at each position. I skip the update when the document identity and revision are unchanged.",
      "implementation": "When the revision changes, I walk the current slide order. If a position still points to the same slide, its summary is reusable. Otherwise I inspect its title and notes again. I total the characters of visible slides and draw only the rows in view.",
      "tradeoff": "Reordering the deck can invalidate several summaries. I still traverse the list to total the counts, but I keep no second copy of the full script. I build the text when the presenter asks to copy or save it.",
      "verification": "I changed slide two’s notes, saved a PPTX and reopened it. I compared titles and notes against the five-slide source. I then opened a 100-slide copy made by repeating the sample 20 times on a Mac.",
      "result": "Five slides retained their titles and notes",
      "resultDetail": "An independent PPTX reader found all 88 shapes in the example. The repeated file opened with 100 slides and 1,760 shapes. The text export also preserved an existing file when the same name was chosen twice.",
      "boundary": "The time estimate uses character counts. Pauses, demonstrations and questions can change the actual duration. The sample was checked with the editor, python-pptx and LibreOffice. Native PowerPoint compatibility remains unverified."
    },
    "ko": {
      "status": "개인용 빌드",
      "title": "노트 한 줄을 고칠 때 100장을 다시 읽지 않으려면",
      "summary": "두 번째 슬라이드의 노트만 고쳤다면 나머지 99장의 대본까지 다시 셀 필요는 없습니다. 슬라이드마다 요약을 남기고 바뀐 부분만 다시 읽도록 만들었습니다.",
      "problem": "발표 순서를 바꾸거나 장을 숨기면 시간과 점검 목록도 달라져야 합니다. 장 번호만 믿으면 순서를 바꾼 뒤 이전 내용이 남고, 화면을 그릴 때마다 모든 노트를 읽으면 편집을 멈춘 순간에도 연산이 반복됩니다.",
      "decision": "각 위치에 짧은 제목과 글자 수, 누락 여부, 원본 슬라이드에 대한 약한 참조를 저장합니다. 문서 식별자와 수정 번호가 같으면 갱신을 건너뜁니다.",
      "implementation": "문서가 바뀌면 현재 순서로 슬라이드를 순회합니다. 같은 위치에 같은 슬라이드가 남아 있으면 저장한 요약을 쓰고, 달라진 장만 제목과 노트를 다시 읽습니다. 숨기지 않은 장의 글자 수를 합산하고 화면에 보이는 목록만 그립니다.",
      "tradeoff": "순서를 크게 바꾸면 여러 장을 다시 검사하고, 합계를 구할 때는 전체 목록을 순회합니다. 대신 대본 전문을 한 벌 더 보관할 필요가 없습니다. 전체 텍스트는 복사하거나 저장할 때 만듭니다.",
      "verification": "두 번째 장의 노트를 수정해 PPTX로 저장하고 다시 열었습니다. 다섯 장의 제목과 노트를 편집 원본과 대조한 뒤, 예제를 20회 반복한 100장짜리 파일도 Mac에서 열어 봤습니다.",
      "result": "다섯 장의 제목과 노트가 모두 일치",
      "resultDetail": "별도 판독기에서 예제의 도형 88개를 확인했습니다. 예제를 반복해 만든 도형 1,760개짜리 파일도 열렸고, 대본을 같은 이름으로 재저장하려 할 때 기존 파일이 보존됐습니다.",
      "boundary": "예상 시간은 글자 수를 기준으로 계산합니다. 멈춤이나 시연, 질의응답 시간은 포함하지 않습니다. 편집기와 python-pptx, LibreOffice에서 예제를 확인했고 PowerPoint에서 직접 편집하는 과정은 검증하지 않았습니다."
    }
  },
  {
    "slug": "forma-write",
    "name": "Forma Write",
    "category": "DOCUMENT EDITOR",
    "tags": [
      "Rust",
      "egui",
      "DOCX",
      "JSON"
    ],
    "kind": "case",
    "en": {
      "status": "Personal build",
      "title": "Catch a duplicate line ID before export",
      "summary": "I wanted to find a broken dialogue line while I could still see the scene around it. The editor points to the offending paragraph and checks the current draft again before writing JSON.",
      "problem": "The same ID can appear in two different scenes after a line is copied. Skipping the second one silently drops dialogue. Exporting an earlier valid version after the script has changed creates a different problem.",
      "decision": "I use the document as the source for both the issue list and the final export. An error takes the writer back to a paragraph. A single invalid line blocks the entire JSON export.",
      "implementation": "I split a paragraph at the first two vertical bars. That leaves punctuation and any later bars inside the dialogue. I track IDs against their original paragraph numbers, ignore headings and empty paragraphs, and scan the current text once more at export.",
      "tradeoff": "A writer must fix every error first. The format accepts plain dialogue paragraphs, so a table or embedded object cannot silently turn into a line. The panel shows the first 12 issues to keep navigation manageable.",
      "verification": "I reused the ID from paragraph three in paragraph eight, selected the warning and checked that the cursor moved to paragraph eight. Undo cleared the issue. I also compared a larger export against its original script, line by line.",
      "result": "5,000 dialogue lines checked in order",
      "resultDetail": "The larger example produced 486,002 bytes of JSON. Every ID, speaker and line matched the source. A repeated save under the same name left the existing file intact.",
      "boundary": "The check reads top-level body paragraphs. Tables, headers and footnotes are outside the dialogue format. The tests covered the editor and sample files. Native Word behavior and live Korean input composition still need separate checks."
    },
    "ko": {
      "status": "개인용 빌드",
      "title": "대사 ID가 겹치면 저장 전에 원문에서 찾기",
      "summary": "대사 한 줄을 복사하면서 ID까지 복사하기 쉽습니다. 어떤 장면에서 문제가 생겼는지 바로 찾을 수 있게 원문 문단으로 연결하고, 저장 직전에 현재 원고를 다시 검사합니다.",
      "problem": "서로 다른 장면에 같은 ID가 있을 때 두 번째 줄을 조용히 건너뛰면 대사 하나가 사라집니다. 화면에 오류가 없다고 표시된 직후에 원고가 달라지면, 이전 검사 결과를 믿고 저장하는 것도 위험합니다.",
      "decision": "오류 목록과 최종 내보내기가 같은 원고를 읽도록 만들었습니다. 오류를 선택하면 해당 문단으로 돌아갑니다. 한 줄이라도 잘못되면 JSON 전체를 저장하지 않습니다.",
      "implementation": "문단에서 처음 두 개의 세로줄만 구분자로 씁니다. 나머지 세로줄과 문장 부호는 대사 안에 보존합니다. ID마다 처음 등장한 문단 번호를 기록하고 제목과 빈 줄은 건너뜁니다. 내보낼 때 현재 원문을 다시 읽습니다.",
      "tradeoff": "오류가 있으면 모두 고쳐야 다음 단계로 넘어갈 수 있습니다. 표나 삽입 개체가 뜻하지 않은 대사로 바뀌지 않도록 일반 문단만 허용합니다. 한 번에 찾아가기 쉽도록 앞에서부터 오류 12개까지 보여 줍니다.",
      "verification": "8문단의 ID를 3문단과 같게 바꾸고 안내를 눌러 커서가 8문단으로 이동하는지 확인했습니다. 실행 취소 후 오류가 사라졌습니다. 긴 대사집도 별도로 만들어 내보낸 결과를 한 줄씩 대조했습니다.",
      "result": "대사 5,000개의 ID·화자·내용과 순서를 확인",
      "resultDetail": "486,002바이트의 JSON을 다시 읽어 원고 순서대로 모든 항목을 대조했습니다. 같은 파일 이름으로 저장을 재시도해도 기존 내용은 바뀌지 않았습니다.",
      "boundary": "본문의 최상위 문단을 대상으로 합니다. 표와 머리글, 각주는 대사 형식에서 제외합니다. 예제 파일과 편집기 화면을 확인했으며 Word에서의 동작과 실제 한글 입력기 조합은 별도 검증이 필요합니다."
    }
  },
  {
    "slug": "placia",
    "name": "Placia",
    "category": "TRAVEL & PRIVACY",
    "tone": "blue",
    "tags": [
      "PostgreSQL",
      "TypeScript",
      "Transactions"
    ],
    "kind": "case",
    "flow": [
      "Identity",
      "Device",
      "Session"
    ],
    "en": {
      "status": "In development",
      "title": "Transactional identity & device registration",
      "summary": "Keeping first-device registration consistent when requests race, expire, or repeat.",
      "overview": "Placia is a private, on-device travel photo atlas. The product organizes travel memories around photos and places. This case examines the internal backend for creating an identity, approving a first device, and issuing a session.",
      "problem": "Two accounts could compete to register the same device keys. An interrupted first login could also consume authorization without leaving a usable account and session. The important failure was a partially completed state that looked valid to the next request.",
      "decision": "Treat first login as one state transition. Identity creation, first-device approval, session issuance, and an encrypted retry response are committed together in a PostgreSQL transaction.",
      "implementation": "Device and key reservations acquire locks in a fixed order. Deferred database constraints reject incomplete transactions. An identical retry returns the existing session, so retrying does not create a second independent login result. Regression cases also cover cleanup during authorization expiry.",
      "tradeoff": "The stronger consistency boundary adds locking, database constraints, and encryption-key management. Those mechanisms become part of the behavior that integration tests need to exercise.",
      "verification": "The September 6 backend checkpoint records 241 unit and HTTP tests and 113 PostgreSQL integration tests, plus type checking, lint, build, and CI. These totals cover the complete backend suite, including registration, sessions, and internal recovery services—not each case individually.",
      "boundary": "The implemented scope includes internal identity, session, device approval, and recovery services. Public login, native recovery flows, and production encryption-key operations remain outside the reviewed completion boundary.",
      "result": "Atomic registration",
      "resultDetail": "Identity, device approval, and session issuance share a transaction boundary."
    },
    "ko": {
      "status": "개발 중",
      "title": "계정·기기 등록의 트랜잭션 설계",
      "summary": "요청이 겹치거나 중단되고 재시도돼도 첫 기기 등록의 일관성을 지키는 과정입니다.",
      "overview": "Placia는 사진과 장소를 중심으로 여행의 기억을 정리하는 온디바이스 여행 사진 아틀라스입니다. 이 사례는 계정 생성, 첫 기기 승인, 세션 발급을 담당하는 내부 백엔드를 다룹니다.",
      "problem": "서로 다른 계정이 같은 기기 키를 동시에 등록하려는 요청이 충돌할 수 있었습니다. 첫 로그인 도중 중단되면 인증 권한만 소비되고 사용할 계정과 세션은 남지 않을 수도 있었습니다. 일부만 완료된 상태가 다음 요청에서 정상으로 처리되지 않도록 해야 했습니다.",
      "decision": "첫 로그인을 하나의 상태 변경으로 처리했습니다. 계정 생성, 첫 기기 승인, 세션 발급, 암호화된 재시도 응답을 하나의 PostgreSQL 트랜잭션으로 묶었습니다.",
      "implementation": "기기와 키를 일정한 순서로 잠그고, 완성되지 않은 트랜잭션은 지연 검사하는 DB 제약으로 거부합니다. 동일한 요청을 다시 보내면 기존 세션을 반환해 별개의 로그인 결과를 만들지 않습니다. 인증 만료 중 정리 작업이 실행되는 경우도 회귀 테스트에 포함했습니다.",
      "tradeoff": "일관성을 확보하는 만큼 잠금, DB 제약, 암호화 키 관리가 복잡해집니다. 통합 테스트는 이 장치들이 실제로 함께 작동하는지까지 확인해야 합니다.",
      "verification": "9월 6일 백엔드 체크포인트에는 단위·HTTP 테스트 241건과 PostgreSQL 통합 테스트 113건, 타입 검사·린트·빌드·CI 통과가 기록돼 있습니다. 계정 등록, 세션, 내부 복구 서비스를 포함한 전체 백엔드 검증 수치이며 각 사례의 개별 테스트 수는 아닙니다.",
      "boundary": "구현 범위는 내부 계정·세션·기기 승인·복구 서비스입니다. 공개 로그인, 네이티브 복구 흐름과 운영 암호화 키 관리는 확인한 완료 범위 밖에 남아 있습니다.",
      "result": "원자적인 기기 등록",
      "resultDetail": "계정 생성, 기기 승인, 세션 발급이 하나의 트랜잭션 안에서 완료됩니다."
    }
  },
  {
    "slug": "whiskory",
    "name": "Whiskory",
    "category": "WEB & MOBILE",
    "tone": "violet",
    "tags": [
      "Next.js",
      "Firebase",
      "React Native"
    ],
    "kind": "case",
    "flow": [
      "Mobile app",
      "API boundary",
      "Service"
    ],
    "en": {
      "status": "In development",
      "title": "API isolation for web & mobile environments",
      "summary": "Connecting a native app to a test backend while preserving the web environment’s protection.",
      "overview": "Whiskory brings together a whiskey collection, tasting notes, discovery, and optional sharing. Its native app needs access to the same backend capabilities as the web app.",
      "problem": "The existing staging site required a Vercel browser login. Native API requests could not complete that browser-based access flow, so the environment could not support the mobile integration as configured.",
      "decision": "Introduce a separate mobile staging project while preserving the protected web environment. Expose a narrow set of API routes instead of opening every page in the staging deployment.",
      "implementation": "The implementation permits health, membership, and selected authentication endpoints. It checks the deployment mode, Vercel project, API origins, and Firebase project together. Inconsistent configurations return an unavailable response; other routes return 404. Each allowed endpoint retains its own authentication checks.",
      "tradeoff": "A route being reachable does not make it authorized. Deployment-level routing and endpoint-level authentication remain separate controls. The configuration must keep the mobile test environment and production resources from being mixed.",
      "verification": "The recorded checkpoint passed 15 HTTP boundary checks against a compiled local server, alongside web and mobile tests and GitHub CI. Android execution with the new configuration was also verified.",
      "boundary": "Staging API deployment, real provider sign-ins, and iOS validation remained open at the reviewed checkpoint. This case establishes an implemented and locally tested boundary, not a released mobile app.",
      "result": "A narrower API surface",
      "resultDetail": "Selected routes are reachable; endpoint authorization still applies."
    },
    "ko": {
      "status": "개발 중",
      "title": "웹·모바일 환경의 API 접근 경계 분리",
      "summary": "웹 환경의 보호를 유지하면서 네이티브 앱을 테스트 백엔드에 연결하는 과정입니다.",
      "overview": "Whiskory는 위스키 컬렉션, 시음 기록, 취향 탐색과 선택적 공유를 위한 서비스입니다. 네이티브 앱도 웹과 같은 백엔드 기능에 연결해야 합니다.",
      "problem": "기존 스테이징 사이트는 Vercel의 브라우저 로그인을 요구했습니다. 네이티브 API 요청은 이 브라우저용 절차를 완료할 수 없어, 기존 설정으로는 모바일 통합을 진행할 수 없었습니다.",
      "decision": "보호된 웹 환경을 유지하면서 모바일 전용 스테이징 프로젝트를 별도로 구성했습니다. 스테이징의 모든 페이지를 여는 대신 필요한 API 경로만 노출했습니다.",
      "implementation": "상태 확인, 멤버십, 일부 인증 API만 허용합니다. 배포 모드, Vercel 프로젝트, API 주소, Firebase 프로젝트가 함께 일치하는지 검사합니다. 설정이 어긋나면 접근을 차단하고, 허용하지 않은 경로는 404로 응답합니다. 허용된 API 내부의 인증 검사도 유지합니다.",
      "tradeoff": "경로에 도달할 수 있다는 것과 실행 권한이 있다는 것은 별개의 조건입니다. 배포 단계의 경로 제한과 API 내부의 인증을 각각 유지하며, 모바일 테스트 환경에 운영 자원이 섞이지 않도록 설정도 검증해야 합니다.",
      "verification": "기록된 체크포인트에서는 컴파일된 로컬 서버에 대한 HTTP 경계 검사 15개와 웹·모바일 테스트, GitHub CI가 통과했습니다. 새 설정으로 Android 앱이 실행되는 것도 확인했습니다.",
      "boundary": "확인한 체크포인트에서는 스테이징 API 배포, 실제 공급자 로그인, iOS 검증이 남아 있었습니다. 구현하고 로컬에서 검사한 접근 경계에 관한 사례이며, 모바일 앱의 출시 완료를 뜻하지 않습니다.",
      "result": "필요한 API만 노출",
      "resultDetail": "선택한 경로만 연결하고 각 API의 인증 조건을 그대로 유지합니다."
    }
  },
  {
    "slug": "resol-routine",
    "name": "Resol Routine",
    "category": "LEARNING & SYNC",
    "tone": "green",
    "tags": [
      "Flutter",
      "Python",
      "PostgreSQL"
    ],
    "kind": "case",
    "flow": [
      "Learning event",
      "Account scope",
      "Report"
    ],
    "en": {
      "status": "In development",
      "title": "Account-scoped synchronization & authorization",
      "summary": "Connecting answer restoration, account-scoped synchronization, and protected parent reports.",
      "overview": "Resol Routine is a daily English listening and reading practice app for Korean secondary-school learners. The backend connects learning events, vocabulary review, and parent-facing reports.",
      "problem": "A completed quiz must retain enough evidence to restore its answers and produce a consistent report. Retries must remain scoped to the correct account, and a parent report needs more than a valid login to be accessible.",
      "decision": "Validate versioned learning events and preserve complete quiz evidence. Scope synchronization and retry handling to the account, and require an active child link plus the relevant entitlement before serving a parent report.",
      "implementation": "Version 2 vocabulary-completion events require a complete answered-item list, unique item identifiers, and consistent totals, correct counts, and incorrect-item evidence. Version 1 retains its separate contract. Synchronization restores quiz evidence and personal-word changes. Report access checks authentication, the child relationship, and entitlement independently.",
      "tradeoff": "Stricter event contracts require clients to send complete, consistent evidence. Retry safety protects synchronization consistency; it does not establish that a client-reported learning result is truthful.",
      "verification": "Recorded local HTTP integration checks covered restored answers, report totals, isolation between accounts, and authenticated account deletion. Repository tests cover duplicate retries, account scope, and parent-report permissions.",
      "boundary": "Production rollout and complete device UI journeys remained pending in the reviewed documentation. These results cover implemented and locally tested data paths.",
      "result": "Account-scoped synchronization",
      "resultDetail": "Quiz evidence and retries stay tied to the account that owns them."
    },
    "ko": {
      "status": "개발 중",
      "title": "계정별 동기화와 학부모 리포트 인가",
      "summary": "답안 복원, 계정별 동기화, 권한이 필요한 학부모 리포트를 연결한 과정입니다.",
      "overview": "Resol Routine은 한국 중·고등학생을 위한 영어 듣기·읽기 학습 앱입니다. 백엔드는 학습 이벤트와 단어 복습, 학부모 리포트를 연결합니다.",
      "problem": "완료한 퀴즈는 답안을 복원하고 일관된 리포트를 만들 수 있을 만큼 충분한 기록을 남겨야 합니다. 재전송은 올바른 계정 안에서 처리돼야 하며, 학부모 리포트는 로그인 여부만으로 접근을 허용해서는 안 됩니다.",
      "decision": "버전별 학습 이벤트를 검증하고 퀴즈의 전체 답안을 보존합니다. 동기화와 재전송 처리를 계정별로 구분하며, 학부모 리포트에는 활성 자녀 연결과 이용 권한을 함께 요구합니다.",
      "implementation": "버전 2 단어 퀴즈 완료 이벤트는 응답한 전체 문항 목록, 식별자 중복과 전체·정답 수 및 오답 기록의 일치 여부를 검사합니다. 버전 1의 계약은 별도로 유지합니다. 동기화는 퀴즈 기록과 개인 단어 변경 사항을 복원하며, 리포트 접근 시 인증, 자녀 관계, 이용 권한을 각각 확인합니다.",
      "tradeoff": "이벤트 검증이 엄격할수록 클라이언트는 완전하고 일관된 기록을 보내야 합니다. 재시도 안전성은 동기화의 일관성을 위한 장치이며, 클라이언트가 보낸 학습 결과 자체의 진실성을 보장하지는 않습니다.",
      "verification": "기록된 로컬 HTTP 통합 검사에서는 답안 복원, 리포트 집계, 계정 간 데이터 분리와 인증된 계정 삭제를 확인했습니다. 저장소에는 중복 재전송, 계정 범위, 학부모 리포트 권한을 확인하는 테스트가 있습니다.",
      "boundary": "확인한 문서에서는 운영 환경 적용과 전체 기기 UI 검증이 남아 있었습니다. 이 사례는 구현한 데이터 처리 경로와 로컬 검증 범위를 다룹니다.",
      "result": "계정별로 분리한 동기화",
      "resultDetail": "퀴즈 기록과 재시도를 해당 데이터를 소유한 계정 안에서 처리합니다."
    }
  },
  {
    "slug": "quant-research",
    "name": "Quant Research",
    "category": "DATA & VERIFICATION",
    "tone": "orange",
    "tags": [
      "Python",
      "XBRL",
      "Mutation testing"
    ],
    "kind": "case",
    "flow": [
      "Filing",
      "Validation",
      "Research data"
    ],
    "en": {
      "status": "Research prototype",
      "title": "Data validation & mutation testing",
      "summary": "Replacing a misleading pass count with real execution and tests that detect injected defects.",
      "overview": "A personal Korean and U.S. quant research project. The repaired implementation is an offline pipeline that validates and preserves an SEC filing package and extracts XBRL facts, units, and reporting periods.",
      "problem": "An earlier stress runner reported 5,000 passes without calling the validators it was meant to exercise. The number looked reassuring but could not establish that the relevant safeguards worked.",
      "decision": "Replace pass-count evidence with tests that exercise the public API and CLI. Then challenge those tests by deliberately weakening safeguards and checking whether the suite detects the change.",
      "implementation": "The repaired suite runs the actual validation path, including real-file cases. Mutation checks introduce specific defects into the protection logic and require the corresponding tests to fail. A passing baseline is checked before the mutations are evaluated.",
      "tradeoff": "Narrowing the executable scope makes verification more concrete, while leaving larger research and trading features outside the current result. A useful test count needs a clearly defined behavior behind it.",
      "verification": "Archived Linux verification records show 79 tests passed without skips, including two real-file tests. All nine injected mutations were detected. These are recorded software verification results.",
      "boundary": "Mac verification remained unfinished at the reviewed checkpoint. The project has not established a working trading strategy, live trading, or historical backtest readiness.",
      "result": "9 / 9 injected defects detected",
      "resultDetail": "Recorded mutation checks challenged the tests, not just the application."
    },
    "ko": {
      "status": "연구 프로토타입",
      "title": "데이터 검증과 변이 테스트",
      "summary": "의미 없는 통과 횟수를 실제 실행과 의도적인 결함을 찾아내는 검증으로 바꾼 과정입니다.",
      "overview": "한국·미국 시장을 다루는 개인 퀀트 연구 프로젝트입니다. 개선판은 SEC 공시 패키지를 검증·보존하고 XBRL 관측값과 단위, 보고기간을 추출하는 오프라인 파이프라인입니다.",
      "problem": "기존 스트레스 테스트는 검증 대상 함수를 호출하지 않고도 5,000회 통과를 보고했습니다. 숫자만으로는 해당 보호 로직이 실제로 작동하는지 판단할 수 없었습니다.",
      "decision": "공개 API와 CLI를 직접 실행하는 테스트로 검증 근거를 바꿨습니다. 이후 보호 로직에 의도적으로 결함을 넣고, 테스트가 그 변경을 찾아내는지 확인했습니다.",
      "implementation": "개선한 테스트는 실제 파일 사례를 포함해 검증 경로를 실행합니다. 변이 검사는 보호 로직에 구체적인 결함을 주입하고 관련 테스트가 실패하는지 확인합니다. 변이를 적용하기 전에 정상 코드에서 테스트가 통과하는지도 검사합니다.",
      "tradeoff": "실행 범위를 좁히면 검증 대상이 분명해집니다. 동시에 더 큰 연구 기능과 거래 기능은 현재 결과의 범위 밖에 남습니다. 테스트 횟수는 무엇을 검증하는지 명확할 때 의미가 있습니다.",
      "verification": "보관된 Linux 검증 기록에서는 실제 파일 테스트 2개를 포함한 79개 테스트가 생략 없이 통과했고, 주입한 결함 9개를 모두 탐지했습니다. 당시 기록된 소프트웨어 검증 결과입니다.",
      "boundary": "확인한 체크포인트에서는 Mac 검증이 완료되지 않았습니다. 투자 전략의 유효성, 실거래 성과, 과거 백테스트에 사용할 준비가 완료됐음을 입증한 상태도 아닙니다.",
      "result": "주입한 결함 9개 모두 탐지",
      "resultDetail": "변이 테스트로 애플리케이션과 함께 테스트의 탐지 능력도 확인했습니다."
    }
  },
  {
    "slug": "resol-math",
    "name": "Resol App — Math",
    "category": "ARCHIVED EXPLORATION",
    "tone": "gray",
    "tags": [
      "Python",
      "PostgreSQL",
      "Learning tools"
    ],
    "kind": "archive",
    "flow": [
      "Explore",
      "Build",
      "Archive"
    ],
    "en": {
      "status": "Archived",
      "title": "Archived implementation & reusable code catalog",
      "summary": "A retired math application preserved as six documented feature collections for future adaptation.",
      "overview": "Resol App — Math was a math learning prototype. It is a separate project from the English learning app Resol Routine. Development has ended.",
      "problem": "Keeping a complete retired repository does not explain which parts can be adapted safely or which dependencies they still require.",
      "decision": "Group the original implementation into six feature collections with dependency maps, available tests, usage conditions, and recorded limitations. Preserve provenance instead of presenting the extracted code as a new independent library.",
      "implementation": "The catalog includes HTTP and token storage, camera upload and polling, and image-coordinate input. Original files are kept alongside dependency records and related tests. Some components still depend on the full Flutter application, so integration work is required before reuse.",
      "tradeoff": "Preserving context helps assess reuse, but a feature collection is not an independently installable package. Adoption in another active product has not been established. A separate Dart import-boundary checker in the broader archive is a standalone CLI with examples and self-tests.",
      "verification": "Available test files cover authentication and request-ID headers, HTTP 429 handling, token storage, and coordinate normalization. The archived snapshot records 25 passing tests; its analyzer still exited with 91 informational findings. Checksums preserve the source provenance.",
      "boundary": "The application is retired. The catalog is a reference for adaptation, with remaining Flutter dependencies and analyzer findings documented.",
      "result": "Six documented feature collections",
      "resultDetail": "Source, dependency maps, related tests, and adaptation limits are preserved together."
    },
    "ko": {
      "status": "개발 종료",
      "title": "종료한 구현을 재사용 후보 코드로 정리",
      "summary": "개발을 종료한 수학 앱을 여섯 개 기능 모음으로 분류하고 후속 작업을 위한 자료로 보관했습니다.",
      "overview": "Resol App — Math는 수학 학습 프로토타입입니다. 영어 학습 앱 Resol Routine과 별개의 프로젝트이며, 현재 개발을 종료했습니다.",
      "problem": "종료한 저장소를 통째로 보관하는 것만으로는 어떤 기능을 가져다 쓸 수 있는지, 어떤 의존성이 필요한지 판단하기 어렵습니다.",
      "decision": "원본 구현을 여섯 개 기능으로 분류하고 의존성 목록, 관련 테스트, 사용 조건과 확인된 한계를 함께 정리했습니다. 추출한 코드를 독립 라이브러리로 포장하지 않고 원본 이력을 유지했습니다.",
      "implementation": "HTTP·토큰 저장, 카메라 업로드·폴링, 이미지 좌표 입력 등을 기능별로 분류했습니다. 원본 파일에 의존성 기록과 관련 테스트를 연결했습니다. 일부는 전체 Flutter 앱의 의존성이 남아 있어 실제 사용 시 통합 작업이 필요합니다.",
      "tradeoff": "기능별 정리는 재사용 가능성을 판단하는 데 도움이 되지만 독립 설치 패키지와는 다릅니다. 다른 활성 제품에서 채택한 실적은 아직 확인되지 않았습니다. 더 넓은 보관 자료에는 실행 예시와 자체 테스트를 갖춘 독립 CLI인 Dart import 경계 검사 도구도 있습니다.",
      "verification": "보관된 테스트에는 인증·요청 ID 헤더, HTTP 429 처리, 토큰 저장과 좌표 정규화 검사가 있습니다. 당시 기록은 테스트 25개 통과와 분석기의 정보 수준 지적 91건으로 인한 종료 코드 1을 함께 남겼습니다. 체크섬으로 원본 이력도 보존합니다.",
      "boundary": "앱 개발은 종료했습니다. 기능 모음은 후속 구현에 맞게 수정할 참고 자료이며, 남은 Flutter 의존성과 분석기 지적 사항도 문서에 기록했습니다.",
      "result": "문서화한 기능 모음 6개",
      "resultDetail": "원본 소스, 의존성 목록, 관련 테스트와 적용 시 한계를 함께 보관합니다."
    }
  }
];
