export const implementationEvidence = [
  {
    "project": "pack-job",
    "en": {
      "context": "I checked the serializer against the layout limits and the four-player PlayMode test.",
      "references": [
        {
          "path": "CleanupSitePlan.cs",
          "detail": "Defines the 50-unit density step and the maximum of 1,392 cells."
        },
        {
          "path": "CleanupCrewWire.cs",
          "detail": "WriteDirt and ReadDirt specify the bit order, final group and validity checks."
        },
        {
          "path": "SteamOnlineRecipientDatagrams.cs",
          "detail": "Limits the packet, including its outer header, to 1,024 bytes."
        },
        {
          "path": "CleanupCrewProductPlayModeTests.cs",
          "detail": "Covers the four-player round trip, invalid state and releasing stored cargo into occupied space."
        }
      ],
      "boundary": "Local Unity verification · December 20, 2026."
    },
    "ko": {
      "context": "맵 크기 상한과 전송 코드를 4인 PlayMode 테스트에 대조했습니다.",
      "references": [
        {
          "path": "CleanupSitePlan.cs",
          "detail": "오염도의 50단위 간격과 최대 1,392칸을 계산하는 규칙입니다."
        },
        {
          "path": "CleanupCrewWire.cs",
          "detail": "WriteDirt와 ReadDirt에서 비트 순서, 마지막 묶음의 크기와 유효성 검사를 확인할 수 있습니다."
        },
        {
          "path": "SteamOnlineRecipientDatagrams.cs",
          "detail": "외부 헤더를 포함한 패킷 한도를 1,024바이트로 설정합니다."
        },
        {
          "path": "CleanupCrewProductPlayModeTests.cs",
          "detail": "4인 상태를 썼다가 다시 읽는 검사, 유효하지 않은 상태, 물건을 내려놓을 자리가 막힌 경우를 다룹니다."
        }
      ],
      "boundary": "2026년 12월 20일 기준 Unity 로컬 검사입니다."
    }
  },
  {
    "project": "forma",
    "en": {
      "context": "I checked that batch jobs saved files in order, compared the output files byte for byte, and measured how much memory the MP4 encoder used.",
      "references": [
        {
          "path": "src/batch.rs · src/batch/limit.rs · tests/batch.rs",
          "detail": "Each worker writes to a temporary folder. The queue handles confirmations and saves in order, and discards unfinished work on cancellation."
        },
        {
          "path": "src/pictures/thumbnail.rs · src/upscale/video.rs",
          "detail": "The comparison view reads supported exports one row at a time. For AI upscaling, I grouped more small frames into each batch without raising the memory budget."
        },
        {
          "path": "src/bin/forma/preferences.rs · src/media_tools.rs · packaging/codec.sh",
          "detail": "Preferences exclude source paths and queue entries. The app looks for an installed FFmpeg and ffprobe pair. The codec script documents the earlier encoder build.",
        },
        {
          "path": "src/size_limit.rs · src/media/two_pass.rs · packaging/smoke.py",
          "detail": "Formelt sets a bitrate for each stream and checks the resulting MP4. If the file is too large, it can repeat the second pass at a lower bitrate."
        }
      ],
      "boundary": "Formelt 1.3.2 · December 2026. I measured MP4 memory use on the 21st, encoding time and file size on the 26th, and batch conversion, previews, and AI upscaling on the 27th."
    },
    "ko": {
      "context": "일괄 변환 시 확인 창과 저장 순서를 점검하고 결과를 바이트 단위로 대조했습니다. MP4 인코더의 메모리 사용량도 측정했습니다.",
      "references": [
        {
          "path": "src/batch.rs · src/batch/limit.rs · tests/batch.rs",
          "detail": "변환한 파일은 각각 임시 폴더에 둡니다. 목록 순서대로 확인을 거쳐 저장하고, 취소하면 아직 저장하지 않은 결과를 지웁니다."
        },
        {
          "path": "src/pictures/thumbnail.rs · src/upscale/video.rs",
          "detail": "비교 화면에서는 지원되는 형식의 결과 파일을 한 줄씩 읽습니다. 영상 AI 확대에서는 메모리 예산을 유지하면서 작은 프레임을 한 번에 더 많이 처리하도록 했습니다."
        },
        {
          "path": "src/bin/forma/preferences.rs · src/media_tools.rs · packaging/codec.sh",
          "detail": "원본 경로와 작업 목록은 설정에 저장하지 않습니다. 기기에 설치된 FFmpeg와 ffprobe를 함께 찾습니다. 코덱 스크립트에는 이전 인코더의 빌드 방식이 남아 있습니다."
        },
        {
          "path": "src/size_limit.rs · src/media/two_pass.rs · packaging/smoke.py",
          "detail": "영상과 오디오의 비트레이트를 정하고 변환한 MP4를 검사합니다. 용량을 초과하면 비트레이트를 낮춰 두 번째 패스만 다시 실행할 수 있습니다."
        }
      ],
      "boundary": "Formelt 1.3.2로 2026년 12월 21일에는 MP4 인코딩 메모리, 26일에는 인코딩 시간과 파일 용량, 27일에는 일괄 변환·미리보기·AI 확대 성능을 측정했습니다."
    }
  },
  {
    "project": "folder-preview",
    "en": {
      "context": "I checked the tray code alongside the panel and focus tests.",
      "references": [
        {
          "path": "shell/explorer.rs",
          "detail": "Checks which control owns the focus and rechecks the foreground after querying the selection."
        },
        {
          "path": "shell/mod.rs",
          "detail": "Registers Space and passes a validated request to a one-shot viewer."
        },
        {
          "path": "browser.rs",
          "detail": "Bounds folder listings and keeps the selected row in view after a resize."
        },
        {
          "path": "packaging/check_panel.c · check_tray.c",
          "detail": "Exercise the packaged viewer’s close paths and the tray’s shortcut behavior."
        }
      ],
      "boundary": "Windows x64 build under Wine · December 20, 2026."
    },
    "ko": {
      "context": "트레이 구현과 창 종료 및 포커스 검사 코드를 대조했습니다.",
      "references": [
        {
          "path": "shell/explorer.rs",
          "detail": "입력 위치를 판별하고 선택 조회가 끝난 뒤에도 같은 창인지 확인합니다."
        },
        {
          "path": "shell/mod.rs",
          "detail": "Space 등록을 관리하고 일회성 창으로 전달하는 요청을 제한합니다."
        },
        {
          "path": "browser.rs",
          "detail": "폴더의 표시 항목 수를 제한하고 창 크기가 바뀌어도 선택한 행을 보이게 합니다."
        },
        {
          "path": "packaging/check_panel.c · check_tray.c",
          "detail": "패키지의 창 종료 동작과 트레이의 단축키 반환을 검사합니다."
        }
      ],
      "boundary": "2026년 12월 20일 Wine에서 실행한 Windows x64 빌드 기준입니다."
    }
  },
  {
    "project": "forma-photo",
    "en": {
      "context": "I checked the sprite tools added to PhotoCraft 0.24.6 against the inventory sample and independent readers.",
      "references": [
        {
          "path": "crates/ui-egui/src/sprites/pack.rs",
          "detail": "Calculates the visible bounds and records the position of every frame."
        },
        {
          "path": "crates/ui-egui/src/sprites/pack/layers.rs",
          "detail": "Builds the new layered document without modifying the source sheet."
        },
        {
          "path": "Studio/tests/photo_read.py",
          "detail": "Checks layer positions, opacity and visible colors in the exported example."
        }
      ],
      "boundary": "Apple Silicon · December 20, 2026 · Six-item sample."
    },
    "ko": {
      "context": "PhotoCraft 0.24.6에 추가한 게임 이미지 도구를 소지품 예제와 별도 판독기로 확인했습니다.",
      "references": [
        {
          "path": "crates/ui-egui/src/sprites/pack.rs",
          "detail": "보이는 영역을 계산하고 프레임마다 원래 위치를 기록합니다."
        },
        {
          "path": "crates/ui-egui/src/sprites/pack/layers.rs",
          "detail": "원본 시트를 수정하지 않고 레이어가 분리된 새 문서를 만듭니다."
        },
        {
          "path": "Studio/tests/photo_read.py",
          "detail": "내보낸 예제의 레이어 위치와 투명도, 보이는 색을 대조합니다."
        }
      ],
      "boundary": "2026년 12월 20일 Apple Silicon Mac에서 소지품 여섯 개를 사용한 검증입니다."
    }
  },
  {
    "project": "forma-slides",
    "en": {
      "context": "I checked the additions to DeckCraft 0.20.0 against the sample pitch, its notes and the exported text.",
      "references": [
        {
          "path": "crates/ui-egui/src/rehearsal.rs",
          "detail": "Reuses unchanged slide summaries and excludes hidden slides from the script and timing."
        },
        {
          "path": "crates/engine/src/templates/personal.rs",
          "detail": "Provides editable templates, including the five-slide game pitch."
        },
        {
          "path": "Studio/tests/office_read.py · Studio/tests/slides_load.py",
          "detail": "Check the example with independent readers and build a larger deck to exercise the editor."
        }
      ],
      "boundary": "Apple Silicon · December 20, 2026 · Sample presentation and repeated deck."
    },
    "ko": {
      "context": "DeckCraft 0.20.0에 추가한 기능을 예제 발표의 원본 노트와 내보낸 대본으로 확인했습니다.",
      "references": [
        {
          "path": "crates/ui-egui/src/rehearsal.rs",
          "detail": "바뀌지 않은 장의 요약을 재사용하고 숨긴 장을 대본과 시간 계산에서 제외합니다."
        },
        {
          "path": "crates/engine/src/templates/personal.rs",
          "detail": "다섯 장의 게임 기획 발표를 포함한 편집용 서식을 만듭니다."
        },
        {
          "path": "Studio/tests/office_read.py · Studio/tests/slides_load.py",
          "detail": "별도 판독기로 발표 자료를 읽고 슬라이드를 반복한 장문 예제를 만듭니다."
        }
      ],
      "boundary": "2026년 12월 20일 Apple Silicon Mac에서 예제 발표와 반복본을 확인했습니다."
    }
  },
  {
    "project": "forma-write",
    "en": {
      "context": "I checked the manuscript panel added to WordCraft 0.21.0 with a two-scene draft and a longer synthetic script.",
      "references": [
        {
          "path": "crates/ui-egui/src/manuscript.rs",
          "detail": "Validates IDs, locates paragraphs and rechecks the document when the writer exports."
        },
        {
          "path": "Studio/shared/forma_export.rs",
          "detail": "Creates a new output without overwriting an existing script."
        },
        {
          "path": "Studio/tests/workflow.py · write-long.json",
          "detail": "The long-document check records 8,000 paragraphs and 5,000 exported dialogue entries."
        }
      ],
      "boundary": "Apple Silicon · December 20, 2026 · Sample DOCX and JSON files."
    },
    "ko": {
      "context": "WordCraft 0.21.0에 추가한 원고 도구를 두 장면짜리 대사집과 긴 테스트 원고로 확인했습니다.",
      "references": [
        {
          "path": "crates/ui-egui/src/manuscript.rs",
          "detail": "ID와 원문 위치를 검사하고 내보낼 때 현재 문서를 다시 확인합니다."
        },
        {
          "path": "Studio/shared/forma_export.rs",
          "detail": "같은 이름의 기존 파일을 덮어쓰지 않고 새 파일만 저장합니다."
        },
        {
          "path": "Studio/tests/workflow.py · write-long.json",
          "detail": "긴 대사집 8,000문단과 내보낸 대사 5,000개의 검사 기록을 대조했습니다."
        }
      ],
      "boundary": "2026년 12월 20일 Apple Silicon Mac에서 확인한 DOCX와 JSON 예제입니다."
    }
  },
  {
    project: 'placia',
    en: {
      context: 'I traced the sign-in request through the backend and checked the PostgreSQL integration tests. These paths refer to the version I tested.',
      references: [
        { path: 'backend/src/auth/email-exchange.ts', detail: 'Validates and copies the request before creating registration state. An identical retry restores the encrypted response bound to the original request.' },
        { path: 'backend/migrations/003_identity_exchange.sql', detail: 'Locks identity and device-key claims, acquires device-key locks in sorted order, and rechecks validity using database time after a lock wait.' },
        { path: 'backend/test/integration/email-exchange.ts', detail: 'Exercises competing key claims, deferred constraints, expiry cleanup, and full rollback when encrypted-response storage fails.' },
      ],
      boundary: 'I tested registration and retries against PostgreSQL. I haven’t tested key rotation in production or the full sign-in flow in the public or native app.',
    },
    ko: {
      context: '로그인 처리 코드와 PostgreSQL 통합 테스트를 대조했습니다. 파일 경로는 테스트 당시의 백엔드 버전을 기준으로 적었습니다.',
      references: [
        { path: 'backend/src/auth/email-exchange.ts', detail: '등록 상태를 만들기 전에 요청을 검증하고 복사합니다. 동일한 재시도는 원래 요청에 결합한 암호화 응답을 복구합니다.' },
        { path: 'backend/migrations/003_identity_exchange.sql', detail: '계정과 기기 키의 선점 상태를 잠그고 기기 키는 정렬된 순서로 잠급니다. 잠금 대기 후에는 DB 시간으로 유효성을 다시 판단합니다.' },
        { path: 'backend/test/integration/email-exchange.ts', detail: '같은 키의 경합, 지연 제약, 만료 시 정리와 암호화 응답 저장 실패 시 전체 롤백을 검사합니다.' },
      ],
      boundary: '등록과 재시도는 데이터베이스 통합 테스트로 확인했습니다. 운영 환경에서의 키 교체와 공개 서비스 및 네이티브 앱의 전체 로그인 과정은 아직 검증하지 않았습니다.',
    },
  },
  {
    project: 'whiskory',
    en: {
      context: 'I checked the staging configuration against the HTTP tests for the compiled server.',
      references: [
        { path: 'src/lib/mobileStagingDeployment.ts', detail: 'Compares deployment mode, Vercel project, API origin, and Firebase configuration as one environment. Missing required settings do not grant access.' },
        { path: 'src/proxy.ts', detail: 'Checks both HTTP method and route in mobile staging. Pages outside the allowlist return 404 before reaching the web application.' },
        { path: 'scripts/verifyMobileStagingBoundary.mjs', detail: 'Starts the compiled Next.js server under three configurations and checks 15 HTTP responses, including appropriate 401/503 responses on allowed routes, blocked 404s, and existing web behavior.' },
      ],
      boundary: 'I checked which routes the app could reach in each test configuration. I haven’t verified sign-in with a live provider.',
    },
    ko: {
      context: '모바일 스테이징 설정과 빌드한 서버에 HTTP 요청을 보내는 테스트 코드를 함께 확인했습니다.',
      references: [
        { path: 'src/lib/mobileStagingDeployment.ts', detail: '배포 모드, Vercel 프로젝트, API 주소와 Firebase 설정을 한 환경으로 비교합니다. 필수 설정이 없으면 접근을 허용하지 않습니다.' },
        { path: 'src/proxy.ts', detail: '모바일 스테이징에서 HTTP 메서드와 경로를 함께 검사합니다. 허용 목록 밖의 페이지는 웹 앱에 도달하기 전에 404로 차단합니다.' },
        { path: 'scripts/verifyMobileStagingBoundary.mjs', detail: '세 가지 설정으로 컴파일된 Next.js 서버를 실행하고 HTTP 응답 15개를 확인합니다. 허용 경로의 적절한 401/503, 비허용 404와 기존 웹 동작을 구분합니다.' },
      ],
      boundary: '설정별로 앱이 어느 경로에 접근할 수 있는지 검사했습니다. 외부 인증 서비스를 통한 실제 로그인은 아직 검증하지 않았습니다.',
    },
  },
  {
    project: 'resol-routine',
    en: {
      context: 'I traced each student’s data from upload to the parent report, checking event handling, transactions, and report tests along the way.',
      references: [
        { path: 'backend/app/services/sync_service.py', detail: 'Uses student, device, and event key to detect duplicates and retains the original accepted payload.' },
        { path: 'backend/app/db/session.py', detail: 'Queues work after a successful commit and clears it on rollback. If the queue rejects a job, the server logs the failure. There’s no transactional outbox.' },
        { path: 'backend/tests/test_sync_event_ingestion.py', detail: 'Checks the same key across different students and devices, changed retry payloads, duplicate-only batches, and forced commit failures without aggregation.' },
        { path: 'backend/tests/test_parent_report_vocab_v2.py', detail: 'Checks authorization withdrawal and verifies that parent reports omit answered-item IDs, incorrect-item IDs, and personal vocabulary text.' },
      ],
      boundary: 'Reports show study totals and exclude edits to a student’s vocabulary list. The local tests didn’t cover whether queued jobs survive a restart.',
    },
    ko: {
      context: '업로드부터 리포트까지 데이터 소유권을 추적하기 위해 이벤트 수집, 트랜잭션 수명주기와 학부모 리포트 테스트를 함께 확인했습니다.',
      references: [
        { path: 'backend/app/services/sync_service.py', detail: '학생·기기·이벤트 키로 중복을 판단하고 최초에 수락한 내용을 유지합니다.' },
        { path: 'backend/app/db/session.py', detail: '커밋 성공 후 예약한 집계를 실행하고 롤백 시 예약을 제거합니다. 커밋 후 큐 전달 실패는 로그로 남기며, 트랜잭션 아웃박스로 구현한 것은 아닙니다.' },
        { path: 'backend/tests/test_sync_event_ingestion.py', detail: '서로 다른 학생·기기의 같은 키, 변경된 재전송 내용, 중복만 있는 요청과 강제 커밋 실패 시 집계가 시작되지 않는지 검사합니다.' },
        { path: 'backend/tests/test_parent_report_vocab_v2.py', detail: '권한 철회와 함께 학부모 리포트에 응답 문항 ID·오답 ID·개인 단어 텍스트가 포함되지 않는지 확인합니다.' },
      ],
      boundary: '리포트에는 학습 기록을 집계해 보여 줍니다. 개인 단어장 수정은 집계에서 제외합니다. 재시작 후에도 큐에 넣어 둔 작업이 전달되는지는 로컬에서 확인하지 않았습니다.',
    },
  },
  {
    project: 'quant-research',
    en: {
      context: 'These files come from version 10.66 of the research tool. I used the archived Linux test results.',
      references: [
        { path: 'mutation_check.py', detail: 'First checks that each target test passes on the normal implementation. Injects one safeguard defect at a time in a temporary copy and does not count an unrelated process error as detection.' },
        { path: 'tests/test_pipeline.py', detail: 'Executes the actual Python API and subprocess CLI, checking repeat-run idempotency, recomputed results, and rejection of tampered output.' },
        { path: 'tests/test_real.py', detail: 'Uses an externally supplied fixture package for two real-file cases. Verifies hashes, parsing, and reruns while explicitly rejecting a claim of backtest readiness.' },
      ],
      boundary: 'The suite ran both file-based tests and caught all nine mutations. Repeating the tests requires the original set of sample files.',
    },
    ko: {
      context: '보관된 v10.66 연구 도구 개선판의 파일을 참조합니다. 실행 결과는 당시 기록한 Linux 환경 기준입니다.',
      references: [
        { path: 'mutation_check.py', detail: '정상 구현에서 대상 테스트의 통과를 먼저 확인합니다. 임시 복사본에 보호 로직 결함을 하나씩 넣고, 무관한 프로세스 오류는 탐지 성공으로 세지 않습니다.' },
        { path: 'tests/test_pipeline.py', detail: '실제 Python API와 별도 프로세스의 CLI를 실행하며 재실행의 멱등성, 결과 재계산과 변조된 출력의 거부를 검사합니다.' },
        { path: 'tests/test_real.py', detail: '외부 샘플 패키지를 제공하면 실제 파일 사례 두 개를 실행합니다. 해시·파싱·재실행을 확인하며 백테스트 준비 완료라는 주장도 명시적으로 거부합니다.' },
      ],
      boundary: '실제 파일로 테스트 두 건을 실행했고, 일부러 넣은 오류 아홉 개도 모두 찾아냈습니다. 같은 테스트를 다시 실행하려면 당시의 샘플 파일이 필요합니다.',
    },
  },
];

