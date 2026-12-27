import { readFileSync } from 'node:fs';
import { sprite, gameplay, mp4Trials, performanceTrials } from '../content/media.mjs';
import { copy } from '../content/site.mjs';

/** @typedef {'en'|'ko'} Locale */

/** @param {Locale} locale */
export function mimicFigure(locale) {
  const ko = locale === 'ko';
  const treasure = `<span class="cargo-item"><svg viewBox="0 0 24 18" fill="none">
    <path fill="#b16d30" d="M2 10h20v5H2z"/><path fill="#f3ae3b" d="M4 6h16v2h2v5H2V8h2z"/>
    <path fill="#ffe19a" d="M6 3h12v2h2v3H4V5h2z"/><path fill="#fff5d5" d="M7 4h6v2H7z"/>
    <path fill="#d98a31" d="M16 8h4v4h-4z"/>
  </svg></span>`;
  return `<figure class="study mimic-load" id="mimic-load">
    <figcaption>${ko ? '미믹에 동료를 태울 자리가 있을까?' : 'Is there room in the mimic for a teammate?'}</figcaption>
    <p>${ko ? '미믹에 작은 귀중품 세 개를 담으면 다섯 칸 중 두 칸이 남습니다. 동료 한 명을 태우려면 세 칸이 필요합니다.' : 'Three small valuables take up three of the mimic’s five slots. A teammate needs three free slots.'}</p>
    <div class="cargo-slots" aria-hidden="true">${treasure.repeat(3)}<span></span><span></span></div>
    <details id="mimic-seat">
      <summary>${ko ? '귀중품 하나를 내려놓으면?' : 'What if you put one item down?'}</summary>
      <div class="cargo-slots" aria-hidden="true">${treasure.repeat(2)}<span class="cargo-rider">${ko ? '동료 1명' : '1 teammate'}</span></div>
      <p>${ko ? '두 개만 챙기면 동료 한 명을 태울 자리가 생깁니다. 두고 간 귀중품은 다른 팀원이 주워 팔 수도 있습니다.' : 'Keeping two leaves just enough space for a teammate. Someone else can pick up the item you dropped and sell it.'}</p>
    </details>
  </figure>`;
}

/** @param {Locale} locale */
function packetFigure(locale) {
  const ko = locale === 'ko';
  const row = (/** @type {string} */ label, /** @type {number} */ size) => `
    <div class="budget-row">
      <span>${label}</span>
      <meter aria-label="${label}" min="0" max="1128" value="${size}"></meter>
      <strong>${size.toLocaleString('en-US')} B</strong>
    </div>`;
  return `<figure class="study" id="packet-budget">
    <figcaption>${ko ? '4인 플레이 패킷 크기 계산기' : 'Packet size calculator for four players'}</figcaption>
    <div class="budget-controls" hidden>
      <label for="tiles">${ko ? '바닥 칸 수' : 'Floor tiles'}</label>
      <input id="tiles" type="range" min="1" max="1392" value="1392">
      <output for="tiles">1,392</output>
    </div>
    ${row(ko ? '한 칸씩' : 'Per tile', 1128)}
    ${row(ko ? '다섯 칸씩' : 'Grouped', 1024)}
    <p class="difference" aria-live="polite">${ko ? '104바이트 절약 · 한도까지 0바이트' : '104 B saved · 0 B left'}</p>
    <p>${ko
      ? '한도는 1,024바이트입니다. 두 방식 모두 헤더와 기타 상태에 258바이트를 씁니다. 바닥은 최대 1,392칸입니다.'
      : 'The limit is 1,024 bytes. Both calculations include 258 bytes of headers and other state. The layout formula allows up to 1,392 tiles.'}</p>
  </figure>`;
}

/** @param {Locale} locale @param {(path: string) => string} asset */
export function gameplayFigure(locale, asset) {
  const c = copy[locale];
  return `<figure class="gameplay" id="gameplay">
    <video controls playsinline preload="none" width="1280" height="720" aria-label="${c.videoLabel}"
      aria-describedby="clip-description" poster="${asset(gameplay.poster)}" src="${asset(gameplay.src)}"></video>
    <figcaption><a href="${asset(gameplay.src)}">${c.videoLabel} ↗</a>
      <p id="clip-description">${c.videoCaption}</p>
    </figcaption>
  </figure>`;
}

