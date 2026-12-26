// Keep the measurement and its scope together wherever the case is introduced.
export const highlights = [
  {
    slug: 'pack-job', anchor: 'packet-budget', date: '2026-12-20',
    en: {
      label: 'Met the 1,024-byte packet limit',
      metric: '1,128 → 1,024 B',
      decision: 'If a player misses an update, the next packet brings the whole floor back in sync. I encoded the dirt levels of five tiles in 22 bits, so one packet covers up to 1,392 tiles and four players. I generated maps from 128 seeds and tested the largest one locally.',
      action: 'Compare packet sizes',
    },
    ko: {
      label: '4인 패킷 용량 한도 충족',
      metric: '1,128 → 1,024 B',
      decision: '업데이트를 놓쳐도 다음 패킷을 받으면 동료가 지운 얼룩이 내 화면에서도 사라집니다. 다섯 칸의 오염도를 22비트에 담아 최대 1,392칸과 네 명의 상태를 한 번에 보냅니다. 시드 128개로 만든 맵 중 가장 큰 맵을 골라 로컬에서 모든 칸의 오염도가 복원되는지 확인했습니다.',
      action: '패킷 크기 비교',
    },
  },
  {
    slug: 'forma', anchor: 'encoding', date: '2026-12-21',
    en: {
      label: 'Peak memory in 4K encoding',
      metric: '369.5 → 344.8 MiB',
      decision: 'I reduced memory use by limiting decoding and filtering to one thread each during two-pass MP4 encoding. The 4K files matched byte for byte. On a Mac with Apple silicon, median peak memory use fell by 6.7% across three runs per setting.',
      action: 'See the benchmark',
    },
    ko: {
      label: '4K 인코딩 시 최대 메모리',
      metric: '369.5 → 344.8 MiB',
      decision: '4K 영상을 MP4로 변환할 때 쓰는 메모리를 줄였습니다. 2패스 인코딩에서 디코딩과 필터링에 스레드를 하나씩 배정해도 출력 파일은 바이트 단위까지 같았습니다. Apple Silicon Mac에서 설정별로 3회씩 측정한 결과, 최대 메모리 사용량의 중앙값이 6.7% 줄었습니다.',
      action: '측정 조건과 결과',
    },
  },
  {
    slug: 'placia', anchor: 'retries', date: '2026-09-06',
    en: {
      label: 'Concurrent sign-in requests',
      metric: '12 requests → 1 session',
      decision: 'If a sign-in response gets lost, the app can retry without creating a second session. I used one PostgreSQL transaction to create the account, approve the device, and start the session. In an integration test, 12 identical requests sent at once returned the same session.',
      action: 'See the retry test',
    },
    ko: {
      label: '동일한 로그인 요청 동시 처리',
      metric: '요청 12건 → 세션 1개',
      decision: '로그인 응답이 오지 않아 같은 요청을 다시 보내도 세션이 중복되지 않습니다. 계정 생성과 기기 승인, 세션 발급을 하나의 PostgreSQL 트랜잭션으로 묶었습니다. 통합 테스트에서 같은 로그인 요청 12건을 동시에 보내 모두 같은 세션을 돌려받았습니다.',
      action: '재시도 테스트 보기',
    },
  },
];