export const previewEvidence = {
  "en": {
    "context": "I traced how Forma 1.0 builds its file list and compared two versions of its preview code.",
    "references": [
      {
        "path": "src/worker.rs",
        "detail": "Groups short reads and retries a failed group one input at a time."
      },
      {
        "path": "src/bin/forma/work.rs",
        "detail": "Schedules inspection before thumbnails and evicts previews outside a padded visible range."
      },
      {
        "path": "src/pictures/thumbnail.rs",
        "detail": "Checks whether a PNG can use the scanline path."
      },
      {
        "path": "packaging/bench.py",
        "detail": "Samples the process tree about every 50 ms. Shared pages may be counted twice and short peaks can be missed."
      }
    ],
    "boundary": "Forma 1.0 · Mac with Apple silicon · December 20, 2026."
  },
  "ko": {
    "context": "Forma 1.0에서 파일 목록을 만드는 과정을 추적하고 미리보기 처리 방식을 바꾸기 전후의 성능을 비교했습니다.",
    "references": [
      {
        "path": "src/worker.rs",
        "detail": "짧은 검사를 묶고 묶음에 문제가 생기면 파일별로 재시도합니다."
      },
      {
        "path": "src/bin/forma/work.rs",
        "detail": "입력 검사를 축소판보다 먼저 처리하고 화면 주변 범위를 벗어난 축소판을 비웁니다."
      },
      {
        "path": "src/pictures/thumbnail.rs",
        "detail": "한 줄씩 읽는 방식으로 처리할 수 있는 PNG인지 판별합니다."
      },
      {
        "path": "packaging/bench.py",
        "detail": "약 50ms마다 관련 프로세스의 메모리를 합산합니다. 공유 메모리가 중복 집계되거나 짧은 최대치가 빠질 수 있습니다."
      }
    ],
    "boundary": "2026년 12월 20일에 Apple Silicon Mac에서 Forma 1.0으로 측정했습니다."
  }
};