// The public CSV pairs the same synthetic input across builds. Warm-ups are excluded.
const pairs = readFileSync(new URL(`../${performanceTrials}`, import.meta.url), 'utf8')
  .trim().split(/\r?\n/).slice(1).map(line => line.split(','));

/** @param {string} name @param {number} column */
function median(name, column) {
  const values = pairs.filter(row => row[0] === name).map(row => Number(row[column])).sort((a, b) => a - b);
  if (values.length !== (name === 'preview_webp' ? 15 : 5) || values.some(v => !Number.isFinite(v) || v <= 0)) {
    throw new Error('Check the paired Formelt measurements for ' + name);
  }
  return values[Math.floor(values.length / 2)];
}

/** @param {Locale} locale @param {string} csv */
export function performanceStudy(locale, csv) {
  const ko = locale === 'ko';
  const seconds = ko ? '초' : ' s';
  /** @param {string} id @param {string} label @param {number} column @param {string} unit */
  function row(id, label, column, unit) {
    const cells = [column, column + 1].map(index => {
      const value = median(id, index);
      return `<td>${(unit === seconds ? value / 1000 : value).toFixed(2)}${unit}</td>`;
    });
    return `<tr><th scope="row">${label}</th>${cells.join('')}</tr>`;
  }
  const header = `<thead><tr><th scope="col">${ko ? '항목' : 'Test'}</th><th scope="col">${ko ? '변경 전' : 'Before'}</th><th scope="col">${ko ? '변경 후' : 'After'}</th></tr></thead>`;
  return `<div class="result-note" id="batch-results">
      <strong>${ko ? '사진 96장 변환 시간 61.5% 단축' : '61.5% less time for 96 images'}</strong>
      <p>${ko
        ? 'M4 Mac에서 JPG 96장을 검사하고 PNG로 저장하기까지 걸린 시간의 중앙값이 4.66초에서 1.80초로 줄었습니다. 96장 모두 변환 결과가 이전과 바이트 단위로 같았습니다. 한 장만 변환할 때는 두 버전 모두 약 0.11초가 걸렸습니다.'
        : 'On an M4 Mac, the median time to check 96 JPEGs and save them as PNGs fell from 4.66 to 1.80 seconds. All 96 PNGs matched the previous outputs byte for byte. A single image took about 0.11 seconds in either version.'}</p>
    </div>
    <h3 id="preview-memory">${ko ? '4K 이미지 비교 화면의 메모리 사용량' : 'Memory use for 4K image previews'}</h3>
    <p>${ko
      ? '비교 화면을 만들 때 변환된 이미지를 한 줄씩 읽도록 바꿨습니다. 4K 사진을 PNG로 변환해 미리 볼 때 처리 프로세스의 최대 메모리 사용량이 22.5% 줄었습니다. 두 버전의 미리보기는 픽셀 단위로 일치했습니다.'
      : 'I changed the preview generator to read the exported image one row at a time. For a 4K photo exported as PNG, the worker’s peak memory use fell by 22.5%. The previews matched pixel for pixel.'}</p>
    <details id="performance" class="study">
      <summary>${ko ? '변환 시간과 메모리 측정값' : 'Timings and memory use'}</summary>
      <table class="bench">
        <caption>${ko ? '작업별 소요 시간 중앙값' : 'Median time per task'}</caption>
        ${header}
        <tbody>
          ${row('batch_96', ko ? '96장 · 검사 포함' : '96 files, with checks', 4, seconds)}
          ${row('batch_96', ko ? '96장 · 변환만' : '96 files, conversion only', 2, seconds)}
          ${row('single_1', ko ? '1장 · 검사 포함' : '1 file, with checks', 4, ' ms')}
          ${row('preview_png', ko ? 'PNG 비교' : 'PNG preview', 2, ' ms')}
          ${row('preview_jpg', ko ? 'JPG 비교' : 'JPEG preview', 2, ' ms')}
          ${row('preview_webp', ko ? 'WebP 비교' : 'WebP preview', 2, seconds)}
          ${row('ai_2x', ko ? 'AI 영상 2배 확대' : '2× AI upscaling', 2, seconds)}
        </tbody>
      </table>
      <p>${ko
        ? '2026년 12월 27일, M4 Mac(16&nbsp;GiB, macOS 27.3.1)에서 같은 합성 입력으로 Formelt 1.3.2의 변경 전후 버전을 번갈아 실행했습니다. 버전별로 한 번씩 예열한 뒤 5회씩 측정했습니다.'
        : 'On December 27, 2026, I alternated between two Formelt 1.3.2 builds on an M4 Mac (16&nbsp;GiB, macOS 27.3.1). I used identical synthetic inputs and timed five runs per build after one warm-up each.'}</p>
      <p>${ko
        ? '일괄 변환은 배포용 설정으로 빌드한 테스트 프로그램에서 384×216 JPG 96장으로 측정했습니다. 병렬 처리 시 전체 메모리 사용량은 늘 수 있습니다.'
        : 'I timed the batch conversion code in a release-mode test harness using 96 JPEGs at 384×216. Processing files in parallel can increase total memory use.'}</p>
      <p>${ko
        ? '파일명만 바꿔 같은 사진을 2,000장으로 늘린 뒤 개선한 버전으로 한 번 더 테스트했습니다. 검사부터 저장까지 36.71초가 걸렸고, 원본은 그대로 유지됐으며 결과는 목록 순서대로 저장됐습니다.'
        : 'For a separate test, I copied those images under different names to make 2,000 files. In one run, the updated build checked and converted them in 36.71 seconds. It preserved the originals and saved the results in order.'}</p>
      <p>${ko
        ? 'AI 확대는 소리가 있는 2초짜리 128×72 영상(66프레임)으로 측정했습니다. 미리 설치한 Real-ESRGAN 애니메이션 모델로 2배 확대할 때, 세 묶음으로 나눴던 프레임을 한 번에 처리했습니다. 출력 영상과 오디오는 이전과 같았습니다. 고해상도 영상은 이 실험에 포함하지 않았습니다.'
        : 'I used a preinstalled Real-ESRGAN animation model to upscale a two-second 128×72 clip with audio to 256×144. All 66 frames fit in one batch instead of three. The output video and audio were identical across builds. This test covered only that small clip.'}</p>
      <div class="case-meta"><table class="bench">
        <caption>${ko ? '4K 미리보기 · 최대 메모리 중앙값' : '4K previews · Median peak RSS'}</caption>
        ${header}
        <tbody>
          ${row('preview_png', 'PNG', 6, ' MiB')}
          ${row('preview_jpg', 'JPG', 6, ' MiB')}
          ${row('preview_webp', 'WebP', 6, ' MiB')}
        </tbody>
      </table></div>
      <p>${ko
        ? '3840×2160 JPG를 각 형식으로 변환하고 긴 변이 2560픽셀인 미리보기를 만들었습니다. 이미지 비교와 영상 확대 시간은 파일 검사 후 처리 프로세스를 실행한 시점부터 종료까지입니다. 메모리(RSS)는 이 프로세스만 측정했습니다.'
        : 'I exported a 3840×2160 JPEG to each format and generated a preview 2560 pixels wide. For previews and video upscaling, I timed the worker from launch to exit after file inspection. Memory readings cover that worker alone (RSS).'}</p>
      <p>${ko
        ? 'WebP는 처음 5회 중앙값이 1.30초에서 1.48초로 늘었고 편차도 컸습니다. 10회씩 더 측정해 표에는 버전별 15회 중앙값을 실었습니다. 15쌍 중 11쌍에서 시간이 줄었습니다.'
        : 'WebP timings varied widely. The median rose from 1.30 to 1.48 seconds in the first five runs. I ran ten more pairs and reported the median of all 15 runs per build. The updated build was faster in 11 pairs.'}</p>
      <p>${ko
        ? '별도 개발 빌드에서는 1920×1080 사진을 크게 볼 때 기존 미리보기를 즉시 표시할 수 있는지 확인했습니다. 변경 전에는 5회 모두 새 이미지를 기다려야 했고, 변경 후에는 5회 모두 기존 미리보기를 바로 쓸 수 있었습니다.'
        : 'In a separate test with development builds, I enlarged a 1920×1080 photo. The old viewer had to wait for a new image in all five runs. The updated viewer could reuse the existing preview immediately in all five.'}</p>
      <div class="case-meta"><a class="text-link" href="${csv}" download>${ko ? '전후 측정값 40쌍 받기 (CSV)' : 'Download 40 paired results (CSV)'} <span aria-hidden="true">↓</span></a></div>
    </details>`;
}

