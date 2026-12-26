// Keep the measurement and its scope together wherever the case is introduced.
export const highlights = [
  {
    slug: 'pack-job', anchor: 'packet-budget', date: '2026-12-20',
    en: {
      label: 'Met the 1,024-byte packet limit',
      metric: '1,128 → 1,024 B',
      decision: 'I used 22 bits to store the dirt levels of five tiles. That lets one packet carry the state of up to 1,392 tiles and four players. I generated maps from 128 seeds and tested the largest one locally.',
      action: 'Compare packet sizes',
    },
    ko: {
      label: '4인 패킷 용량 한도 충족',
      metric: '1,128 → 1,024 B',
      decision: '바닥 다섯 칸의 오염도를 22비트로 묶어 최대 1,392칸과 네 명의 상태를 한 패킷에 담았습니다. 시드 128개로 만든 맵 중 가장 큰 맵에서 모든 칸의 오염도가 복원되는지 로컬 테스트로 확인했습니다.',
      action: '패킷 크기 비교',
    },
  },
  {
    slug: 'forma', anchor: 'encoding', date: '2026-12-21',
    en: {
      label: 'Peak memory in 4K encoding',
      metric: '369.5 → 344.8 MiB',
      decision: 'I limited decoding and filtering to one thread each for two-pass MP4 encoding. On a Mac with Apple silicon, median peak memory use fell by 6.7% for 4K video (three runs per setting). The output files matched byte for byte.',
      action: 'See the benchmark',
    },
    ko: {
      label: '4K 인코딩 시 최대 메모리',
      metric: '369.5 → 344.8 MiB',
      decision: 'MP4 2패스 인코딩에서 디코딩과 필터링에 스레드를 하나씩 배정했습니다. Mac에서 4K 영상을 설정별로 3회씩 변환한 결과, 최대 메모리 사용량의 중앙값이 6.7% 줄었습니다. 출력 파일은 바이트 단위까지 같았습니다.',
      action: '측정 조건과 결과',
    },
  },
  {
    slug: 'placia', anchor: 'retries', date: '2026-09-06',
    en: {
      label: 'Concurrent sign-in requests',
      metric: '12 requests → 1 session',
      decision: 'I used a single PostgreSQL transaction to create an account, approve the device, and start a session. In an integration test, I sent 12 identical requests at once and got the same session back every time.',
      action: 'See the retry test',
    },
    ko: {
      label: '동일한 로그인 요청 동시 처리',
      metric: '요청 12건 → 세션 1개',
      decision: '계정 생성과 기기 승인, 세션 발급을 하나의 PostgreSQL 트랜잭션으로 묶었습니다. 통합 테스트에서 같은 로그인 요청 12건을 동시에 보냈을 때 모두 같은 세션을 받았습니다.',
      action: '재시도 테스트 보기',
    },
  },
];
