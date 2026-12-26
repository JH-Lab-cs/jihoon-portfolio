export const capabilities = [
  { project: 'placia', anchor: 'session-rotation', en: { title: 'Managing sign-in sessions', detail: 'What happens when two requests use the same refresh token?' }, ko: { title: '로그인 세션 관리', detail: '이미 사용한 갱신 토큰이 다시 들어오면 어떻게 처리할까요?' } },
  { project: 'placia', anchor: 'implementation', en: { title: 'Transactions & concurrency', detail: 'How can 12 sign-in requests create just one session?' }, ko: { title: '트랜잭션과 동시성 제어', detail: '동시에 도착한 로그인 요청 12건에 세션을 하나만 발급하려면 어떻게 해야 할까요?' } },
  { project: 'resol-routine', anchor: 'report-authorization', en: { title: 'Authorization & data isolation', detail: 'How do I check which parents can see a student’s progress?' }, ko: { title: '인가와 데이터 접근 분리', detail: '학부모가 자녀의 학습 기록을 보려면 어떤 권한이 필요할까요?' } },
  { project: 'resol-routine', anchor: 'event-ingestion', en: { title: 'Idempotency & event processing', detail: 'What keeps a quiz submission from being counted twice?' }, ko: { title: '멱등성과 이벤트 처리', detail: '퀴즈 답안을 여러 번 보내도 한 번만 집계하려면 어떻게 해야 할까요?' } },
  { project: 'whiskory', anchor: 'recommendation-quota', en: { title: 'API usage limits', detail: 'Can three requests at once get past a daily limit of two?' }, ko: { title: 'API 사용량 제한', detail: '하루 두 번만 추천을 받을 수 있는데 세 번을 동시에 요청하면 어떻게 될까요?' } },
  { project: 'quant-research', anchor: 'implementation', en: { title: 'Validation & test reliability', detail: 'Would the tests fail if I broke a validation rule?' }, ko: { title: '입력 검증과 테스트 신뢰성', detail: '검증 규칙을 일부러 망가뜨리면 테스트가 이를 찾아낼까요?' } },
];