// The public log starts with three integer columns, one line per completed conversion.
const measurements = readFileSync(new URL(`../${mp4Trials}`, import.meta.url), 'utf8').trim().split(/\r?\n/);
if (!measurements.shift()?.startsWith('height,cap_bytes,output_bytes,')) throw new Error('Unexpected MP4 trial columns');
/** @type {Map<string, {height: number, limit: number, largest: number}>} */
const sizeResults = new Map();
for (const row of measurements) {
  const [height, limit, bytes] = row.split(',', 3).map(Number);
  if (![height, limit, bytes].every(n => Number.isSafeInteger(n) && n > 0) || bytes >= limit) {
    throw new Error('Check the MP4 size results before publishing');
  }
  const key = `${height}-${limit}`;
  sizeResults.set(key, { height, limit, largest: Math.max(bytes, sizeResults.get(key)?.largest ?? 0) });
}

/** @param {Locale} locale @param {string} csv */
export function fileSizeStudy(locale, csv) {
  const ko = locale === 'ko';
  const format = new Intl.NumberFormat(ko ? 'ko-KR' : 'en-US');
  return `<h3 id="file-size">${ko ? 'MP4 변환 36회 모두 용량 제한을 지켰습니다' : 'All 36 MP4s came in under their size limits'}</h3>
    <p>${ko
      ? '합성 영상 6개로 테스트했습니다. 10초짜리 1080p 영상 두 개에 1&nbsp;MB 상한을 적용했을 때 가장 큰 파일은 978,662바이트였습니다. 36회 모두 변환 전후 원본의 SHA-256 해시가 일치했습니다.'
      : 'I tested six synthetic clips. With a 1&nbsp;MB limit on the two 10-second 1080p clips, the largest file was 978,662 bytes. The source file’s SHA-256 hash stayed the same after every conversion.'}</p>
    <details id="mp4-limits" class="study">
      <summary>${ko ? '용량별 결과와 측정 방법' : 'How I tested the size limits'}</summary>
      <table class="bench">
        <caption>${ko ? '영상 2개를 3회씩 변환해 가장 큰 파일의 용량을 표시했습니다.' : 'Largest output in each group of six runs (two clips, three runs each)'}</caption>
        <thead><tr><th scope="col">${ko ? '해상도' : 'Input'}</th><th scope="col">${ko ? '상한' : 'Limit'}</th><th scope="col">${ko ? '최대 용량' : 'Largest file'}</th></tr></thead>
        <tbody>${Array.from(sizeResults.values(), ({height, limit, largest}) =>
          `<tr><th scope="row">${height}p</th><td>${format.format(limit / 1000)} kB</td><td>${format.format(largest)} B</td></tr>`).join('')}
        </tbody>
      </table>
      <p>${ko
        ? '2026년 12월 26일, M4 Mac(16&nbsp;GB, macOS 27.0.1)에서 Formelt 1.3.2의 변환 도구를 직접 실행했습니다. 합성 영상 6개(270p 5초, 720p 8초, 1080p 10초)에 각각 두 가지 상한을 적용해 2패스로 3회씩 변환했습니다. 1&nbsp;kB는 1,000바이트입니다.'
        : 'On December 26, 2026, I ran the Formelt 1.3.2 conversion worker on an M4 Mac (16&nbsp;GB, macOS 27.0.1). I used six synthetic clips (5 seconds at 270p, 8 at 720p and 10 at 1080p). I tested two limits per clip, with three two-pass encodes per limit. One kB equals 1,000 bytes.'}</p>
      <p>${ko
        ? '모든 출력 파일의 프레임 수와 재생 시간이 원본과 같았고, 오디오를 디코딩해 무음이 아닌 것도 확인했습니다. 화질과 음질은 평가하지 않았습니다. CSV에는 변환 프로세스가 시작해서 종료될 때까지 걸린 시간을 기록했습니다.'
        : 'Every output matched its source in frame count and duration. I also decoded the audio and checked for a nonzero signal. I didn’t rate picture or sound quality. The CSV records elapsed time from worker launch to exit.'}</p>
      <div class="case-meta"><a class="text-link" href="${csv}" download>${ko ? '36회 측정 기록 받기 (CSV)' : 'Download results (CSV)'} <span aria-hidden="true">↓</span></a></div>
    </details>`;
}

