/** @typedef {'en'|'ko'} Locale */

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
    <figcaption>${ko ? '4인 플레이 정보를 한 번에 보내려면 몇 바이트가 필요할까?' : 'How large is one four-player snapshot?'}</figcaption>
    <div class="budget-controls" hidden>
      <label for="tiles">${ko ? '바닥 칸 수' : 'Floor tiles'}</label>
      <input id="tiles" type="range" min="1" max="1392" value="1392">
      <output for="tiles">1,392</output>
    </div>
    ${row(ko ? '한 칸씩' : 'Per tile', 1128)}
    ${row(ko ? '다섯 칸씩' : 'Grouped', 1024)}
    <p class="difference" aria-live="polite">${ko ? '104바이트 절약 · 한도까지 0바이트' : '104 B saved · 0 B left'}</p>
    <p>${ko
      ? '한도는 1,024바이트입니다. 헤더와 나머지 상태에 258바이트를 쓰고, 바닥 오염도를 두 방식으로 담을 때 필요한 크기를 비교했습니다. 맵 생성 규칙으로 계산한 상한은 1,392칸입니다.'
      : 'The limit is 1,024 bytes. Both calculations include 258 bytes of headers and other state. The layout formula allows up to 1,392 tiles.'}</p>
  </figure>`;
}

/** @param {Locale} locale */
function formaFigure(locale) {
  const ko = locale === 'ko';
  return `<figure class="study">
    <table class="bench">
      <caption>${ko ? 'PNG 100개의 목록 준비 시간과 첫 스크롤 메모리 사용량' : 'Queueing 100 PNGs and scrolling through the list'}</caption>
      <thead><tr><th scope="col">${ko ? '측정 항목' : 'Metric'}</th><th scope="col">${ko ? '변경 전' : 'Before'}</th><th scope="col">${ko ? '변경 후' : 'After'}</th></tr></thead>
      <tbody>
        <tr><th scope="row">${ko ? '목록 준비' : 'List ready'}</th><td>11.061 s</td><td>2.859 s</td></tr>
        <tr><th scope="row">${ko ? '최대 합산 RSS' : 'Peak RSS'}</th><td>247.7 MiB</td><td>178.7 MiB</td></tr>
      </tbody>
    </table>
    <p>${ko
      ? 'Apple Silicon Mac에서 한 이미지의 하드 링크 100개로 각 버전을 한 번씩 측정했습니다. RSS는 스크롤 중 관련 프로세스가 물리 메모리에 올린 용량을 합한 값입니다.'
      : 'One run per version on an Apple Silicon Mac using 100 hard links to one image. Peak RSS is the highest sampled sum of resident memory across the processes during the first scroll.'}</p>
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

/** @param {string} slug @param {Locale} locale */
export function engineeringFigure(slug, locale) {
  if (slug === 'pack-job') return packetFigure(locale);
  if (slug === 'forma') return formaFigure(locale);
  if (slug === 'folder-preview') return previewFigure(locale);
  return '';
}
