// Keep the measurement and its scope together wherever the case is introduced.
export const highlights = [
  {
    slug: 'pack-job', anchor: 'packet-budget', date: '2026-12-20',
    en: {
      label: '4-player update · 1,392 tiles',
      metric: '1,128 → 1,024 B',
      decision: 'I packed five tiles’ dirt levels into 22 bits. One update can cover 1,392 tiles and four players. I tested the largest map from 128 seeds locally.',
      action: 'Compare packet sizes',
    },
    ko: {
      label: '4인 패킷 크기 · 최대 1,392칸',
      metric: '1,128 → 1,024 B',
      decision: '다섯 칸의 오염도를 22비트로 묶어 최대 1,392칸과 4명의 상태를 한 패킷에 담았습니다. 시드 128개로 만든 맵 중 가장 큰 맵에서 복원을 확인했습니다.',
      action: '패킷 크기 비교',
    },
  },
  {
    slug: 'forma', anchor: 'encoding', date: '2026-12-21',
    en: {
      label: 'Peak memory in 4K encoding',
      metric: '369.5 → 344.8 MiB',
      decision: 'I limited decoding and filtering to one thread each for two-pass MP4 encoding. On a Mac, median peak memory fell across three runs per setting. Output files matched byte for byte.',
      action: 'See the benchmark',
    },
    ko: {
      label: '4K 인코딩 시 최대 메모리',
      metric: '369.5 → 344.8 MiB',
      decision: 'MP4 2패스 인코딩에서 디코딩과 필터링에 스레드를 하나씩 배정했습니다. Mac에서 설정별로 3회씩 측정하니 최대 메모리의 중앙값은 줄었고 출력 파일은 바이트 단위까지 같았습니다.',
      action: '측정 조건과 결과',
    },
  },
  {
    slug: 'placia', anchor: 'retries', date: '2026-09-06',
    en: {
      label: 'Simultaneous sign-in retries',
      metric: '12 requests → 1 session',
      decision: 'I used one PostgreSQL transaction to create an account, approve the device, and start a session. All 12 requests returned the same response in the integration test.',
      action: 'See the retry test',
    },
    ko: {
      label: '동일한 로그인 요청을 동시에 처리',
      metric: '요청 12건 → 세션 1개',
      decision: '계정 생성과 기기 승인, 세션 발급을 하나의 PostgreSQL 트랜잭션으로 묶었습니다. 통합 테스트에서 같은 요청 12건의 응답이 모두 일치했습니다.',
      action: '재시도 테스트 보기',
    },
  },
];