/** @param {Locale} locale */
export function deviceChecks(locale) {
  const ko = locale === 'ko';
  return `<details id="device-checks" class="study">
    <summary>${ko ? '변환 결과와 메모리 사용량' : 'Output checks and memory use'}</summary>
    <table class="bench">
      <caption>Formelt 1.3.2 · M4 Mac<br>macOS 27.3.1</caption>
      <thead><tr><th scope="col">${ko ? '작업' : 'Task'}</th><th scope="col">${ko ? '최대 RSS' : 'Peak RSS'}</th></tr></thead>
      <tbody>
        <tr><th scope="row">${ko ? 'AI 이미지 4배 확대' : '4× AI upscaling'}</th><td>423.1 MiB</td></tr>
        <tr><th scope="row">MOV → MP4</th><td>139.1 MiB</td></tr>
        <tr><th scope="row">Markdown → DOCX</th><td>137.9 MiB</td></tr>
      </tbody>
    </table>
    <p>${ko
      ? '256×256 사진을 GPU로 1024×1024까지 확대했습니다. 5초짜리 영상은 120프레임을 유지했고 영상과 음원의 해시가 각각 원본과 같았습니다. DOCX에서는 한글 본문과 숫자가 그대로인지 확인했습니다.'
      : 'I used the GPU to enlarge a 256 × 256 photo to 1024 × 1024. The five-second MP4 kept all 120 frames, and the video and audio streams matched the original hashes. I also checked the Korean text and numbers in the DOCX.'}</p>
    <p>${ko
      ? '영상 파일이 106바이트 줄었는데 화면에는 −0.0%가 표시됐습니다. 미리보기와 저장 결과가 같은 계산을 쓰도록 고쳐 지금은 “0.1% 미만 감소”로 표시합니다.'
      : 'The MP4 was 106 bytes smaller, but the app showed −0.0%. I made the preview and the results list use the same calculation. Both now show “Less than 0.1% smaller.”'}</p>
    <p>${ko
      ? '2026년 12월 27일에 작업별로 한 번씩 실행했습니다. 약 0.3초마다 앱과 하위 프로세스의 상주 메모리(RSS)를 합산했습니다. 공유 메모리가 중복 집계되거나 짧은 사용량 급증이 빠질 수 있습니다.'
      : 'I ran each task once on December 27, 2026, sampling the app and its child processes about every 0.3 seconds. Summing their resident memory (RSS) can count shared pages twice and miss brief spikes.'}</p>
  </details>`;
}

