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
    slug: 'forma', anchor: 'verification', date: '2026-12-27',
    en: {
      label: '96 JPEGs to PNG on an M4 Mac',
      metric: '4.66 → 1.80 s',
      preview: 'The median time to convert 96 images fell by 61.5%. The PNGs matched byte for byte. All 36 MP4s met their size limits.',
      decision: 'Formelt converts up to three small images at once, depending on available CPU cores and memory. It shows prompts and saves files in the original order, even if a later image finishes first.',
      action: 'See the benchmarks',
    },
    ko: {
      label: 'M4 Mac에서 JPG 96장을 PNG로 변환',
      metric: '4.66초 → 1.80초',
      preview: '사진 96장 변환 시간의 중앙값을 61.5% 줄였습니다. PNG는 바이트 단위로 일치했고 MP4 36개 모두 용량 제한을 지켰습니다.',
      decision: 'CPU 코어 수와 메모리 여유에 따라 작은 사진을 최대 세 장까지 동시에 변환합니다. 뒤에 있는 사진이 먼저 끝나도 확인 창은 목록 순서대로 띄우고, 같은 순서로 저장합니다.',
      action: '성능 측정 결과',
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
    description: 'On an M4 Mac, Formelt took 1.80 seconds to check and convert 96 JPEGs to PNG, down from 4.66. All 36 MP4 exports met their size limits in a separate test.',
    method: 'I kept the encoder settings fixed and limited decoding and filtering to one thread each in both passes. I alternated between the two configurations on the same synthetic clips.',
    result: 'Peak memory use fell by 6.7%',
    comparison: 'Over three runs per setting, median peak memory fell from 369.5 to 344.8 MiB, a drop of 24.7 MiB. I compared the output files byte for byte at both 1080p and 4K. They matched at each resolution.',
    limits: 'I measured FFmpeg alone, excluding the app window and Rust worker. Encoding times varied too much to show a consistent speedup.',
  },
  ko: {
    description: 'M4 Mac에서 Formelt로 JPG 96장을 검사하고 PNG로 변환하는 시간이 4.66초에서 1.80초로 줄었습니다. 별도로 변환한 MP4 파일 36개도 모두 용량 제한을 지켰습니다.',
    method: '인코더 설정은 유지하고 두 패스 모두 디코딩과 필터링에 쓰는 스레드를 각각 두 개에서 하나로 줄였습니다. 두 설정으로 같은 합성 영상을 번갈아 변환했습니다.',
    result: '최대 메모리 사용량 6.7% 감소',
    comparison: '설정별로 3회씩 측정한 결과, 중앙값이 369.5 MiB에서 344.8 MiB로 24.7 MiB 줄었습니다. 1080p와 4K 모두 설정 변경 전후의 출력 파일이 바이트 단위까지 같았습니다.',
    limits: 'FFmpeg가 사용한 메모리만 측정했습니다. 앱 화면과 Rust 변환 프로세스는 제외했습니다. 인코딩 시간은 편차가 커서 속도 개선 여부를 판단하기 어려웠습니다.',
  },
};
