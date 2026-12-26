// Keep the measurement and its scope together wherever the case is introduced.
export const highlights = [
  {
    slug: 'pack-job', anchor: 'packet-budget', date: '2026-12-20',
    en: {
      label: '4-player packet at the tile limit',
      metric: '1,128 → 1,024 B',
      decision: 'I packed five tiles into 22 bits. At the 1,392-tile limit, one update fits the entire floor and four players. I tested the largest map from 128 seeds locally.',
      action: 'Compare packet sizes',
    },
    ko: {
      label: '최대 맵 기준 4인 패킷 설계',
      metric: '1,128 → 1,024 B',
      decision: '다섯 칸을 22비트로 묶어 최대 1,392칸과 네 명의 상태를 한 패킷에 담았습니다. 시드 128개 중 가장 큰 맵으로 직렬화와 복원을 확인했습니다.',
      action: '패킷 크기 비교',
    },
  },
  {
    slug: 'forma', anchor: 'encoding', date: '2026-12-21',
    en: {
      label: '4K encoder peak RSS · Mac median',
      metric: '369.5 → 344.8 MiB',
      decision: 'To keep fewer 4K frames in memory, I limited decoding and filtering to one thread each during two-pass MP4 encoding. The test files stayed byte-for-byte identical across both settings.',
      action: 'See the benchmark',
    },
    ko: {
      label: '4K 인코더 최대 메모리 · Mac 중앙값',
      metric: '369.5 → 344.8 MiB',
      decision: '4K 프레임이 메모리에 쌓이는 걸 줄이려고 MP4 2패스 변환에서 디코딩과 필터링에 각각 스레드 하나만 배정했습니다. 테스트 영상의 변환 결과는 바이트 단위까지 같았습니다.',
      action: '측정 조건과 결과',
    },
  },
  {
    slug: 'placia', anchor: 'retries', date: '2026-09-06',
    en: {
      label: 'Concurrent sign-in test · PostgreSQL',
      metric: '12 requests → 1 session',
      decision: 'I committed the account, device approval, and session together. In the integration test, all 12 identical requests returned the same response.',
      action: 'Inspect the retry test',
    },
    ko: {
      label: '동시 로그인 테스트 · PostgreSQL',
      metric: '요청 12건 → 세션 1개',
      decision: '계정 생성과 기기 승인, 세션 발급을 한 트랜잭션으로 묶었습니다. 통합 테스트에서 같은 요청 12건을 동시에 보내 응답이 모두 일치하는지 확인했습니다.',
      action: '재시도 테스트 보기',
    },
  },
];