/** @param {Locale} locale */
export function encodingFigure(locale) {
  const ko = locale === 'ko';
  return `<figure id="encoding" class="study">
    <table class="bench encoding-bench">
      <caption>${copy[locale].mp4Encoding}</caption>
      <thead><tr><th scope="col">${ko ? '입력' : 'Input'}</th><th scope="col">${ko ? '변경 전' : 'Before'}</th><th scope="col">${ko ? '변경 후' : 'After'}</th></tr></thead>
      <tbody>
        <tr><th scope="row">1080p</th><td>126.2 MiB</td><td>115.6 MiB</td></tr>
        <tr><th scope="row">4K</th><td>369.5 MiB</td><td>344.8 MiB</td></tr>
      </tbody>
    </table>
    <p>${ko
      ? 'Apple Silicon Mac에서 같은 합성 영상을 설정별로 3회씩 번갈아 변환했습니다. 매회 두 패스 중 FFmpeg의 최대 상주 메모리(RSS)가 더 큰 값을 기록하고 그 중앙값을 비교했습니다.'
      : 'I alternated between settings for three runs each on a Mac with Apple silicon, using the same synthetic clips. I recorded the higher peak RSS of the two FFmpeg passes in each run and compared the medians.'}</p>
    <details id="encoding-time">
      <summary>${ko ? '인코딩 시간도 달라졌을까?' : 'Did encoding take longer?'}</summary>
      <table class="bench">
        <caption>${ko ? '별도 4K 테스트 · 설정별 6회 중앙값' : 'Separate 4K test · Median of six runs per setting'}</caption>
        <thead><tr><th scope="col">${ko ? '측정 항목' : 'Metric'}</th><th scope="col">${ko ? '스레드 2개씩' : '2 threads'}</th><th scope="col">${ko ? '스레드 1개씩' : '1 thread'}</th></tr></thead>
        <tbody>
          <tr><th scope="row">${ko ? '시간 중앙값' : 'Median time'}</th><td>9.56${ko ? '초' : ' s'}</td><td>9.42${ko ? '초' : ' s'}</td></tr>
          <tr><th scope="row">${ko ? '시간 범위(초)' : 'Range (s)'}</th><td>8.44–11.86</td><td>6.81–11.86</td></tr>
          <tr><th scope="row">${ko ? '최대 RSS 중앙값' : 'Median peak RSS'}</th><td>430.1 MiB</td><td>395.4 MiB</td></tr>
          <tr><th scope="row">${ko ? '최대 RSS 범위(MiB)' : 'Peak RSS range (MiB)'}</th><td>430.0–430.6</td><td>384.5–396.6</td></tr>
        </tbody>
      </table>
      <p>${ko
        ? '2026년 12월 26일, M4 Mac에서 5초짜리 4K 합성 영상(24fps)을 사용했습니다. 디코딩과 필터링에 쓰는 스레드만 각각 2개에서 1개로 줄였습니다. 설정별로 한 번씩 예열한 뒤 두 패스의 총 실행 시간을 측정했습니다.'
        : 'On December 26, 2026, I timed both FFmpeg passes on an M4 Mac using a five-second synthetic 4K clip at 24 fps. I changed only the thread count for decoding and filtering, from two each to one each. I excluded one warm-up run per setting.'}</p>
      <p>${ko
        ? '출력 파일 12개는 바이트 단위까지 같았습니다. 실행 시간은 6.81~11.86초로 편차가 컸습니다. 중앙값 차이 0.14초만으로는 어느 설정이 더 빠른지 판단하기 어렵습니다.'
        : 'All 12 files matched byte for byte. Times ranged from 6.81 to 11.86 seconds, so the 0.14-second gap between medians is too small to draw a conclusion about speed.'}</p>
    </details>
  </figure>`;
}