export const investigations = [
  {
    "project": "pack-job",
    "id": "mimic-cargo",
    "en": {
      "title": "What if a teammate blocks the drop spot?",
      "scenario": "A guest’s mimic swallows a piece of loot. Just as the guest tries to drop it, a teammate steps in the way. If the host removed the loot first, it would have to undo the failed drop.",
      "solution": "I check the proposed spot before changing ownership. If it is occupied, the same item stays in the mimic. If the spot is clear, the original item returns to the floor and another player can sell it.",
      "check": "In a test with a host and a guest, I interrupted a pickup, retried it, and tried dropping the item in both blocked and open spots. Only the seller got paid, and only once."
    },
    "ko": {
      "title": "미믹이 뱉을 자리를 동료가 막았다면?",
      "scenario": "게스트가 귀중품을 삼킨 뒤 내려놓으려는 순간 동료가 앞을 가로막습니다. 먼저 보관함에서 꺼내면 배치 실패 시 원래 상태까지 되돌려야 합니다.",
      "solution": "호스트가 물건을 놓을 공간부터 확인합니다. 자리가 막히면 원래 물건을 미믹 안에 그대로 둡니다. 빈 곳에 내려놓은 뒤에는 다른 플레이어가 집어 팔 수 있습니다.",
      "check": "호스트와 게스트가 삼키는 도중 조준을 끊고 다시 시도한 뒤, 막힌 곳과 빈 곳에 차례로 내려놓습니다. 판매한 사람만 한 번 정산받고 최초 수집자에게 중복 지급되지 않는지 확인했습니다."
    }
  },
  {
    "project": "pack-job",
    "id": "voice-doors",
    "en": {
      "title": "How a closed door changes voice chat",
      "scenario": "A player in the next room can be closer than someone down an open hallway. A distance check alone would make the player behind the wall sound clearer.",
      "solution": "The host checks whether sound can travel directly, reach a player through an open doorway, or has to pass through a wall. Doorway positions move and rotate with the room.",
      "check": "In a local multiplayer test, a nearby synthetic voice went from 50% volume to 100% when the door opened and back to 50% when it closed. I checked 200 entrances across 84 test room layouts. I haven’t tested live microphones yet."
    },
    "ko": {
      "title": "거리는 같은데 문을 열면 왜 더 잘 들릴까?",
      "scenario": "옆방의 동료가 열린 복도 끝의 동료보다 가까울 때가 있습니다. 거리만으로 계산하면 벽 뒤의 목소리가 오히려 더 또렷해집니다.",
      "solution": "호스트가 현재 맵의 방과 출입구를 바탕으로 직선 경로, 열린 문을 통한 우회, 벽을 가로지르는 경로를 구분합니다. 출입구는 방 안의 좌표로 기록해 방이 회전하거나 이동해도 따라가게 했습니다.",
      "check": "로컬 멀티플레이에서 문을 닫고 열고 다시 닫자 합성 음성의 근거리 음량이 50% → 100% → 50%로 바뀌었습니다. 검수용 방 84종의 출입구 200곳을 대조했습니다. 실제 마이크 청취는 별도 검증 대상입니다."
    }
  },
  {
    "project": "pack-job",
    "id": "crew-bucket",
    "en": {
      "title": "Who gets the bucket if its carrier falls?",
      "scenario": "If a player dies or gets into a mimic while carrying the shared bucket, everyone else might still see them holding it.",
      "solution": "I clear the bucket’s owner before looking for a safe place to put it. The crew keeps receiving updates even if every spot is taken. The bucket returns as soon as a spot opens.",
      "check": "I tested what happens when the carrier dies with every return spot blocked. I also replayed 1,728 contracts before and after the refactor, starting with the same dirt levels and comparing cleaning, sales, purchases, and payouts."
    },
    "ko": {
      "title": "물통을 들고 있던 동료가 쓰러지면",
      "scenario": "공용 물통을 든 동료가 죽거나 미믹에 타면 더 이상 움직일 수 없는 사람이 물통을 계속 들고 있는 상태가 남을 수 있습니다.",
      "solution": "먼저 운반 상태를 풀고 안전하게 돌려놓을 곳을 찾습니다. 반환 지점이 모두 막혀도 동료에게 현재 상태를 보낼 수 있고 자리가 생기면 물통을 복구합니다.",
      "check": "모든 반환 지점을 막고 운반자가 사망하는 조건을 PlayMode에서 확인했습니다. 별도로 리팩터링 전후에 같은 초기 오염으로 계약 1,728건을 진행해 청소·판매·구매·정산 결과를 대조했습니다."
    }
  },
  {
    "project": "folder-preview",
    "id": "large-directories",
    "en": {
      "title": "Keeping the last row visible",
      "scenario": "A folder with thousands of items can lose the selected row when a window shrinks.",
      "solution": "I cap the listing at 10,000 entries. The view calculates a visible range from the window height and adjusts the scroll offset to keep the selection in view.",
      "check": "A synthetic folder had 10,005 entries. I checked the 10,000-entry limit, selected the last row and resized the viewer to 530 × 360. The selection remained visible."
    },
    "ko": {
      "title": "창을 줄여도 마지막 선택을 놓치지 않도록",
      "scenario": "수천 개의 항목이 있는 폴더에서 맨 아래까지 이동한 뒤 창을 줄이면 선택한 행이 화면 밖으로 밀릴 수 있습니다.",
      "solution": "목록에 표시하는 항목은 10,000개로 제한했습니다. 창 높이에 따라 보이는 범위를 다시 계산하고 선택한 행이 그 안에 들도록 스크롤 위치를 맞춥니다.",
      "check": "항목 10,005개가 든 합성 폴더에서 10,000개 제한을 확인했습니다. 마지막 행을 선택하고 창을 530 × 360으로 줄여도 선택 위치가 유지됐습니다."
    }
  },
  {
    project: 'placia', id: 'session-rotation',
    en: {
      title: 'What if a refresh token is used twice?',
      scenario: 'If someone reuses an old refresh token, the server needs to invalidate the newer sessions derived from it, too.',
      solution: 'I store separate token digests for each purpose and rotate refresh tokens in a PostgreSQL transaction. Reusing a token revokes its entire session family. I acquire locks in a fixed order and check the database clock in case a token expires while a request waits.',
      check: 'I tested 12 simultaneous refreshes, revocation of linked sessions, isolation of unrelated sessions, and absolute expiration in PostgreSQL. This strict policy can also end a session if two legitimate refresh requests overlap.',
    },
    ko: {
      title: '이미 쓴 갱신 토큰이 다시 들어오면',
      scenario: '이전에 쓴 갱신 토큰이 다시 들어오면 그 토큰으로 연장한 세션도 더는 쓸 수 없어야 합니다.',
      solution: '토큰은 용도별로 해시값을 저장하고 PostgreSQL 트랜잭션 안에서 교체합니다. 이미 쓴 토큰이 다시 들어오면 연결된 세션을 모두 폐기합니다. 잠금 순서를 고정하고 대기 중 만료 여부는 데이터베이스 시각을 기준으로 확인합니다.',
      check: 'PostgreSQL 통합 테스트는 동시 갱신 12건, 후속 세션 폐기, 다른 세션과의 분리, 최대 수명을 검증합니다. 재사용을 엄격히 거부하므로 정상 갱신 요청이 겹쳐도 해당 세션이 종료될 수 있습니다.',
    },
  },
  {
    project: 'placia', id: 'encrypted-retry',
    en: {
      title: 'When can a retry recover an approved session?',
      scenario: 'A retry could return credentials from a different stage of approval or bring back a revoked session.',
      solution: 'I encrypt each response with AES-256-GCM using a fresh nonce and bind it to the original request. Pending and approved requests have separate digests. Only an exact match to an approved request can recover a session that’s still valid.',
      check: 'I tested modified request data and ciphertext, 12 simultaneous retries, and attempts to restore a session after rotation, sign-out, revocation, or an account block. These tests cover server-side encryption. Production key management is still unverified.',
    },
    ko: {
      title: '재시도한 요청에 기존 세션을 돌려주는 조건',
      scenario: '재시도한 요청에 다른 승인 단계의 인증 정보를 돌려주거나 이미 폐기한 세션을 되살리면 안 됩니다.',
      solution: '매번 새로운 nonce를 사용하는 AES-256-GCM으로 응답을 암호화하고 요청과의 연결 정보도 인증합니다. 승인 전후 요청의 다이제스트를 구분하며, 동일한 승인 요청에만 유효한 기존 세션을 반환합니다.',
      check: '요청 연결 정보와 암호문 바이트의 변조, 승인 요청 12건의 동시 재시도, 토큰 교체·로그아웃·폐기·계정 차단 이후의 복원 거부를 검사합니다. 서버 측 암호화이며 운영 환경의 키 관리는 별도로 확인해야 합니다.',
    },
  },
  {
    project: 'placia', id: 'recovery-chain',
    en: {
      title: 'Verifying each recovery key change',
      scenario: 'If two requests try to replace a recovery key at once, only one can succeed. The old key must lose the ability to approve devices.',
      solution: 'I check the generation number, the previous recovery envelope’s hash, and the current root key’s signature. A single transaction replaces both the root key and the encrypted recovery envelope so only one update can succeed.',
      check: 'After registering and rotating a key, I simulated a lost device. The server rejected the old key and accepted the new one. I haven’t tested decryption on the client or recovery on a physical device.',
    },
    ko: {
      title: '복구 키를 바꿀 때 이전 서명까지 확인하기',
      scenario: '복구 키를 교체할 때는 유효한 다음 상태가 하나만 확정되고, 이전 키로 새 기기를 승인할 수 없어야 합니다.',
      solution: '세대가 정확히 하나 증가하는지, 직전 복구 자료의 해시와 현재 키의 서명이 일치하는지 확인합니다. 복구 키와 서버가 해독하지 않는 암호문 자료를 같은 트랜잭션에서 갱신해 상충하는 교체가 동시에 확정되지 않도록 합니다.',
      check: '서비스 통합 테스트에서 등록·교체 후 기기 분실을 모사하고, 이전 키의 승인은 거부하면서 현재 키로 새 기기를 승인합니다. 클라이언트 복호화와 실제 기기 복구는 이 서버 테스트의 범위 밖입니다.',
    },
  },
  {
    project: 'whiskory', id: 'recommendation-quota',
    en: {
      title: 'Counting simultaneous AI requests against one quota',
      scenario: 'What if three requests for a recommendation arrive at once, but the user has only two attempts per day?',
      solution: 'I reserve one attempt in a Firestore transaction. Once the app calls the provider, the attempt counts even if the call fails. If something goes wrong before the call, the app releases the reservation.',
      check: 'In staging, two requests succeeded and the third returned HTTP 429. The app counted two attempts and left no pending reservations. A regression test checks that the other AI feature’s usage stays intact.',
    },
    ko: {
      title: 'AI 요청이 몰려도 사용 한도를 지키려면',
      scenario: '추천 요청 세 건이 겹쳐도 하루 두 번의 시도 제한을 넘지 않고 미완료 예약이 남지 않아야 합니다.',
      solution: 'AI 공급자 호출 전에 Firestore 트랜잭션으로 사용량을 예약하고 완료 후 정산합니다. 공급자 호출 이후의 실패는 시도에 포함하며, 호출 전 실패에만 예약을 반환해 비용 계산 기준을 명확히 했습니다.',
      check: '기록된 스테이징 동시 요청에서는 두 건이 성공하고 한 건이 HTTP 429로 차단됐습니다. 사용량은 두 번, 남은 예약은 0개였으며 다른 AI 기능의 사용량을 보존하는 회귀 테스트도 있습니다.',
    },
  },
  {
    project: 'whiskory', id: 'privacy-consistency',
    en: {
      title: 'Rechecking sharing permissions before saving',
      scenario: 'The public page and the image report API read different copies of the same profile. A user could also make a photo private while someone was reporting it.',
      solution: 'I made both use the same user record and visibility checks. The transaction checks visibility again before saving a report, so it stops if the profile or bottle has become private.',
      check: 'I tested missing and outdated profile copies, private and deleted bottles, and a switch to private while submitting a report. Sending the same report twice still produced just one entry.',
    },
    ko: {
      title: '저장 직전에 공유 권한을 다시 확인하는 이유',
      scenario: '공개 화면과 이미지 신고 API가 서로 다른 프로필 자료를 참고했습니다. 최초 조회와 신고 저장 사이에 공개 설정이 바뀌는 상황도 처리해야 했습니다.',
      solution: '공개 화면과 신고 API가 같은 사용자 문서를 읽고 프로필과 위스키의 공개 여부도 같은 기준으로 판단하도록 했습니다. 신고 저장 트랜잭션 안에서도 조건을 다시 검사해, 처리 중 비공개로 전환되면 저장을 거부합니다.',
      check: '복제 프로필이 없거나 오래된 경우, 비공개·삭제된 위스키, 제출 도중 공개 철회를 회귀 테스트로 확인합니다. 같은 신고를 재전송해도 신고 수가 중복 증가하지 않는 동작을 유지했습니다.',
    },
  },
  {
    project: 'whiskory', id: 'moderation-resilience',
    en: {
      title: 'Reviewing photos when a bottle name is invalid',
      scenario: 'A malformed bottle name could interrupt the review queue or block action on an existing image report.',
      solution: 'For existing reports, I show a short fallback label and leave the stored name alone. The app still checks the owner, image, consent, and review status. New submissions still need a valid name.',
      check: 'Regression tests cover pagination past affected records, review and withdrawal of existing requests, and removal of reported images. Separate tests continue to reject malformed new publication requests.',
    },
    ko: {
      title: '표시할 값에 오류가 있어도 심사를 계속하려면',
      scenario: '위스키 이름 하나가 잘못 입력되면 심사 목록이 멈추거나 접수된 사진 신고를 처리할 수 없었습니다.',
      solution: '기존 요청에는 길이를 제한한 안전한 대체 이름을 표시하되 소유자, 이미지 식별, 동의와 심사 상태 검증을 유지합니다. 새 공개 요청에는 계속 유효한 이름을 요구하고, 저장된 원래 값은 변경하지 않습니다.',
      check: '문제가 있는 항목 이후의 페이지 조회, 기존 요청의 심사와 철회, 신고 이미지 제거를 회귀 테스트로 확인합니다. 잘못된 신규 공개 요청은 계속 거부하는지 별도로 검사합니다.',
    },
  },
  {
    project: 'resol-routine', id: 'event-ingestion',
    en: {
      title: 'Counting each study event once',
      scenario: 'When a device reconnects, resending a quiz could duplicate the result, overwrite earlier answers, or hide a valid submission from another device.',
      solution: 'I identify each submission by student, device, and event key. A retry leaves the original answers intact. The server updates the totals only after the transaction commits.',
      check: 'I tested key reuse across accounts and devices, changed answers, and batches of duplicates. I also forced a rollback and checked that it queued no work. The local tests used an in-memory queue.',
    },
    ko: {
      title: '재전송된 학습 기록을 한 번만 집계하기',
      scenario: '오프라인 재전송으로 학습 기록이 중복되거나 기존 답안이 바뀌고, 다른 기기의 정상 제출이 누락될 수 있습니다.',
      solution: '인증된 학생·기기·이벤트 키의 조합에 DB 고유 제약을 적용합니다. 재전송은 최초 내용을 덮어쓰지 않으며, 집계는 데이터베이스 트랜잭션이 커밋된 후 시작합니다.',
      check: '계정·기기 간 같은 키, 내용을 바꾼 재전송, 중복만 있는 요청과 강제 롤백을 테스트합니다. 롤백 시에는 집계를 요청하지 않아야 합니다. 기록된 로컬 검증은 메모리 기반 큐에서 수행됐습니다.',
    },
  },
  {
    project: 'resol-routine', id: 'report-authorization',
    en: {
      title: 'Who can read a student’s report?',
      scenario: 'A subscription must not grant access to an unrelated student’s learning history.',
      solution: 'I first check that the signed-in parent has an active link to the student. Then I check for the CHILD_REPORTS permission. The parent needs both to read the report.',
      check: 'Tests cover a linked parent with the feature, a linked parent without it, and an unrelated subscriber. Further cases verify subscription expiry and the removal of entitlement sources after unlinking.',
    },
    ko: {
      title: '어떤 학부모가 학생의 리포트를 볼 수 있을까?',
      scenario: '구독 중이라는 이유로 관계없는 학생의 학습 기록을 조회할 수 있어서는 안 됩니다.',
      solution: '인증된 부모와 해당 학생의 가족 연결이 유효한지 먼저 확인하고 CHILD_REPORTS 기능 권한을 검사합니다. 두 조건을 모두 만족해야 접근을 허용합니다.',
      check: '정상 연결과 기능 권한이 있는 부모, 연결은 있지만 권한이 없는 부모, 구독 중이지만 연결되지 않은 부모를 나눠 검사합니다. 구독 만료와 가족 연결 해제에 따른 권한 변경도 테스트합니다.',
    },
  },
  {
    project: 'resol-routine', id: 'account-deletion',
    en: {
      title: 'Deleting a parent account while keeping the child’s account',
      scenario: 'When a parent deletes their account, the child should keep theirs and the parent’s credentials should stop working.',
      solution: 'I require the parent to sign in and present a valid refresh token for the same account. Deleting the account removes its tokens and family links. The anonymized audit log retains only the account’s role.',
      check: 'Tests reject a mismatched token, preserve the child account, reject old access and refresh tokens, and permit registration with the freed email address.',
    },
    ko: {
      title: '학부모가 탈퇴해도 자녀 계정은 남도록',
      scenario: '학부모가 탈퇴하면 이전 로그인 정보로는 접근할 수 없어야 합니다. 연결된 자녀 계정은 그대로 남아야 합니다.',
      solution: '로그인 인증과 함께 같은 계정에 속한 활성 갱신 토큰을 요구합니다. DB 관계를 통해 계정의 토큰과 가족 연결을 삭제하며, 익명화한 삭제 감사 기록에는 역할만 남깁니다.',
      check: '잘못된 토큰의 거부, 자녀 계정 보존, 기존 접근·갱신 토큰의 거부와 삭제한 이메일의 재사용을 테스트합니다.',
    },
  },
];
