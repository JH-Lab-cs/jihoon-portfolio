export const walkthroughs = [
  {
    "project": "pack-job",
    "en": {
      "invariant": "One accepted packet must reconstruct every tile of the current contract without reading any previous dirt values.",
      "steps": [
        {
          "title": "Identify the floor",
          "detail": "The seed and contract determine the order of the tiles. Reject a different seed or an older contract before using its floor data."
        },
        {
          "title": "Map density to one digit",
          "detail": "The host stores values from 0 to 1,000 in increments of 50. Dividing by 50 maps them exactly to digits 0 through 20."
        },
        {
          "title": "Pack a partial group too",
          "detail": "Five digits take 22 bits. A tail of one, two, three or four digits takes 5, 9, 14 or 18 bits. Pack the groups continuously and round to bytes just once."
        },
        {
          "title": "Recover and validate",
          "detail": "Read each group using its bit width. Repeated division by 21 yields the original digits as remainders. Reject leftover digits or nonzero padding."
        }
      ],
      "checks": [
        [
          "The last update was lost",
          "The next accepted frame supplies a complete set of tile values."
        ],
        [
          "Two tiles remain after the last full group",
          "Encode them in 9 bits. There is no need to fill three empty slots."
        ],
        [
          "The payload encodes an impossible group",
          "Reject values outside the valid base-21 range rather than wrapping them into plausible dirt levels."
        ]
      ],
      "scope": "The 1,392-tile ceiling comes from the layout formula. The generated maps in the test form a sample and may be smaller."
    },
    "ko": {
      "invariant": "직전까지 보던 바닥 상태가 없어도 정상 패킷 하나로 현재 계약의 모든 칸을 복원할 수 있어야 합니다.",
      "steps": [
        {
          "title": "바닥을 읽는 순서 정하기",
          "detail": "시드와 계약 번호로 각 칸의 순서를 맞춥니다. 다른 시드나 이전 계약의 데이터는 지금 쓰는 바닥에 적용하지 않습니다."
        },
        {
          "title": "오염도를 한 자리 숫자로 바꾸기",
          "detail": "호스트가 쓰는 값은 0부터 1,000까지 50 간격입니다. 50으로 나누면 정확히 0~20 중 하나가 됩니다."
        },
        {
          "title": "마지막 묶음까지 빈틈없이 담기",
          "detail": "다섯 자리는 22비트입니다. 끝에 한두 칸만 남으면 5·9비트, 세 칸은 14비트, 네 칸은 18비트만 씁니다. 모든 묶음을 이어 붙인 뒤 마지막에 한 번만 바이트 단위로 올림합니다."
        },
        {
          "title": "다시 나눠 검사하기",
          "detail": "각 묶음을 정해진 비트 수만큼 읽고 21로 나눈 나머지를 차례로 꺼냅니다. 정해진 칸을 다 복원하고도 값이 남거나 끝의 빈 비트가 0이 아니면 거부합니다."
        }
      ],
      "checks": [
        [
          "바로 앞 업데이트를 놓쳤을 때",
          "다음 정상 패킷에 모든 칸의 오염도가 들어 있어 바닥을 다시 맞출 수 있습니다."
        ],
        [
          "다섯 칸씩 묶고 두 칸이 남을 때",
          "남은 두 칸은 9비트로 보냅니다. 빈 세 칸을 채우지 않습니다."
        ],
        [
          "존재할 수 없는 조합이 들어올 때",
          "21진수 다섯 자리 범위를 넘으면 그럴듯한 오염도로 바꾸지 않고 거부합니다."
        ]
      ],
      "scope": "1,392칸은 맵의 크기 공식으로 계산한 상한입니다. 테스트로 생성한 맵의 실제 칸 수는 더 작을 수 있습니다."
    }
  },
  {
    "project": "forma",
    "en": {
      "invariant": "A preview may be discarded and rebuilt. The source file and the output settings chosen for that row must survive.",
      "steps": [
        {
          "title": "Collect the paths",
          "detail": "Check the new paths against the queue and assign each entry an ID so a result can find the right row."
        },
        {
          "title": "Inspect in short batches",
          "detail": "Amortize the cost of starting a helper across up to 16 files. Check the number and order of returned entries. A failed batch request falls back to individual inspection."
        },
        {
          "title": "Schedule the visible rows",
          "detail": "When metadata is ready, find a visible row without a thumbnail. Drop thumbnails more than eight rows beyond the active range as the user scrolls."
        },
        {
          "title": "Keep the expensive path separate",
          "detail": "A small preview can be evicted. Conversion still reads the full source with the settings attached to that item."
        }
      ],
      "checks": [
        [
          "A header worker returns an incomplete batch",
          "Check the files individually so a broken response cannot shift the remaining rows."
        ],
        [
          "A large, non-interlaced PNG qualifies",
          "Sample scanlines without holding a full decoded bitmap just for the list."
        ],
        [
          "An image needs orientation handling",
          "Fall back to the decoder that understands its metadata."
        ]
      ],
      "scope": "The first-screen count of 15 thumbnails was observed at one window size. It is not a fixed queue limit."
    },
    "ko": {
      "invariant": "다시 만들 수 있는 축소판은 버려도 원본과 각 행에 지정한 출력 설정은 유지해야 합니다.",
      "steps": [
        {
          "title": "파일을 행과 연결하기",
          "detail": "기존 목록과 새 파일의 경로를 대조하고 항목에 ID를 부여합니다. 검사 결과가 도착하면 해당 ID의 행을 찾아 반영합니다."
        },
        {
          "title": "짧은 검사를 묶기",
          "detail": "최대 16개 파일이 프로세스 시작 비용을 나눠 냅니다. 응답의 개수와 순서를 대조하고 묶음 요청이 실패하면 개별 검사로 돌아갑니다."
        },
        {
          "title": "보이는 행부터 그리기",
          "detail": "파일 정보를 확인한 뒤 화면 범위에서 축소판이 없는 행을 찾습니다. 스크롤하면 현재 범위에서 여덟 행보다 멀어진 축소판을 비웁니다."
        },
        {
          "title": "원본으로 변환하기",
          "detail": "목록용 축소판을 메모리에서 지워도 최종 변환은 원본과 그 행의 설정을 읽어 실행합니다."
        }
      ],
      "checks": [
        [
          "응답에서 한 행이 누락됨",
          "다른 행에 잘못된 결과가 들어가지 않도록 개별 검사로 전환합니다."
        ],
        [
          "한 줄씩 읽을 수 있는 대형 PNG",
          "목록을 위해 이미지 전체를 펼치지 않고 필요한 줄에서 픽셀을 추립니다."
        ],
        [
          "방향 정보 처리가 필요한 이미지",
          "메타데이터를 해석하는 전체 디코딩 경로를 사용합니다."
        ]
      ],
      "scope": "첫 화면의 축소판 15개는 측정에 사용한 창 크기에서 관찰한 값입니다. 목록의 고정 상한은 아닙니다."
    }
  },
  {
    "project": "folder-preview",
    "en": {
      "invariant": "A preview request belongs to one Explorer selection. A change of focus while reading that selection must not open a stale file.",
      "steps": [
        {
          "title": "Follow the active control",
          "detail": "The tray registers Space when an eligible file view has focus. A text caret, an edit control or another application releases the shortcut."
        },
        {
          "title": "Check the selection twice",
          "detail": "Query the matching Explorer view, then check the foreground window again. Discard a late result if the user has moved on."
        },
        {
          "title": "Pass a bounded request",
          "detail": "Send a size-limited message through a pipe. The viewer checks that the path list is nonempty, within its count limit and made up of absolute paths."
        },
        {
          "title": "Release the viewer",
          "detail": "The new process initializes the interface and media tools. A close action ends that process while the shortcut listener stays available."
        }
      ],
      "checks": [
        [
          "Rename a file",
          "Leave Space available for typing."
        ],
        [
          "The active window changes during lookup",
          "Drop the stale selection before starting a viewer."
        ],
        [
          "The panel receives invalid input",
          "Reject malformed and oversized messages before trying to preview a path."
        ]
      ],
      "scope": "Tests exercise focus rules, parsing and window lifetime separately. Native Explorer integration requires its own run."
    },
    "ko": {
      "invariant": "미리보기는 키를 누른 시점의 탐색기 선택에만 반응해야 합니다. 선택을 읽는 중에 다른 창으로 옮기면 이전 파일이 뒤늦게 열리면 안 됩니다.",
      "steps": [
        {
          "title": "입력 위치 확인",
          "detail": "트레이가 현재 포커스를 보고 파일 목록에서만 Space를 등록합니다. 편집란이나 다른 프로그램으로 이동하면 등록을 해제합니다."
        },
        {
          "title": "선택한 창 다시 확인",
          "detail": "해당 탐색기 창의 선택 목록을 얻은 뒤 전면 창을 다시 확인합니다. 그사이 작업 창이 바뀌었다면 늦게 도착한 결과를 버립니다."
        },
        {
          "title": "요청을 제한해 전달",
          "detail": "파일 경로를 명령줄에 넣지 않고 크기를 제한한 파이프로 보냅니다. 목록이 비었거나 개수 제한을 넘었거나 상대 경로가 들어오면 거부합니다."
        },
        {
          "title": "창과 함께 자원 정리",
          "detail": "새 프로세스가 화면과 미디어 도구를 준비합니다. 창이 닫히면 해당 프로세스가 끝나고 트레이는 다음 입력을 기다립니다."
        }
      ],
      "checks": [
        [
          "파일 이름을 바꾸는 중",
          "공백 입력을 가로채지 않습니다."
        ],
        [
          "선택을 조회하는 동안 다른 창으로 전환",
          "이전 선택을 버리고 미리보기를 열지 않습니다."
        ],
        [
          "형식이 잘못됐거나 너무 큰 요청",
          "파일을 열기 전에 거부합니다."
        ]
      ],
      "scope": "포커스 판정, 요청 해석, 창 종료를 각각 검사했습니다. Windows 탐색기 자체와의 통합은 별도 확인 대상입니다."
    }
  },
  {
    "project": "forma-photo",
    "en": {
      "invariant": "The exported files must retain the order and placement of every original cell, including empty ones.",
      "steps": [
        {
          "title": "Check the grid",
          "detail": "Require equal cells and bound the total number of frames before creating a destination."
        },
        {
          "title": "Read one cell",
          "detail": "Scan the visible image row by row. Include pixels with any nonzero alpha, even a faint shadow."
        },
        {
          "title": "Record both origins",
          "detail": "Keep the cell position in the sheet and the crop offset within that cell. Store output padding separately."
        },
        {
          "title": "Finish the batch",
          "detail": "Write the manifest after the PNGs. If the operation stops, remove only the new files created during this run."
        }
      ],
      "checks": [
        [
          "The width is not divisible by the column count",
          "Stop before exporting a partial column."
        ],
        [
          "One cell has no visible pixels",
          "Keep its index and export a transparent image with an empty content rectangle."
        ],
        [
          "The output folder already exists",
          "Choose a numbered folder and preserve the original files."
        ]
      ],
      "scope": "The current export accepts up to 64 rows and 64 columns, with a combined limit of 1,024 frames."
    },
    "ko": {
      "invariant": "그림이 없는 칸까지 포함해 원래 순서와 위치를 복원할 수 있어야 합니다.",
      "steps": [
        {
          "title": "격자 검사",
          "detail": "저장 폴더를 만들기 전에 모든 칸의 크기가 같은지, 전체 프레임 수가 한도 안에 있는지 확인합니다."
        },
        {
          "title": "한 칸씩 읽기",
          "detail": "화면에 보이는 그림을 한 줄씩 읽습니다. 희미한 그림자도 남도록 알파가 0보다 큰 픽셀을 포함합니다."
        },
        {
          "title": "두 기준점 기록",
          "detail": "시트에서 칸이 시작하는 위치와 칸 안에서 그림이 시작하는 위치를 기록합니다. 출력할 때 더한 여백도 별도로 적습니다."
        },
        {
          "title": "일괄 저장 마치기",
          "detail": "PNG를 모두 내보낸 뒤 좌표 목록을 씁니다. 중간에 멈추면 이번 작업이 새로 만든 파일만 정리합니다."
        }
      ],
      "checks": [
        [
          "가로 길이가 열 수로 나누어떨어지지 않을 때",
          "불완전한 칸이 생기지 않도록 내보내기 전에 중단합니다."
        ],
        [
          "한 칸 전체가 투명할 때",
          "프레임 번호를 유지하고 투명한 이미지와 크기가 0인 내용 영역을 기록합니다."
        ],
        [
          "같은 이름의 폴더가 있을 때",
          "새 폴더에 번호를 붙여 기존 파일을 그대로 둡니다."
        ]
      ],
      "scope": "가로와 세로는 각각 64칸까지, 전체는 1,024칸까지 내보낼 수 있습니다."
    }
  },
  {
    "project": "forma-slides",
    "en": {
      "invariant": "The time estimate, issue list and exported script must agree on which slides are part of the talk.",
      "steps": [
        {
          "title": "Check the revision",
          "detail": "Use the document ID together with its revision so two different decks cannot share a stale result."
        },
        {
          "title": "Reuse the unchanged rows",
          "detail": "Compare each slide with the weak reference at that position. Keep its label and count when they match."
        },
        {
          "title": "Estimate the duration",
          "detail": "Count non-whitespace characters in visible notes. Multiply by 60, divide by the chosen reading speed and round up once."
        },
        {
          "title": "Write in slide order",
          "detail": "Read the current deck when copying or exporting. Include the title and notes of each visible slide and preserve the slide numbers."
        }
      ],
      "checks": [
        [
          "A slide is hidden",
          "Omit it from estimated time, missing-note checks and the script."
        ],
        [
          "A visible slide has no title",
          "Flag it and let the presenter jump straight to it."
        ],
        [
          "An existing file is selected",
          "Keep the original file and ask for another name."
        ]
      ],
      "scope": "Reading speed ranges from 120 to 600 characters per minute. Changing speed reuses the same character count."
    },
    "ko": {
      "invariant": "예상 시간, 누락 목록, 내보낸 대본이 같은 발표 순서와 숨김 설정을 따라야 합니다.",
      "steps": [
        {
          "title": "문서와 수정 번호 확인",
          "detail": "다른 발표 파일의 수정 번호가 우연히 같아도 섞이지 않게 문서 식별자를 함께 확인합니다."
        },
        {
          "title": "변경 없는 행 재사용",
          "detail": "해당 위치에 저장해 둔 약한 참조와 현재 슬라이드를 대조합니다. 같으면 짧은 제목과 글자 수를 재사용합니다."
        },
        {
          "title": "발표 시간 계산",
          "detail": "보이는 장의 노트에서 공백을 뺀 글자 수에 60을 곱하고 분당 낭독 글자 수로 나눈 뒤 초 단위로 올림합니다."
        },
        {
          "title": "현재 순서대로 저장",
          "detail": "복사하거나 내보낼 때 현재 발표 파일을 읽습니다. 원래 장 번호를 유지한 채 보이는 장의 제목과 노트를 순서대로 담습니다."
        }
      ],
      "checks": [
        [
          "슬라이드를 숨겼을 때",
          "예상 시간과 노트 누락 검사, 대본에서 모두 제외합니다."
        ],
        [
          "발표할 장의 제목이 비었을 때",
          "점검 목록에 표시하고 누르면 바로 그 장으로 이동합니다."
        ],
        [
          "기존 파일 이름으로 저장할 때",
          "원래 파일을 그대로 두고 다른 이름을 선택하도록 안내합니다."
        ]
      ],
      "scope": "낭독 속도는 분당 120~600자 사이에서 바꿀 수 있습니다. 속도만 바꾸면 기존 글자 수로 시간을 다시 계산합니다."
    }
  },
  {
    "project": "forma-write",
    "en": {
      "invariant": "Either the current draft exports in full or the existing files stay untouched.",
      "steps": [
        {
          "title": "Find dialogue paragraphs",
          "detail": "Skip headings beginning with # and empty lines. Track the original paragraph number."
        },
        {
          "title": "Validate three fields",
          "detail": "Check the ID and speaker, preserve punctuation in the line, and keep the first paragraph number for each ID."
        },
        {
          "title": "Link issues to the draft",
          "detail": "Jump to the selected issue in the current document. Recalculate the speaker totals after edits."
        },
        {
          "title": "Recheck at export",
          "detail": "Wait until text composition finishes, scan the current draft and save a new JSON file only when the entire script is valid."
        }
      ],
      "checks": [
        [
          "Paragraphs three and eight share an ID",
          "Point from paragraph eight to the first occurrence. Block export until the duplicate is fixed."
        ],
        [
          "The spoken text contains a vertical bar",
          "Preserve it as part of the line after the first two separators."
        ],
        [
          "The draft contains a table",
          "Flag the unsupported structure before writing any dialogue."
        ]
      ],
      "scope": "The analysis is bounded to 30,000 body blocks and 4 MiB of source text. JSON output is limited to 8 MiB."
    },
    "ko": {
      "invariant": "현재 원고 전체를 유효한 대사로 내보낼 수 있을 때만 새 파일을 만듭니다.",
      "steps": [
        {
          "title": "대사 문단 찾기",
          "detail": "#으로 시작하는 제목과 빈 줄은 건너뛰고 문서에서의 문단 번호를 기억합니다."
        },
        {
          "title": "세 필드 검사",
          "detail": "ID와 화자 형식을 확인하고 대사 속 문장 부호를 보존합니다. ID를 처음 읽은 문단 번호를 저장합니다."
        },
        {
          "title": "오류와 원문 연결",
          "detail": "오류를 선택하면 현재 문서에서 해당 문단을 찾습니다. 내용을 바꾸면 화자별 분량을 다시 계산합니다."
        },
        {
          "title": "저장 직전 재검사",
          "detail": "글자 조합이 끝난 뒤 원고를 다시 읽습니다. 전체 대사가 유효할 때만 새 JSON 파일을 씁니다."
        }
      ],
      "checks": [
        [
          "3문단과 8문단의 ID가 같을 때",
          "8문단에 처음 등장한 3문단 번호를 표시하고 수정할 때까지 내보내기를 막습니다."
        ],
        [
          "대사 안에 세로줄이 있을 때",
          "앞의 구분자 두 개 이후에 등장한 세로줄은 대사에 남깁니다."
        ],
        [
          "원고 중간에 표가 있을 때",
          "일부 대사만 저장하지 않도록 쓰기 전에 지원하지 않는 구조를 알립니다."
        ]
      ],
      "scope": "분석 대상은 본문 블록 3만 개, 원문 4 MiB까지이며 JSON 출력은 8 MiB로 제한합니다."
    }
  },
  {
    project: 'placia',
    en: {
      invariant: 'At registration commit, an approved first device must belong to a complete identity and usable session. A retry must not create a second independent login result.',
      steps: [
        { title: 'Serialize conflicting device claims', detail: 'Acquire device and key reservations in a fixed order inside the PostgreSQL transaction. Requests claiming the same keys must resolve against the same stored state.' },
        { title: 'Create the complete registration state', detail: 'Create the identity, approve the first device, and issue the session within that transaction. Deferred constraints validate the relationships at commit so an incomplete state cannot become the next request’s starting point.' },
        { title: 'Preserve a bound retry response', detail: 'Store an encrypted exchange response with the registration. Its authenticated bindings tie it to the original request; returning it requires an identical retry and a still-valid session.' },
        { title: 'Commit together or roll back', detail: 'Complete the registration as one unit. A lost network response can be retried without registering again; expired authorization and revoked sessions must not be revived through the retry path.' },
      ],
      checks: [
        ['Two identities claim the same device keys', 'Resolve the competing claims without allowing the keys to belong to both identities.'],
        ['The original response is lost and the same request repeats', 'Return the existing valid session through the bound retry response.'],
        ['Authorization expires or the session is revoked', 'Reject an invalid retry and preserve a consistent registration state.'],
      ],
      scope: 'The reviewed PostgreSQL integration tests cover registration races, retries, expiry cleanup, and session invalidation. The full-suite totals below also include other backend services.',
    },
    ko: {
      invariant: '등록이 커밋되는 시점에는 승인된 첫 기기가 완성된 계정과 사용 가능한 세션에 연결돼야 합니다. 같은 요청의 재전송으로 별개의 로그인 결과가 생겨서는 안 됩니다.',
      steps: [
        { title: '같은 기기를 선점하는 요청 정렬', detail: 'PostgreSQL 트랜잭션 안에서 기기와 키 예약을 일정한 순서로 잠급니다. 같은 키를 등록하려는 요청들이 동일한 저장 상태를 기준으로 충돌을 처리하도록 합니다.' },
        { title: '계정·기기·세션을 함께 생성', detail: '계정 생성, 첫 기기 승인과 세션 발급을 같은 트랜잭션에서 처리합니다. 지연 검사하는 DB 제약은 커밋 시점에 관계를 검증해, 일부만 완료된 상태가 다음 요청의 출발점이 되지 않게 합니다.' },
        { title: '원래 요청에 묶인 응답 보관', detail: '암호화한 교환 응답도 등록 상태와 함께 저장합니다. 인증된 결합 정보로 원래 요청에 연결하고, 동일한 재시도이면서 세션이 여전히 유효할 때만 반환합니다.' },
        { title: '전체 커밋 또는 롤백', detail: '등록 작업을 하나의 단위로 완료합니다. 네트워크에서 응답이 유실돼도 다시 등록할 필요가 없고, 만료된 승인이나 폐기된 세션은 재시도로 되살릴 수 없도록 합니다.' },
      ],
      checks: [
        ['서로 다른 계정이 같은 기기 키를 요청', '경합을 처리하면서 같은 키가 두 계정에 소속되는 상태를 차단합니다.'],
        ['최초 응답 유실 후 같은 요청을 재전송', '요청에 연결된 재시도 응답으로 기존의 유효한 세션을 반환합니다.'],
        ['승인이 만료되거나 세션이 폐기된 상태', '유효하지 않은 재시도를 거부하고 등록 상태의 일관성을 유지합니다.'],
      ],
      scope: '확인한 PostgreSQL 통합 테스트는 등록 경합, 재시도, 만료 시 정리와 세션 무효화를 다룹니다. 아래의 전체 테스트 수에는 다른 백엔드 서비스 검증도 포함됩니다.',
    },
  },
  {
    project: 'whiskory',
    en: {
      invariant: 'A native client can reach the intended staging APIs without gaining access to unrelated web routes or bypassing an endpoint’s own authorization.',
      steps: [
        { title: 'Separate the mobile staging entry point', detail: 'Keep the existing browser-protected web project and configure a dedicated mobile staging project. The native client uses that API origin instead of depending on an interactive browser login.' },
        { title: 'Validate the environment as one configuration', detail: 'Check deployment mode, Vercel project identity, allowed origins, and Firebase project together. Conflicting values stop the request rather than allowing a partly configured environment to use the wrong resources.' },
        { title: 'Allow only the required routes', detail: 'Permit health, membership, and selected authentication endpoints. Requests outside the allowlist receive 404, including unrelated pages that the native app does not need.' },
        { title: 'Apply authorization at the endpoint', detail: 'Forward an allowed request into the existing handler, where authentication and authorization still apply. Route reachability and permission to read or change data remain separate decisions.' },
      ],
      checks: [
        ['A native request targets an allowed API', 'The route reaches its handler without the web project’s interactive login flow.'],
        ['A request targets a page outside the allowlist', 'Return 404 rather than exposing the surrounding web application.'],
        ['Deployment or Firebase project settings conflict', 'Fail closed instead of using a mixed staging/production configuration.'],
      ],
      scope: 'Fifteen HTTP boundary checks ran against a compiled local server. Android execution was recorded; deployed staging, real provider sign-in, and iOS validation were still pending at this checkpoint.',
    },
    ko: {
      invariant: '네이티브 앱은 필요한 스테이징 API에 연결하되, 관계없는 웹 경로나 API 자체의 권한 검사를 우회할 수 없어야 합니다.',
      steps: [
        { title: '모바일 스테이징 진입점 분리', detail: '브라우저 로그인으로 보호된 웹 프로젝트를 유지하고 모바일 스테이징을 별도로 구성합니다. 네이티브 앱은 대화형 브라우저 로그인에 의존하지 않는 API 주소를 사용합니다.' },
        { title: '환경 설정을 한 묶음으로 검증', detail: '배포 모드, Vercel 프로젝트 식별, 허용 주소와 Firebase 프로젝트를 함께 검사합니다. 값이 충돌하면 요청을 중단해 불완전한 설정이 잘못된 환경의 자원에 연결되지 않게 합니다.' },
        { title: '필요한 경로만 통과', detail: '상태 확인, 멤버십, 일부 인증 API만 허용합니다. 네이티브 앱에 필요 없는 페이지를 포함해 허용 목록 밖의 요청에는 404를 반환합니다.' },
        { title: 'API 안에서 권한 재검사', detail: '허용된 요청은 기존 핸들러로 전달하고 인증·인가 검사를 그대로 적용합니다. 경로에 연결되는 것과 데이터를 읽거나 바꿀 권한을 별도로 판단합니다.' },
      ],
      checks: [
        ['네이티브 앱이 허용된 API에 요청', '웹 프로젝트의 대화형 로그인 없이 해당 핸들러까지 연결합니다.'],
        ['허용 목록 밖의 페이지에 요청', '주변 웹 애플리케이션을 노출하는 대신 404를 반환합니다.'],
        ['배포 또는 Firebase 프로젝트 설정 불일치', '스테이징과 운영 설정이 섞인 상태로 진행하지 않고 차단합니다.'],
      ],
      scope: '컴파일된 로컬 서버에서 HTTP 경계 검사 15개를 실행했습니다. Android 실행 기록이 있으며, 해당 체크포인트에서는 스테이징 배포·실제 공급자 로그인·iOS 검증이 남아 있었습니다.',
    },
  },
  {
    project: 'resol-routine',
    en: {
      invariant: 'A retried study event preserves the first accepted answers, remains isolated to its student and device, and triggers aggregation only after a successful commit.',
      steps: [
        { title: 'Validate the version 2 quiz contract', detail: 'For version 2 vocabulary-completion events, validate the full answered-item list, unique item IDs, and consistency between totals, correct counts, and incorrect-item evidence. Version 1 retains its separate contract.' },
        { title: 'Keep retries within their account and device', detail: 'Use the database uniqueness boundary (student_id, device_id, idempotency_key). A replay cannot overwrite the original payload; another student or device can submit its own event with the same key.' },
        { title: 'Commit before requesting aggregation', detail: 'Persist the accepted event and dispatch aggregation only after the transaction commits. If the transaction rolls back, there must be no aggregation job for an event that does not exist.' },
        { title: 'Restore evidence and authorize reports', detail: 'Synchronization restores quiz answers and personal-word changes. Parent reports separately require the authenticated parent’s active child relationship and the CHILD_REPORTS entitlement.' },
      ],
      checks: [
        ['The same device repeats an event with changed answers', 'Keep the original accepted answers rather than replacing the learning evidence.'],
        ['A different student or device uses the same event key', 'Treat it in its own scope instead of suppressing a legitimate submission.'],
        ['The database transaction is forced to roll back', 'Do not dispatch aggregation for the uncommitted event.'],
      ],
      scope: 'Repository tests cover these replay and rollback cases. Recorded local HTTP checks also inspect answer restoration and report totals. The local queue was in memory; distributed queue behavior was not established.',
    },
    ko: {
      invariant: '재전송한 학습 이벤트는 최초 답안을 유지하고 학생·기기별로 분리돼야 합니다. 집계는 저장이 성공적으로 커밋된 뒤에만 시작해야 합니다.',
      steps: [
        { title: '버전 2 퀴즈 계약 검증', detail: '버전 2 단어 퀴즈 완료 이벤트에서 응답한 전체 문항 목록, 식별자 중복과 전체·정답 수 및 오답 기록의 일치 여부를 검사합니다. 버전 1의 계약은 별도로 유지합니다.' },
        { title: '학생·기기별로 재전송 구분', detail: 'DB에서 (student_id, device_id, idempotency_key) 조합을 고유하게 유지합니다. 재전송은 최초 내용을 덮어쓰지 않으며, 다른 학생이나 기기는 같은 키로 자신의 이벤트를 제출할 수 있습니다.' },
        { title: '커밋 이후에만 집계 요청', detail: '이벤트를 저장하고 트랜잭션 커밋 이후에 집계를 요청합니다. 롤백됐다면 존재하지 않는 이벤트를 집계하는 작업도 시작하지 않아야 합니다.' },
        { title: '답안 복원과 리포트 접근 제어', detail: '동기화로 퀴즈 답안과 개인 단어 변경을 복원합니다. 학부모 리포트는 별도로 부모 인증, 활성 자녀 연결과 CHILD_REPORTS 기능 권한을 모두 검사합니다.' },
      ],
      checks: [
        ['같은 기기가 답안을 바꿔 동일 이벤트 재전송', '학습 근거가 교체되지 않도록 최초에 수락한 답안을 유지합니다.'],
        ['다른 학생이나 기기가 같은 이벤트 키 사용', '별개의 범위로 처리해 정상 제출을 중복으로 누락하지 않습니다.'],
        ['DB 트랜잭션을 강제로 롤백', '커밋되지 않은 이벤트의 집계를 요청하지 않습니다.'],
      ],
      scope: '저장소 테스트로 재전송과 롤백 조건을 검사하며, 로컬 HTTP 기록은 답안 복원과 리포트 집계도 확인합니다. 로컬 큐는 메모리 기반이었으므로 분산 큐의 동작까지 검증한 결과는 아닙니다.',
    },
  },
  {
    project: 'quant-research',
    en: {
      invariant: 'A test result must exercise the actual validation path and fail when a targeted safeguard is deliberately broken.',
      steps: [
        { title: 'Trace what the old runner executed', detail: 'Review the runner behind the 5,000-pass report. It did not call the validators it claimed to exercise, so its counter could rise without testing the relevant behavior.' },
        { title: 'Exercise the public API and CLI', detail: 'Run the real validation entry points, including cases that read actual files. This ties the result to executable input handling rather than a success counter detached from the implementation.' },
        { title: 'Establish a passing baseline', detail: 'Run the repaired suite against the unchanged implementation before injecting defects. A baseline failure cannot be counted as evidence that a mutation was detected.' },
        { title: 'Challenge the safeguards', detail: 'Introduce nine defined mutations into protection logic and check that the corresponding tests fail. Record both the baseline and mutation outcomes so the checks can be distinguished.' },
      ],
      checks: [
        ['The normal implementation runs through API and CLI tests', 'The archived Linux suite passes 79 tests without skips, including two real-file cases.'],
        ['A defined defect is injected into a safeguard', 'The relevant tests fail; all nine recorded mutations were detected.'],
        ['Validation receives real files', 'Run the two recorded file-based cases through the actual validation path without skipping them.'],
      ],
      scope: 'These are archived Linux verification results from the research repair. Mac verification was incomplete, and no trading performance or backtest result is established by these checks.',
    },
    ko: {
      invariant: '검증 결과는 실제 데이터 검사 경로를 실행한 것이어야 하며, 특정 보호 로직을 의도적으로 망가뜨리면 테스트가 실패해야 합니다.',
      steps: [
        { title: '기존 실행기가 무엇을 호출하는지 추적', detail: '5,000회 통과 보고를 만든 실행기를 확인했습니다. 대상 검증 함수를 호출하지 않아 실제 동작을 검사하지 않고도 통과 횟수가 증가할 수 있었습니다.' },
        { title: '실제 API와 CLI 진입점 실행', detail: '실제 파일을 읽는 사례를 포함해 공개 API와 CLI의 검증 진입점을 실행합니다. 구현과 분리된 성공 카운터 대신 실행 가능한 입력 처리에 결과를 연결했습니다.' },
        { title: '정상 코드의 통과 여부 먼저 확인', detail: '결함을 주입하기 전에 수정하지 않은 구현에서 개선된 테스트가 통과하는지 검사합니다. 원래부터 실패하던 테스트를 결함 탐지 근거로 세지 않기 위한 단계입니다.' },
        { title: '보호 로직에 결함을 넣어 탐지 확인', detail: '정의한 변이 9개를 보호 로직에 적용하고 해당 테스트가 실패하는지 검사합니다. 정상 코드와 변이 코드의 결과를 구분해 기록했습니다.' },
      ],
      checks: [
        ['정상 구현을 API·CLI 테스트로 실행', '보관된 Linux 결과에서 실제 파일 사례 2개를 포함한 79개 테스트가 생략 없이 통과했습니다.'],
        ['보호 로직에 정의한 결함 주입', '관련 테스트가 실패해야 하며, 기록된 변이 9개를 모두 탐지했습니다.'],
        ['검증 경로에 실제 파일 입력', '기록된 파일 기반 사례 2개를 생략하지 않고 실제 검사 경로로 실행합니다.'],
      ],
      scope: '연구 도구 개선 당시 보관한 Linux 실행 기록입니다. Mac 검증은 미완료였으며 이 검사로 투자 성과나 백테스트 결과를 입증하지는 않습니다.',
    },
  },
];