/** @param {Locale} locale */
export function retryFigure(locale) {
  const ko = locale === 'ko';
  return `<figure id="retries" class="study case-proof">
    <figcaption>${ko ? '같은 로그인 요청 12건을 동시에 보내면?' : 'What happens when 12 sign-in requests arrive at once?'}</figcaption>
    <ol class="retry-flow">
      <li><b>12</b>${ko ? '동일 요청' : 'Identical requests'}</li>
      <li><b>1</b>${ko ? '새 계정' : 'New account'}</li>
      <li><b>1</b>${ko ? '세션' : 'Session'}</li>
    </ol>
    <p>${ko
      ? '동일한 로그인 요청임을 나타내는 멱등 키를 12건에 모두 사용했습니다. 응답을 서로 대조하고 PostgreSQL에 저장된 세션 수를 확인했습니다.'
      : 'I sent all 12 requests with the same idempotency key, compared the responses, and counted the sessions in PostgreSQL.'}</p>
    <table class="scenario-table">
      <caption>${ko ? '같은 키로 다시 요청한 결과' : 'Retries with the same key'}</caption>
      <thead><tr><th scope="col">${ko ? '요청 조건' : 'Request'}</th><th scope="col">${ko ? '처리 결과' : 'Result'}</th></tr></thead>
      <tbody>
        <tr><th scope="row">${ko ? '응답을 놓쳐 재시도' : 'Retry after a lost response'}</th><td>${ko ? '기존 세션이 유효하면 그대로 반환' : 'Returns the original session while it’s valid'}</td></tr>
        <tr><th scope="row">${ko ? '동일 요청 12건 동시 전송' : '12 identical requests at once'}</th><td>${ko ? '응답 12건이 모두 일치하고 세션은 1개만 생성' : 'All 12 responses match. Only one session is created.'}</td></tr>
        <tr><th scope="row">${ko ? '다른 기기에서 키 재사용' : 'Different device'}</th><td>${ko ? '기기 정보가 달라 요청 거부' : 'The request fails because the device has changed.'}</td></tr>
      </tbody>
    </table>
  </figure>`;
}

