// Keep the measurement and its scope together wherever the case is introduced.
export const highlights = [
  {
    slug: 'pack-job', anchor: 'packet-budget', date: '2026-12-20',
    en: {
      label: 'Max 4-player packet\u00a0size\u00a0(calculated)',
      metric: '1,128 → 1,024 B',
      preview: 'If you miss an update, the next packet shows you what your teammates have cleaned. It carries the state of all four players and up to 1,392 floor tiles.',
      decision: 'I send the full state of the floor in each packet so players can catch up as soon as they rejoin. Encoding the dirt levels of five tiles in 22 bits instead of 25 cuts the calculated maximum packet size by 104 bytes.',
      action: 'Compare packet sizes',
    },
    ko: {
      label: '4인 기준 최대 패킷 크기(계산값)',
      metric: '1,128 → 1,024 B',
      preview: '업데이트를 놓쳐도 다음 패킷을 받으면 동료가 지운 얼룩이 내 화면에서도 사라집니다. 네 명의 상태와 최대 1,392칸의 오염도를 패킷 하나에 담았습니다.',
      decision: '재접속한 플레이어가 한 번에 바닥 상태를 복원할 수 있도록 매번 모든 칸의 오염도를 보냅니다. 다섯 칸의 오염도를 25비트 대신 22비트에 담으면 계산상 최대 패킷 크기가 104바이트 줄어듭니다.',
      action: '패킷 크기 비교',
    },
  },
  {
    slug: 'forma', anchor: 'verification', date: '2026-12-26',
    en: {
      label: 'Peak memory for 4K encoding',
      metric: '369.5 → 344.8 MiB',
      preview: 'In 4K tests, FFmpeg’s median peak memory use fell by 6.7%. The MP4s matched byte for byte. In a separate test, all 36 MP4s stayed under their size limits.',
      decision: 'I kept the encoder settings fixed and limited decoding and filtering to one thread each in both passes. For files with a size limit, I reserve space for audio before calculating the video bitrate.',
      action: 'See the MP4 tests',
    },
    ko: {
      label: '4K 영상 변환 시 최대 메모리 사용량',
      metric: '369.5 → 344.8 MiB',
      preview: '4K MP4 변환 시 FFmpeg의 최대 메모리 사용량 중앙값이 6.7% 줄었고, 출력 파일은 바이트 단위까지 같았습니다. 별도 테스트 36회 모두 용량 제한을 지켰습니다.',
      decision: '인코더 설정은 유지하고 두 패스 모두 디코딩과 필터링에 스레드를 하나씩만 할당했습니다. 파일 용량에 상한을 두면 오디오에 필요한 공간을 먼저 확보한 뒤 영상 비트레이트를 계산합니다.',
      action: 'MP4 테스트 결과',
    },
  },
  {
    slug: 'placia', anchor: 'retries', date: '2026-09-06',
    en: {
      label: 'Simultaneous sign-in retries',
      metric: '12 requests → 1 session',
      preview: 'If a sign-in response gets lost, the app can safely retry. In my integration test, 12 identical requests sent at once returned the same session.',
      decision: 'If the same device retries while the session is valid, the server can return the original response. I store an encrypted copy in the same PostgreSQL transaction that creates the account, approves the device, and starts the session.',
      action: 'See the retry test',
    },
    ko: {
      label: '중복 로그인 요청에도 세션은 하나만',
      metric: '요청 12건 → 세션 1개',
      preview: '로그인 응답이 오지 않아도 안전하게 재시도할 수 있습니다. 통합 테스트에서 같은 요청 12건을 동시에 보냈을 때 세션은 하나만 발급됐습니다.',
      decision: '같은 기기에서 재시도할 때 세션이 유효하면 원래 응답을 돌려줍니다. 이를 위해 계정과 기기 승인 정보, 세션, 암호화한 응답을 하나의 PostgreSQL 트랜잭션으로 저장합니다.',
      action: '재시도 테스트 보기',
    },
  },
];

export const encodingStudy = {
  en: {
    description: 'Formelt converts files locally. I converted six synthetic clips to MP4 on an M4 Mac. All 36 exports stayed under their size limits. See the results for each run.',
    method: 'I compared two thread counts for decoding and filtering, alternating between them on the same synthetic clips. For each run, I recorded the higher of the two passes’ peak memory readings.',
    result: '24.7 MiB less peak memory for 4K video',
    comparison: 'Across three runs per setting, the median fell from 369.5 to 344.8 MiB. I compared the output files byte for byte at both 1080p and 4K. They matched at each resolution.',
    limits: 'I measured FFmpeg on a Mac with Apple silicon. The figures exclude the app window and Rust worker. A separate timing test on an M4 Mac showed too much variation to establish a speed difference.',
    memory: 'See memory measurements',
    timing: 'Compare encoding times',
  },
  ko: {
    description: 'Formelt는 파일을 내 컴퓨터에서 변환합니다. M4 Mac에서 합성 영상 6개를 MP4로 36회 변환해 모두 용량 제한을 지켰습니다. 각 회차의 측정값을 공개합니다.',
    method: '디코딩과 필터링에 쓰는 스레드 수만 바꿔 같은 합성 영상을 번갈아 변환했습니다. 매번 첫 번째 패스와 두 번째 패스에서 측정한 최대 메모리 사용량 중 더 큰 값을 기록했습니다.',
    result: '4K 영상 변환 시 최대 메모리 사용량 24.7 MiB 감소',
    comparison: '설정별로 3회씩 측정한 결과, 중앙값이 369.5 MiB에서 344.8 MiB로 줄었습니다. 1080p와 4K 모두 설정 변경 전후의 출력 파일이 바이트 단위까지 같았습니다.',
    limits: 'Apple Silicon Mac에서 FFmpeg가 사용한 메모리만 측정했습니다. 앱 화면과 Rust 작업자의 메모리 사용량은 제외했습니다. 별도로 진행한 M4 Mac 테스트에서는 실행 시간의 편차가 커서 속도 차이를 판단하기 어려웠습니다.',
    memory: '메모리 측정표 보기',
    timing: '인코딩 시간 비교',
  },
};