/** @param {Locale} locale */
function formaFigure(locale) {
  const ko = locale === 'ko';
  return `<figure class="study">
    <table class="bench">
      <caption>${copy[locale].legacyQueue}</caption>
      <thead><tr><th scope="col">${ko ? '측정 항목' : 'Metric'}</th><th scope="col">${ko ? '변경 전' : 'Before'}</th><th scope="col">${ko ? '변경 후' : 'After'}</th></tr></thead>
      <tbody>
        <tr><th scope="row">${ko ? '목록 준비' : 'List ready'}</th><td>11.061 s</td><td>2.859 s</td></tr>
        <tr><th scope="row">${ko ? '최대 합산 RSS' : 'Peak RSS'}</th><td>247.7 MiB</td><td>178.7 MiB</td></tr>
      </tbody>
    </table>
    <p>${ko
      ? 'Apple Silicon Mac에서 한 이미지의 하드 링크 100개로 각 버전을 한 번씩 측정했습니다. RSS는 스크롤 중 관련 프로세스가 물리 메모리에 올린 용량을 합한 값입니다.'
      : 'I ran each version once on a Mac with Apple silicon using 100 hard links to one image. Peak RSS is the highest combined resident memory I measured across the processes during the first scroll.'}</p>
  </figure>`;
}

/** @param {Locale} locale */
function previewFigure(locale) {
  const ko = locale === 'ko';
  return `<figure class="study">
    <figcaption>${ko ? '스페이스바를 누를 때만 뷰어 실행' : 'The viewer runs on demand'}</figcaption>
    <ol class="lifecycle">
      <li><span>${ko ? '대기' : 'Waiting'}</span><strong>${ko ? '트레이' : 'Tray'}</strong></li>
      <li><span>Space</span><strong>${ko ? '트레이 + 뷰어' : 'Tray + viewer'}</strong></li>
      <li><span>Esc</span><strong>${ko ? '트레이' : 'Tray'}</strong></li>
    </ol>
    <p>${ko ? '트레이는 파일 목록의 포커스를 확인합니다. 화면, 오디오 장치와 디코더는 뷰어가 담당합니다.' : 'The tray checks focus. The viewer owns the window, audio devices and decoders.'}</p>
  </figure>`;
}

/** @param {Locale} locale @param {(path: string) => string} asset */
function spriteFigure(locale, asset) {
  const ko = locale === 'ko';
  return `<figure class="study" id="sprite-example">
    <figcaption>${ko ? '기름병 하나를 원래 칸에 다시 놓기' : 'Placing a bottle back in its cell'}</figcaption>
    <div class="sprite-demo">
      <div class="sprite-cell"><img src="${asset(sprite)}" width="104" height="138" loading="lazy" alt="${ko ? '투명한 여백을 잘라낸 등불 기름 아이콘' : 'Cropped lamp oil bottle'}"></div>
      <div>
        <dl>
          <dt>${ko ? '원래 칸' : 'Original cell'}</dt><dd>192 × 192 px</dd>
          <dt>${ko ? '저장한 PNG' : 'Cropped PNG'}</dt><dd>104 × 138 px</dd>
          <dt>${ko ? '왼쪽 위에서 이동한 거리' : 'Offset from the top left'}</dt><dd>x = 44, y = 24</dd>
        </dl>
        <label><input type="checkbox" checked>${ko ? '원래 칸 표시' : 'Show the original cell'}</label>
      </div>
    </div>
    <p>${ko ? '예제에서 내보낸 첫 번째 PNG입니다. 보라색 점선은 잘라낸 그림의 경계입니다.' : 'The first PNG from the sample export. The purple outline marks the cropped bounds.'}</p>
  </figure>`;
}

/** @param {Locale} locale */
function rehearsalFigure(locale) {
  const ko = locale === 'ko';
  return `<figure class="study" id="rehearsal" data-characters="193">
    <figcaption>${ko ? '다섯 장의 대본을 읽는 데 걸리는 시간' : 'How long will five slides take to read?'}</figcaption>
    <div class="reading-rate" hidden>
      <label for="reading-speed">${ko ? '분당 글자 수' : 'Characters per minute'}</label>
      <input type="range" id="reading-speed" min="120" max="600" step="10" value="300">
      <span>300</span>
    </div>
    <div class="duration"><span>${ko ? '대본 193자' : '193 characters'}</span>
      <output for="reading-speed" aria-label="${ko ? '예상 낭독 시간' : 'Estimated reading time'}">${ko ? '39초' : '39 sec'}</output>
    </div>
    <p>${ko ? '예제의 발표자 노트에서 공백과 숨긴 장을 뺐습니다. 실제 발표 중에 쉬거나 시연하는 시간은 따로 잡아야 합니다.' : 'The estimate skips whitespace and hidden slides. Allow extra time for pauses and demonstrations.'}</p>
  </figure>`;
}

/** @param {Locale} locale */
function dialogueFigure(locale) {
  const ko = locale === 'ko';
  return `<figure class="study dialogue" id="dialogue-example">
    <figcaption>${ko ? '같은 ID를 쓴 두 문단' : 'Two paragraphs with the same ID'}</figcaption>
    <p>${ko ? '3문단' : 'Paragraph 3'}</p>
    <code lang="ko">garden.001 | 여울 | 여기, 바닥을 비춰 봐.</code>
    <p>${ko ? '8문단' : 'Paragraph 8'}</p>
    <code lang="ko"><mark>garden.001</mark> | 여울 | 저건 우리 그림자야.</code>
    <details id="dialogue-fix">
      <summary>${ko ? '중복을 고친 뒤의 JSON 보기' : 'See the corrected JSON entry'}</summary>
      <p>${ko ? '마지막 줄의 ID를 bridge.002로 되돌리면 다섯 줄을 모두 내보낼 수 있습니다. 배열의 마지막 항목입니다.' : 'Restoring bridge.002 lets all five lines export. This is the last entry in the array.'}</p>
      <pre><code>{
  "id": "bridge.002",
  "speaker": "여울",
  "text": "저건 우리 그림자야."
}</code></pre>
    </details>
  </figure>`;
}

/** @param {string} slug @param {Locale} locale @param {(path: string) => string} asset */
export function engineeringFigure(slug, locale, asset) {
  if (slug === 'pack-job') return packetFigure(locale);
  if (slug === 'forma') return formaFigure(locale);
  if (slug === 'folder-preview') return previewFigure(locale);
  if (slug === 'forma-photo') return spriteFigure(locale, asset);
  if (slug === 'forma-slides') return rehearsalFigure(locale);
  if (slug === 'forma-write') return dialogueFigure(locale);
  return '';
}
