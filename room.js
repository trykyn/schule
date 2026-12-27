/* ───────── Mimis Zimmer: 공부해서 모은 치즈(Käse)로 Mimi 방 꾸미기 ─────────
   치즈 얻기: 활동 하나 60% 이상 +1, 다 맞으면 +2, 오늘의 복습 끝 +3 (index.html이 addCheese를 부름)
   S.room = { cheese, owned: [id…], place: {slot: id}, wear: {slot: id}, seen }
   index.html에서 쓰는 것: addCheese(n) · cheeseHTML(n) · roomButton() · mimiRoom() · mimiAccessories()
   (다른 파일과 이름이 겹치지 않게 전체를 함수로 감싸고, 필요한 것만 window에 내보냄) */
(() => {
  const K = '#3B2A14';
  const RED = '#FF8A7A', RED_D = '#E9685A', BLUE = '#7DB3F0', YEL = '#FFC531', YEL_L = '#FFE27A', GRN = '#7FCB8F', GRN_D = '#4E9A5E', LILA = '#B9A2E8', WOOD = '#D9A86C', WOOD_D = '#C4935A', PINK = '#F7B3B3';
  const ln = (w = 3) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  function room() {
    if (!S.room || typeof S.room !== 'object') S.room = {};
    const r = S.room;
    if (typeof r.cheese !== 'number') r.cheese = 0;
    if (!Array.isArray(r.owned)) r.owned = [];
    if (!r.place || typeof r.place !== 'object') r.place = {};
    if (!r.wear || typeof r.wear !== 'object') r.wear = {};
    return r;
  }

  /* ── 그림 조각 ── */
  // 치즈 조각 (0–40 칸)
  const CHEESE = `<path d="M3 21L27 8L37 21Z" fill="${YEL_L}" ${ln(2.4)}/><path d="M3 21H37V33H3Z" fill="${YEL}" ${ln(2.4)}/><circle cx="11" cy="27" r="2.6" fill="#E3A20B"/><circle cx="21" cy="25" r="1.7" fill="#E3A20B"/><circle cx="29" cy="29" r="2.3" fill="#E3A20B"/><ellipse cx="23" cy="15" rx="2.6" ry="1.3" fill="#F2C94C"/>`;
  const cheeseIcon = () => `<svg class="room-ch" viewBox="1 5 38 31">${CHEESE}</svg>`;
  function starPath(cx, cy, R, r) {
    const p = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r : R; p.push(`${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`); }
    return 'M' + p.join('L') + 'Z';
  }
  const flower = (cx, cy, col, s = 1) => [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return `<circle cx="${(cx + 8 * s * Math.cos(a)).toFixed(1)}" cy="${(cy + 8 * s * Math.sin(a)).toFixed(1)}" r="${6.5 * s}" fill="${col}" ${ln(2 * s)}/>`; }).join('') + `<circle cx="${cx}" cy="${cy}" r="${5 * s}" fill="${YEL}" ${ln(2 * s)}/>`;

  // 창문 공통
  const win = (sky, inside) => `<rect x="52" y="52" width="106" height="104" rx="6" fill="${sky}" ${ln()}/>${inside}<path d="M105 52v104M52 104h106" ${ln()}/><rect x="44" y="154" width="122" height="10" rx="4" fill="#F3E2C4" ${ln(2.5)}/>`;
  const rod = `<path d="M38 44h134" ${ln(4)}/><circle cx="38" cy="44" r="4" fill="${WOOD}" ${ln(2)}/><circle cx="172" cy="44" r="4" fill="${WOOD}" ${ln(2)}/>`;
  const curtains = (c, dots) => `<path d="M42 44h30c-7 38 5 76-5 120H42z" fill="${c}" ${ln()}/><path d="M168 44h-30c7 38-5 76 5 120h25z" fill="${c}" ${ln()}/>${dots || ''}${rod}`;
  // 액자 공통
  const frame = inner => `<path d="M222 56L250 38L278 56" fill="none" ${ln(2)}/><circle cx="250" cy="37" r="3.2" fill="${K}"/><rect x="208" y="54" width="84" height="72" rx="4" fill="${WOOD}" ${ln()}/><rect x="217" y="63" width="66" height="54" fill="#FFF8EC" ${ln(2)}/>${inner}`;
  // 화분 공통
  const pot = `<path d="M36 292H86L80 336H42Z" fill="#E08A5E" ${ln()}/><rect x="31" y="284" width="60" height="12" rx="4" fill="#EBA27C" ${ln()}/>`;
  // 선반 공통
  const shelf = `<path d="M452 130h12l-12 12zM566 130h-12l12 12zM452 170h12l-12 12zM566 170h-12l12 12z" fill="${WOOD_D}" ${ln(2)}/><rect x="442" y="122" width="134" height="9" rx="3" fill="${WOOD}" ${ln(2.5)}/><rect x="442" y="162" width="134" height="9" rx="3" fill="${WOOD}" ${ln(2.5)}/>`;

  const lightBulbs = (() => {
    const P = [[282, 14], [335, 72], [388, 14]], cols = [RED, YEL, BLUE, GRN, LILA];
    let wire = `<path d="M282 14Q335 72 388 14" fill="none" ${ln(2)}/>`, b = '';
    for (let i = 0; i < 8; i++) {
      const t = .07 + i * .123, u = 1 - t;
      const x = u * u * P[0][0] + 2 * u * t * P[1][0] + t * t * P[2][0], y = u * u * P[0][1] + 2 * u * t * P[1][1] + t * t * P[2][1];
      b += `<rect x="${(x - 3).toFixed(1)}" y="${(y - 1).toFixed(1)}" width="6" height="5" fill="#8C7D69" ${ln(1.5)}/><ellipse cx="${x.toFixed(1)}" cy="${(y + 10).toFixed(1)}" rx="5" ry="7" fill="${cols[i % 5]}" ${ln(2)}/><ellipse cx="${x.toFixed(1)}" cy="${(y + 10).toFixed(1)}" rx="11" ry="12" fill="${cols[i % 5]}" opacity=".18"/>`;
    }
    return wire + b;
  })();

  const kranz = (() => {
    const cols = [PINK, '#fff', BLUE, PINK, '#fff', BLUE, PINK]; let o = '';
    for (let i = 0; i < 7; i++) { const a = (200 + i * 23.3) * Math.PI / 180; o += flower(+(60 + 29 * Math.cos(a)).toFixed(1), +(37 + 17 * Math.sin(a)).toFixed(1), cols[i], .5); }
    return `<path d="M33 32Q60 10 87 32" fill="none" stroke="${GRN_D}" stroke-width="2.5" stroke-linecap="round"/>` + o;
  })();

  /* ── 방 자리 ── box = [x, y, w, h] (방 그림 600×420 안) */
  const SLOTS = {
    fenster: { cat: 'deko', box: [36, 36, 140, 132], de: 'Das Fenster' },
    bild: { cat: 'deko', box: [205, 32, 92, 98], de: 'Ein Bild für die Wand' },
    lampe: { cat: 'deko', box: [278, 0, 114, 104], hint: [302, 4, 66, 92], de: 'Eine Lampe' },
    regal: { cat: 'moebel', box: [440, 82, 140, 104], de: 'Ein Regal' },
    bett: { cat: 'moebel', box: [394, 202, 198, 138], de: 'Ein Bett oder ein Sofa' },
    tisch: { cat: 'moebel', box: [116, 232, 108, 104], de: 'Ein Tisch oder eine Kiste' },
    pflanze: { cat: 'deko', box: [18, 180, 86, 160], de: 'Eine Pflanze' },
    teppich: { cat: 'deko', box: [176, 316, 268, 92], de: 'Ein Teppich', round: true },
    geschenk: { cat: 'deko', box: [24, 340, 112, 74], de: 'Ein Geschenk', opt: true },   // opt: 빈 자리 표시 없음 (Advent에서만 삼)
  };
  const ORDER = ['fenster', 'bild', 'regal', 'lampe', 'teppich', 'pflanze', 'tisch', 'bett', 'geschenk'];
  // Mimi가 입는 자리 (아이콘용 보기 칸, Mimi 그림 120×130 안)
  const WSLOTS = { kopf: '22 -16 76 54', gesicht: '24 38 72 30', hals: '30 72 60 42', hand: '80 -14 50 120', pfoten: '16 78 88 38', fuss: '4 100 112 34' };

  const ITEMS = [
    /* Möbel */
    { id: 'm_bett', cat: 'moebel', slot: 'bett', de: 'Bett', ko: '침대', p: 12, svg:
      `<path d="M548 336V222Q548 206 566 206Q584 206 584 222V336" fill="${WOOD}" ${ln()}/><rect x="404" y="276" width="176" height="30" rx="9" fill="#fff" ${ln()}/><ellipse cx="528" cy="272" rx="22" ry="11" fill="#fff" ${ln()}/>
       <path d="M412 274Q462 264 508 272L512 310H410Z" fill="${BLUE}" ${ln()}/><circle cx="432" cy="288" r="3.5" fill="#fff"/><circle cx="456" cy="298" r="3.5" fill="#fff"/><circle cx="482" cy="286" r="3.5" fill="#fff"/><circle cx="496" cy="302" r="3.5" fill="#fff"/>
       <rect x="398" y="302" width="188" height="16" rx="5" fill="${WOOD_D}" ${ln()}/><path d="M402 336V268Q402 260 410 260Q418 260 418 268V336" fill="${WOOD}" ${ln()}/><path d="M574 318v18" ${ln(6)}/>` },
    { id: 'm_sofa', cat: 'moebel', slot: 'bett', de: 'Sofa', ko: '소파', p: 10, svg:
      `<rect x="410" y="222" width="170" height="64" rx="22" fill="${LILA}" ${ln()}/><rect x="440" y="236" width="44" height="38" rx="11" fill="${YEL}" ${ln(2.5)} transform="rotate(-7 462 255)"/><rect x="506" y="236" width="44" height="38" rx="11" fill="${RED}" ${ln(2.5)} transform="rotate(7 528 255)"/>
       <rect x="404" y="272" width="182" height="44" rx="14" fill="#A68BDB" ${ln()}/><rect x="398" y="252" width="30" height="66" rx="14" fill="${LILA}" ${ln()}/><rect x="562" y="252" width="30" height="66" rx="14" fill="${LILA}" ${ln()}/><path d="M414 320v14M576 320v14" ${ln(6)}/>` },
    { id: 'm_kaese', cat: 'moebel', slot: 'bett', de: 'Käsebett', ko: '치즈 침대', p: 18, svg:
      `<path d="M542 290V232L586 208V290Z" fill="${YEL_L}" ${ln()}/><circle cx="566" cy="238" r="5" fill="#E3A20B"/><circle cx="556" cy="262" r="3.5" fill="#E3A20B"/>
       <ellipse cx="520" cy="268" rx="22" ry="11" fill="#fff" ${ln()}/><path d="M408 284Q458 262 504 270L508 294Q458 300 406 296Z" fill="${RED}" ${ln()}/><path d="M424 282l8 10M448 274l8 12M472 270l8 14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
       <rect x="400" y="286" width="186" height="44" rx="7" fill="${YEL}" ${ln()}/><circle cx="420" cy="303" r="6" fill="#E3A20B"/><circle cx="450" cy="316" r="4" fill="#E3A20B"/><circle cx="494" cy="302" r="7" fill="#E3A20B"/><circle cx="534" cy="318" r="4.5" fill="#E3A20B"/><circle cx="564" cy="300" r="5" fill="#E3A20B"/>` },
    { id: 'r_buch', cat: 'moebel', slot: 'regal', de: 'Bücherregal', ko: '책장', p: 7, svg:
      `${shelf}<rect x="450" y="92" width="12" height="30" rx="2" fill="${RED}" ${ln(2)}/><rect x="463" y="97" width="10" height="25" rx="2" fill="${BLUE}" ${ln(2)}/><rect x="474" y="89" width="14" height="33" rx="2" fill="${GRN}" ${ln(2)}/><rect x="489" y="99" width="10" height="23" rx="2" fill="${YEL}" ${ln(2)}/>
       <rect x="504" y="94" width="11" height="28" rx="2" fill="${LILA}" ${ln(2)} transform="rotate(16 504 122)"/><g transform="translate(530 92) scale(.95)">${CHEESE}</g>
       <rect x="450" y="150" width="52" height="7" rx="2" fill="${BLUE}" ${ln(2)}/><rect x="454" y="143" width="46" height="7" rx="2" fill="${RED}" ${ln(2)}/><rect x="451" y="136" width="50" height="7" rx="2" fill="${YEL}" ${ln(2)}/><circle cx="540" cy="150" r="11" fill="${GRN}" ${ln(2)}/><path d="M531 145q9 6 18 0" fill="none" ${ln(1.6)}/>` },
    { id: 'r_spiel', cat: 'moebel', slot: 'regal', de: 'Spielzeugregal', ko: '장난감 선반', p: 9, svg:
      `${shelf}<circle cx="463" cy="108" r="13" fill="${RED}" ${ln(2.5)}/><path d="M451 103q12 6 24 0M452 114q11-4 22 0" fill="none" stroke="#fff" stroke-width="3"/>
       <rect x="486" y="102" width="20" height="20" rx="3" fill="${YEL}" ${ln(2)}/><rect x="508" y="102" width="20" height="20" rx="3" fill="${BLUE}" ${ln(2)}/><rect x="497" y="82" width="20" height="20" rx="3" fill="${GRN}" ${ln(2)}/><path d="M${starPath(507, 92, 6, 2.6).slice(1)}" fill="#fff"/>
       <path d="M546 122l10-30 10 30z" fill="${LILA}" ${ln(2)}/><circle cx="556" cy="90" r="3" fill="${K}"/>
       <rect x="452" y="142" width="40" height="14" rx="5" fill="${RED}" ${ln(2)}/><path d="M460 142l6-9h14l5 9" fill="${BLUE}" ${ln(2)}/><circle cx="462" cy="158" r="5" fill="${K}"/><circle cx="483" cy="158" r="5" fill="${K}"/>
       <ellipse cx="538" cy="146" rx="15" ry="5" fill="${YEL}" ${ln(2)}/><path d="M523 146v12q15 8 30 0v-12" fill="${YEL}" ${ln(2)}/><path d="M528 151l6 8M540 152l5 8" ${ln(1.6)}/>` },
    { id: 't_tisch', cat: 'moebel', slot: 'tisch', de: 'Tisch', ko: '탁자', p: 5, svg:
      `<rect x="165" y="280" width="10" height="46" fill="${WOOD_D}" ${ln()}/><ellipse cx="170" cy="330" rx="24" ry="6" fill="${WOOD_D}" ${ln()}/><ellipse cx="170" cy="278" rx="50" ry="11" fill="${WOOD}" ${ln()}/>
       <ellipse cx="158" cy="273" rx="19" ry="5" fill="#fff" ${ln(2.5)}/><g transform="translate(144 248) scale(.75)">${CHEESE}</g><path d="M186 256h15l-2 17h-11z" fill="${BLUE}" ${ln(2.5)}/><path d="M201 260q7 1 1 9" fill="none" ${ln(2.5)}/>` },
    { id: 't_kiste', cat: 'moebel', slot: 'tisch', de: 'Spielzeugkiste', ko: '장난감 상자', p: 6, svg:
      `<circle cx="148" cy="264" r="14" fill="${BLUE}" ${ln(2.5)}/><path d="M135 260q13 7 26 0" fill="none" stroke="#fff" stroke-width="3"/><rect x="164" y="254" width="20" height="20" rx="3" fill="${YEL}" ${ln(2.5)} transform="rotate(-12 174 264)"/>
       <path d="M196 282l6-38" ${ln(3)}/><path d="${starPath(203, 240, 11, 4.6)}" fill="${YEL}" ${ln(2.2)}/>
       <rect x="126" y="282" width="90" height="50" rx="6" fill="${RED}" ${ln()}/><rect x="122" y="274" width="98" height="14" rx="5" fill="${RED_D}" ${ln()}/><circle cx="150" cy="308" r="7" fill="#fff" ${ln(2)}/><path d="${starPath(186, 308, 9, 4)}" fill="${YEL}" ${ln(2)}/>` },

    /* Deko */
    { id: 'f_rot', cat: 'deko', slot: 'fenster', de: 'Fenster mit Vorhang', ko: '빨간 커튼 창문', p: 4, svg:
      win('#CFE8FF', `<circle cx="132" cy="78" r="12" fill="${YEL}" ${ln(2)}/><path d="M66 92q2-10 12-8q4-8 13-3q9-1 8 9z" fill="#fff" ${ln(2)}/><path d="M52 140q30-18 53-6q30-16 53 0v22H52z" fill="${GRN}" ${ln(2)}/>`) + curtains(RED) },
    { id: 'f_nacht', cat: 'deko', slot: 'fenster', de: 'Sternenfenster', ko: '별밤 창문', p: 6, svg:
      win('#40508F', `<path d="M138 68a13 13 0 1 0 6 22a11 11 0 1 1-6-22z" fill="${YEL_L}" ${ln(2)}/><path d="${starPath(74, 74, 6, 2.5)}${starPath(90, 128, 5, 2)}${starPath(130, 128, 6, 2.5)}${starPath(70, 116, 4, 1.7)}" fill="${YEL}"/>`) +
      curtains(BLUE, `<g fill="#fff" opacity=".9"><circle cx="54" cy="70" r="3"/><circle cx="62" cy="104" r="3"/><circle cx="52" cy="140" r="3"/><circle cx="156" cy="72" r="3"/><circle cx="148" cy="108" r="3"/><circle cx="158" cy="146" r="3"/></g>`) },
    { id: 'f_rund', cat: 'deko', slot: 'fenster', de: 'Rundes Fenster', ko: '동그란 창문', p: 8, svg:
      `<circle cx="105" cy="100" r="60" fill="${WOOD}" ${ln()}/><circle cx="105" cy="100" r="48" fill="#CFE8FF" ${ln()}/><path d="M64 122q20-20 41-6q22-16 41 6a48 48 0 0 1-82 0z" fill="${GRN}" ${ln(2)}/><circle cx="126" cy="78" r="9" fill="${YEL}" ${ln(2)}/>
       <path d="M105 52v96M57 100h96" ${ln()}/><path d="M76 164q29 12 58 0" fill="none" ${ln(2.5)}/>${flower(84, 160, PINK, .6)}${flower(105, 165, '#fff', .6)}${flower(126, 160, BLUE, .6)}` },
    { id: 'b_kaese', cat: 'deko', slot: 'bild', de: 'Käsebild', ko: '치즈 그림', p: 3, svg:
      frame(`<rect x="217" y="63" width="66" height="54" fill="#E7F2FF"/><g transform="translate(228 66) scale(1.1)">${CHEESE}</g>`) },
    { id: 'b_berg', cat: 'deko', slot: 'bild', de: 'Bergbild', ko: '산 그림', p: 4, svg:
      frame(`<rect x="217" y="63" width="66" height="54" fill="#DDEEFF"/><circle cx="268" cy="77" r="7" fill="${YEL}"/><path d="M217 117l22-34 14 18 10-12 20 28z" fill="${GRN}" ${ln(2)}/><path d="M233 92l6-9 6 8z" fill="#fff"/>`) },
    { id: 'b_regen', cat: 'deko', slot: 'bild', de: 'Regenbogen', ko: '무지개 그림', p: 5, svg:
      frame(`<g fill="none" stroke-width="5"><path d="M226 112a24 24 0 0 1 48 0" stroke="${RED}"/><path d="M231 112a19 19 0 0 1 38 0" stroke="${YEL}"/><path d="M236 112a14 14 0 0 1 28 0" stroke="${GRN}"/><path d="M241 112a9 9 0 0 1 18 0" stroke="${BLUE}"/></g><path d="M222 110q2-6 8-4q4-4 8 1q4 3-2 5h-14z" fill="#fff" ${ln(1.6)}/>`) },
    { id: 'l_haenge', cat: 'deko', slot: 'lampe', de: 'Hängelampe', ko: '천장 등', p: 4, svg:
      `<path d="M335 0v40" ${ln(2.5)}/><ellipse cx="335" cy="88" rx="36" ry="16" fill="${YEL_L}" opacity=".45"/><circle cx="335" cy="76" r="8" fill="#FFF6C8" ${ln(2)}/><path d="M303 74Q303 40 335 40Q367 40 367 74Z" fill="${YEL}" ${ln()}/>` },
    { id: 'l_laterne', cat: 'deko', slot: 'lampe', de: 'Laterne', ko: '종이 등불', p: 6, svg:
      `<path d="M335 0v30" ${ln(2.5)}/><ellipse cx="335" cy="64" rx="34" ry="36" fill="${RED}" opacity=".18"/><ellipse cx="335" cy="64" rx="27" ry="30" fill="${RED}" ${ln()}/><path d="M335 34v60" ${ln(2)}/><ellipse cx="335" cy="64" rx="13" ry="30" fill="none" ${ln(2)}/>
       <rect x="322" y="28" width="26" height="8" rx="3" fill="${YEL}" ${ln(2.2)}/><rect x="322" y="91" width="26" height="8" rx="3" fill="${YEL}" ${ln(2.2)}/><path d="M335 99v8" ${ln(2)}/>` },
    { id: 'l_kette', cat: 'deko', slot: 'lampe', de: 'Lichterkette', ko: '꼬마전구 줄', p: 9, svg: lightBulbs },
    { id: 'te_rund', cat: 'deko', slot: 'teppich', de: 'Runder Teppich', ko: '동그란 깔개', p: 3, svg:
      `<ellipse cx="310" cy="362" rx="126" ry="36" fill="${RED}" ${ln()}/><ellipse cx="310" cy="362" rx="96" ry="25" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity=".8"/><ellipse cx="310" cy="362" rx="56" ry="13" fill="#FFB3A6"/>` },
    { id: 'te_streifen', cat: 'deko', slot: 'teppich', de: 'Streifenteppich', ko: '줄무늬 깔개', p: 5, svg:
      `<path d="M190 336v58M188 336l-8 0M188 346h-8M188 356h-8M188 366h-8M188 376h-8M188 386h-8M432 336v58M432 336h8M432 346h8M432 356h8M432 366h8M432 376h8M432 386h8" ${ln(2)}/>
       <rect x="190" y="334" width="242" height="62" rx="6" fill="${BLUE}" ${ln()}/><g opacity=".95"><rect x="216" y="335" width="22" height="60" fill="${YEL}"/><rect x="262" y="335" width="22" height="60" fill="#fff"/><rect x="308" y="335" width="22" height="60" fill="${GRN}"/><rect x="354" y="335" width="22" height="60" fill="#fff"/><rect x="400" y="335" width="16" height="60" fill="${YEL}"/></g><rect x="190" y="334" width="242" height="62" rx="6" fill="none" ${ln()}/>` },
    { id: 'te_punkte', cat: 'deko', slot: 'teppich', de: 'Punkteteppich', ko: '물방울 깔개', p: 6, svg:
      `<ellipse cx="310" cy="362" rx="126" ry="36" fill="${GRN}" ${ln()}/><g><circle cx="230" cy="358" r="7" fill="${YEL}"/><circle cx="262" cy="376" r="6" fill="#fff"/><circle cx="268" cy="344" r="5" fill="${RED}"/><circle cx="352" cy="344" r="6" fill="#fff"/><circle cx="360" cy="378" r="7" fill="${RED}"/><circle cx="394" cy="358" r="6" fill="${YEL}"/><circle cx="310" cy="388" r="5" fill="${BLUE}"/><circle cx="310" cy="338" r="4" fill="${BLUE}"/></g>` },
    { id: 'p_blume', cat: 'deko', slot: 'pflanze', de: 'Blumentopf', ko: '꽃 화분', p: 3, svg:
      `<path d="M61 286V240M61 272Q46 262 42 236M61 264Q78 254 82 228" fill="none" stroke="${GRN_D}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="50" cy="270" rx="9" ry="5" fill="${GRN}" ${ln(2)} transform="rotate(30 50 270)"/><ellipse cx="73" cy="264" rx="9" ry="5" fill="${GRN}" ${ln(2)} transform="rotate(-30 73 264)"/>
       ${flower(61, 236, PINK, .9)}${flower(41, 230, '#fff', .8)}${flower(82, 224, BLUE, .8)}${pot}` },
    { id: 'p_kaktus', cat: 'deko', slot: 'pflanze', de: 'Kaktus', ko: '선인장', p: 4, svg:
      `<path d="M52 266H41a9 9 0 0 1-9-9v-17a6 6 0 0 1 12 0v14h8z" fill="${GRN}" ${ln()}/><path d="M70 254h9v-18a6 6 0 0 1 12 0v21a9 9 0 0 1-9 9H70z" fill="${GRN}" ${ln()}/><rect x="48" y="216" width="26" height="74" rx="13" fill="${GRN}" ${ln()}/>
       <path d="M56 232l-3-2M66 246l3-2M56 262l-3-2M66 276l3-2M38 246l-3-1M86 242l3-1" ${ln(1.6)}/>${flower(61, 214, PINK, .55)}${pot}` },
    { id: 'p_sonne', cat: 'deko', slot: 'pflanze', de: 'Sonnenblume', ko: '해바라기', p: 6, svg:
      `<path d="M61 288V214" stroke="${GRN_D}" stroke-width="4.5" stroke-linecap="round"/><path d="M61 262Q40 254 34 236Q54 236 61 252M61 246Q82 238 90 222Q70 222 61 238" fill="${GRN}" ${ln(2.5)}/>
       ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="61" cy="196" rx="6.5" ry="11" fill="${YEL}" ${ln(2)} transform="rotate(${i * 30} 61 212)"/>`).join('')}<circle cx="61" cy="212" r="11" fill="#8A5A2B" ${ln(2.5)}/><circle cx="57" cy="209" r="1.6" fill="${YEL_L}"/><circle cx="65" cy="211" r="1.6" fill="${YEL_L}"/><circle cx="60" cy="216" r="1.6" fill="${YEL_L}"/>${pot}` },

    /* Kleidung (Mimi 그림 120×130 안) */
    { id: 'k_party', cat: 'kleid', slot: 'kopf', de: 'Partyhut', ko: '고깔모자', p: 5, svg:
      `<path d="M47 28L60 -4L73 28Z" fill="${BLUE}" ${ln(2.5)}/><circle cx="58" cy="12" r="2.6" fill="${YEL}"/><circle cx="64" cy="20" r="2.6" fill="${RED}"/><circle cx="54" cy="22" r="2.6" fill="#fff"/><circle cx="62" cy="5" r="2.2" fill="#fff"/><circle cx="60" cy="-5" r="5" fill="${RED}" ${ln(2)}/>` },
    { id: 'k_krone', cat: 'kleid', slot: 'kopf', de: 'Krone', ko: '왕관', p: 14, svg:
      `<path d="M42 31L39 7L51 18L60 3L69 18L81 7L78 31Z" fill="${YEL}" ${ln(2.5)}/><path d="M42 26H78" stroke="#E3A20B" stroke-width="2.5"/><circle cx="60" cy="22" r="3.4" fill="${RED}" ${ln(1.6)}/><circle cx="49" cy="23" r="2.5" fill="${BLUE}" ${ln(1.4)}/><circle cx="71" cy="23" r="2.5" fill="${GRN}" ${ln(1.4)}/><circle cx="39" cy="7" r="2.6" fill="#fff" ${ln(1.4)}/><circle cx="60" cy="3" r="2.6" fill="#fff" ${ln(1.4)}/><circle cx="81" cy="7" r="2.6" fill="#fff" ${ln(1.4)}/>` },
    { id: 'k_muetze', cat: 'kleid', slot: 'kopf', de: 'Mütze', ko: '털모자', p: 6, svg:
      `<path d="M40 33C40 8 80 8 80 33Z" fill="${RED}" ${ln(2.5)}/><path d="M50 14v18M60 11v21M70 14v18" stroke="${RED_D}" stroke-width="2.4"/><rect x="36" y="27" width="48" height="10" rx="5" fill="${RED_D}" ${ln(2.5)}/><circle cx="60" cy="7" r="6.5" fill="#fff" ${ln(2.2)}/>` },
    { id: 'k_kranz', cat: 'kleid', slot: 'kopf', de: 'Blumenkranz', ko: '꽃 화관', p: 8, svg: kranz },
    { id: 'g_brille', cat: 'kleid', slot: 'gesicht', de: 'Brille', ko: '안경', p: 7, svg:
      `<g fill="#fff" fill-opacity=".22" stroke="#C4553C" stroke-width="2.8"><circle cx="47" cy="54" r="10.5"/><circle cx="73" cy="54" r="10.5"/></g><path d="M57.5 53q2.5-3 5 0M36.5 51L28 47M83.5 51L92 47" fill="none" stroke="#C4553C" stroke-width="2.8" stroke-linecap="round"/>` },
    { id: 'g_sonne', cat: 'kleid', slot: 'gesicht', de: 'Sonnenbrille', ko: '선글라스', p: 9, svg:
      `<rect x="35" y="46" width="23" height="16" rx="7" fill="#2E2418" ${ln(2.2)}/><rect x="62" y="46" width="23" height="16" rx="7" fill="#2E2418" ${ln(2.2)}/><path d="M58 50h4M35 50L27 46M85 50L93 46" ${ln(2.4)}/><path d="M40 50l5 0M67 50l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>` },
    { id: 'h_schal', cat: 'kleid', slot: 'hals', de: 'Schal', ko: '목도리', p: 6, svg:
      `<path d="M37 80Q60 94 83 80L85 89Q60 103 35 89Z" fill="${GRN}" ${ln(2.5)}/><path d="M64 92L70 114L80 111L75 89Z" fill="${GRN}" ${ln(2.5)}/><path d="M68 99l8-2M70 105l8-2M47 86l2 7M57 89l1 7M73 88l-1 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>` },
    { id: 'h_kette', cat: 'kleid', slot: 'hals', de: 'Käsekette', ko: '치즈 목걸이', p: 7, svg:
      `<path d="M42 82Q60 104 78 82" fill="none" stroke="${K}" stroke-width="1.6"/><g fill="#fff" ${ln(1.2)}><circle cx="46" cy="88" r="2.2"/><circle cx="51" cy="93" r="2.2"/><circle cx="69" cy="93" r="2.2"/><circle cx="74" cy="88" r="2.2"/></g><g transform="translate(51 92) scale(.45)">${CHEESE}</g>` },
    { id: 'a_ballon', cat: 'kleid', slot: 'hand', de: 'Luftballon', ko: '풍선', p: 7, svg:
      `<path d="M90 100C100 82 98 50 112 20" fill="none" stroke="${K}" stroke-width="1.5"/><ellipse cx="113" cy="4" rx="12" ry="15" fill="${RED}" ${ln(2.5)}/><path d="M110 19.5l3-3 3 3z" fill="${RED}" ${ln(1.5)}/><ellipse cx="108" cy="-1" rx="3" ry="5" fill="#fff" opacity=".6"/>` },
    { id: 'a_stab', cat: 'kleid', slot: 'hand', de: 'Zauberstab', ko: '요술 지팡이', p: 9, vb: '82 50 44 54', svg:
      `<path d="M90 100L105 72" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/><path d="M91.5 97L103 75" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="${starPath(107, 66, 10, 4.3)}" fill="${YEL}" ${ln(2.2)}/><path d="M118 54l3-3M96 56l-3-3M121 70h4" ${ln(1.8)}/>` },
  ];
  /* ── Advent (크리스마스 세트): 있던 자리에 들어가는 물건 + 선물 자리 ── */
  const snow = pts => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('');
  ITEMS.push(
    { id: 'x_baum', cat: 'deko', slot: 'pflanze', de: 'Weihnachtsbaum', tab: 'fest', ko: '크리스마스트리', p: 12, svg:
      `<rect x="55" y="296" width="12" height="16" fill="${WOOD_D}" ${ln(2.5)}/>
       <path d="M61 238L22 300H100Z" fill="#4E9A5E" ${ln()}/><path d="M61 212L30 262H92Z" fill="#5FAF6F" ${ln()}/><path d="M61 190L38 228H84Z" fill="#6FBF7E" ${ln()}/>
       <path d="M40 286q21 8 46-6M44 252q17 7 36-4" fill="none" stroke="${YEL}" stroke-width="2.6" stroke-linecap="round"/>
       <circle cx="48" cy="270" r="4.5" fill="${RED}" ${ln(1.8)}/><circle cx="76" cy="292" r="4.5" fill="${BLUE}" ${ln(1.8)}/><circle cx="74" cy="240" r="4" fill="${YEL}" ${ln(1.8)}/><circle cx="52" cy="236" r="3.6" fill="${BLUE}" ${ln(1.8)}/><circle cx="62" cy="210" r="3.6" fill="${RED}" ${ln(1.8)}/><circle cx="34" cy="294" r="4" fill="${YEL}" ${ln(1.8)}/>
       <path d="${starPath(61, 186, 12, 5)}" fill="${YEL}" ${ln(2.2)}/>
       <path d="M40 310H82L77 336H45Z" fill="${RED}" ${ln()}/><path d="M42 318H80" stroke="#fff" stroke-width="3"/>` },
    { id: 'x_fenster', cat: 'deko', slot: 'fenster', de: 'Schneefenster', tab: 'fest', ko: '눈 오는 창문', p: 8, svg:
      win('#3F5A94', `${snow([[64, 66, 2.6], [88, 80, 2], [120, 64, 2.4], [146, 84, 2.6], [72, 104, 2.2], [98, 118, 2.6], [134, 108, 2], [116, 92, 1.8], [62, 128, 2], [150, 126, 2.4]])}
        <path d="M52 138q28-12 53-4q28-12 53-2v24H52z" fill="#fff" ${ln(2)}/><circle cx="134" cy="128" r="7" fill="#fff" ${ln(1.8)}/><circle cx="134" cy="116" r="5" fill="#fff" ${ln(1.8)}/><path d="M134 116l6 1.5-6 1.5z" fill="#F08A3C"/>`) +
      curtains(GRN, `<g fill="#fff"><circle cx="54" cy="70" r="3"/><circle cx="62" cy="104" r="3"/><circle cx="52" cy="140" r="3"/><circle cx="156" cy="72" r="3"/><circle cx="148" cy="108" r="3"/><circle cx="158" cy="146" r="3"/></g>`) },
    { id: 'x_stern', cat: 'deko', slot: 'lampe', de: 'Weihnachtsstern', tab: 'fest', ko: '별 장식', p: 6, svg:
      `<path d="M335 0v32" ${ln(2.5)}/><circle cx="335" cy="64" r="40" fill="${YEL_L}" opacity=".35"/><path d="${starPath(335, 66, 32, 14)}" fill="${YEL}" ${ln()}/><path d="${starPath(335, 66, 14, 6)}" fill="${YEL_L}"/>` },
    { id: 'x_advent', cat: 'moebel', slot: 'tisch', de: 'Adventskranz', tab: 'fest', ko: '대림절 초 화환', p: 8, svg:
      `<rect x="165" y="280" width="10" height="46" fill="${WOOD_D}" ${ln()}/><ellipse cx="170" cy="330" rx="24" ry="6" fill="${WOOD_D}" ${ln()}/><ellipse cx="170" cy="280" rx="50" ry="11" fill="${WOOD}" ${ln()}/>
       ${[146, 161, 179, 194].map((x, i) => `<rect x="${x - 4}" y="${i % 3 ? 244 : 248}" width="8" height="${i % 3 ? 28 : 24}" rx="2" fill="${RED}" ${ln(2.2)}/><path d="M${x} ${i % 3 ? 232 : 236}q-5 7 0 10q5-3 0-10z" fill="${YEL}" ${ln(1.6)}/>`).join('')}
       <ellipse cx="170" cy="272" rx="38" ry="10" fill="#5FAF6F" ${ln()}/><ellipse cx="170" cy="271" rx="20" ry="4" fill="${WOOD}" ${ln(2)}/>
       <circle cx="138" cy="274" r="3" fill="${RED}"/><circle cx="160" cy="280" r="3" fill="${RED}"/><circle cx="186" cy="279" r="3" fill="${RED}"/><circle cx="202" cy="272" r="3" fill="${RED}"/>` },
    { id: 'x_bild', cat: 'deko', slot: 'bild', de: 'Schneemann', tab: 'fest', ko: '눈사람 그림', p: 5, svg:
      frame(`<rect x="217" y="63" width="66" height="54" fill="#DDEEFF"/>${snow([[226, 72, 1.8], [274, 70, 2], [266, 86, 1.6], [230, 94, 1.6]])}<path d="M217 108q33-8 66 0v9h-66z" fill="#fff"/>
        <circle cx="250" cy="102" r="12" fill="#fff" ${ln(2)}/><circle cx="250" cy="83" r="8.5" fill="#fff" ${ln(2)}/><rect x="243" y="66" width="14" height="10" fill="${K}"/><rect x="239" y="75" width="22" height="3" fill="${K}"/>
        <circle cx="247" cy="82" r="1.3" fill="${K}"/><circle cx="253" cy="82" r="1.3" fill="${K}"/><path d="M250 85l7 1.6-7 1.6z" fill="#F08A3C"/><circle cx="250" cy="98" r="1.4" fill="${K}"/><circle cx="250" cy="105" r="1.4" fill="${K}"/>`) },
    { id: 'x_geschenk', cat: 'deko', slot: 'geschenk', de: 'Geschenk', tab: 'fest', ko: '선물 상자', p: 7, svg:
      `<rect x="34" y="364" width="52" height="42" rx="3" fill="${RED}" ${ln()}/><rect x="31" y="356" width="58" height="12" rx="3" fill="${RED_D}" ${ln()}/><path d="M60 356v50" stroke="${YEL}" stroke-width="7"/><path d="M60 356v50" fill="none" ${ln(1.5)} stroke-dasharray="0"/>
       <path d="M60 356c-12-14-24-4-12 0zM60 356c12-14 24-4 12 0z" fill="${YEL}" ${ln(2.2)}/>
       <rect x="92" y="378" width="36" height="28" rx="3" fill="${BLUE}" ${ln()}/><path d="M92 390h36M110 378v28" stroke="#fff" stroke-width="5"/><path d="M110 378c-8-9-16-2-8 0zM110 378c8-9 16-2 8 0z" fill="#fff" ${ln(2)}/>` },
    { id: 'x_muetze', cat: 'kleid', slot: 'kopf', de: 'Weihnachtsmütze', tab: 'fest', ko: '산타 모자', p: 7, svg:
      `<path d="M40 31Q44 2 70 4Q88 6 94 26L86 28Q80 16 76 31Z" fill="${RED}" ${ln(2.5)}/><rect x="36" y="26" width="48" height="10" rx="5" fill="#fff" ${ln(2.5)}/><circle cx="92" cy="28" r="6" fill="#fff" ${ln(2.2)}/>` },
    { id: 'x_geweih', cat: 'kleid', slot: 'kopf', de: 'Rentiergeweih', tab: 'fest', ko: '사슴뿔 머리띠', p: 9, svg:
      (() => { const a = 'M46 24L40 4M42 12L32 8M41 7L46 -2M74 24L80 4M78 12L88 8M79 7L74 -2';
        return `<path d="${a}" fill="none" stroke="${K}" stroke-width="7.5" stroke-linecap="round"/><path d="${a}" fill="none" stroke="#C08A55" stroke-width="4" stroke-linecap="round"/><path d="M38 31Q60 8 82 31" fill="none" stroke="${K}" stroke-width="6.5" stroke-linecap="round"/><path d="M38 31Q60 8 82 31" fill="none" stroke="${RED}" stroke-width="3.5" stroke-linecap="round"/>`; })() },
  );

  /* ── Freunde: Mimi의 동물 친구 — 저마다 제 자리(FSLOTS)에 살고, 누르면 인사 ── */
  const spikes = (cx, cy, rx, ry, n) => { let d = ''; for (let i = 0; i <= n; i++) { const a = Math.PI + i * Math.PI / n, r = i % 2 ? 1.28 : 1; d += (i ? 'L' : 'M') + (cx + rx * r * Math.cos(a)).toFixed(1) + ' ' + (cy + ry * r * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  const FSLOTS = {
    f_schnecke: { box: [146, 366, 70, 46], dx: -14 }, f_igel: { box: [446, 360, 88, 54] }, f_ente: { box: [532, 344, 64, 68] },
    f_hase: { box: [186, 316, 58, 96], dx: 12 }, f_frosch: { box: [390, 364, 60, 48] }, f_eule: { box: [500, 6, 84, 76] },
  };
  const FORDER = ['f_eule', 'f_hase', 'f_schnecke', 'f_frosch', 'f_igel', 'f_ente'];
  ITEMS.push(
    { id: 'fr_schnecke', cat: 'freund', slot: 'f_schnecke', de: 'Schnecke', ko: '달팽이', p: 6, hi: 'Hallo! Ich bin die Schnecke. Ich bin ganz langsam.', svg:
      `<path d="M150 406q4-12 18-10h34q8 0 10 6l2 4q-2 4-8 4H156q-6 0-6-4z" fill="#E8D6A8" ${ln(2.5)}/><path d="M200 398l4-16M207 399l8-14" ${ln(2.2)}/><circle cx="204" cy="381" r="2.6" fill="${K}"/><circle cx="215" cy="384" r="2.6" fill="${K}"/>
       <circle cx="178" cy="386" r="17" fill="#F2B36B" ${ln()}/><path d="M178 386a5 5 0 1 1 5 5a10 10 0 1 1-12-12" fill="none" ${ln(2.4)}/><path d="M207 403q3 2 6 0" fill="none" ${ln(1.6)}/>` },
    { id: 'fr_igel', cat: 'freund', slot: 'f_igel', de: 'Igel', ko: '고슴도치', p: 8, hi: 'Hallo! Ich bin der Igel. Pieks!', svg:
      `<path d="${spikes(496, 398, 34, 26, 16)}" fill="#7A5A3E" ${ln(2.5)}/><ellipse cx="496" cy="400" rx="30" ry="12" fill="#A07A56" ${ln(2.5)}/>
       <path d="M476 390q-22 2-26 12q8 6 26 4z" fill="#EBCFA6" ${ln(2.5)}/><circle cx="450" cy="402" r="3.4" fill="${K}"/><circle cx="465" cy="395" r="2.4" fill="${K}"/><circle cx="468" cy="402" r="3" fill="${PINK}" opacity=".8"/>
       <ellipse cx="478" cy="410" rx="6" ry="3.5" fill="#EBCFA6" ${ln(2)}/><ellipse cx="514" cy="410" rx="6" ry="3.5" fill="#EBCFA6" ${ln(2)}/>` },
    { id: 'fr_ente', cat: 'freund', slot: 'f_ente', de: 'Ente', ko: '오리', p: 10, hi: 'Quak! Ich bin die Ente. Ich schwimme gern.', svg:
      `<path d="M546 392q0-14 20-16q20 0 28 10q-2 22-26 22q-22 0-22-16z" fill="${YEL_L}" ${ln()}/><path d="M562 390q12-2 18 8q-12 4-18-8z" fill="${YEL}" ${ln(2.2)}/>
       <circle cx="552" cy="368" r="13" fill="${YEL_L}" ${ln()}/><path d="M540 368q-10 0-12 5q6 4 13 1z" fill="#F08A3C" ${ln(2.2)}/><circle cx="550" cy="364" r="2.6" fill="${K}"/><circle cx="557" cy="371" r="3" fill="${PINK}" opacity=".7"/>` },
    { id: 'fr_hase', cat: 'freund', slot: 'f_hase', de: 'Hase', ko: '토끼', p: 12, hi: 'Hallo! Ich bin der Hase. Ich hüpfe gern.', svg:
      `<ellipse cx="206" cy="336" rx="6.5" ry="18" fill="#fff" ${ln(2.5)} transform="rotate(-8 206 336)"/><ellipse cx="224" cy="336" rx="6.5" ry="18" fill="#fff" ${ln(2.5)} transform="rotate(8 224 336)"/>
       <ellipse cx="206" cy="337" rx="2.6" ry="11" fill="${PINK}" transform="rotate(-8 206 337)"/><ellipse cx="224" cy="337" rx="2.6" ry="11" fill="${PINK}" transform="rotate(8 224 337)"/>
       <ellipse cx="215" cy="391" rx="21" ry="17" fill="#fff" ${ln()}/><circle cx="215" cy="364" r="15" fill="#fff" ${ln()}/><circle cx="209" cy="362" r="2.4" fill="${K}"/><circle cx="221" cy="362" r="2.4" fill="${K}"/>
       <path d="M212.5 368h5l-2.5 3z" fill="${PINK}" ${ln(1.4)}/><circle cx="204" cy="369" r="3" fill="${PINK}" opacity=".7"/><circle cx="226" cy="369" r="3" fill="${PINK}" opacity=".7"/>
       <ellipse cx="204" cy="406" rx="7" ry="4" fill="#fff" ${ln(2.2)}/><ellipse cx="226" cy="406" rx="7" ry="4" fill="#fff" ${ln(2.2)}/>` },
    { id: 'fr_frosch', cat: 'freund', slot: 'f_frosch', de: 'Frosch', ko: '개구리', p: 14, hi: 'Quak, quak! Ich bin der Frosch. Ich springe hoch.', svg:
      `<ellipse cx="398" cy="404" rx="9" ry="5" fill="${GRN}" ${ln(2.2)}/><ellipse cx="442" cy="404" rx="9" ry="5" fill="${GRN}" ${ln(2.2)}/><ellipse cx="420" cy="394" rx="25" ry="15" fill="${GRN}" ${ln()}/>
       <circle cx="408" cy="378" r="8" fill="${GRN}" ${ln(2.5)}/><circle cx="432" cy="378" r="8" fill="${GRN}" ${ln(2.5)}/><circle cx="408" cy="378" r="4.6" fill="#fff"/><circle cx="432" cy="378" r="4.6" fill="#fff"/><circle cx="409" cy="379" r="2.4" fill="${K}"/><circle cx="433" cy="379" r="2.4" fill="${K}"/>
       <path d="M408 394q12 8 24 0" fill="none" ${ln(2.2)}/><circle cx="403" cy="392" r="3" fill="${PINK}" opacity=".7"/><circle cx="437" cy="392" r="3" fill="${PINK}" opacity=".7"/>` },
    { id: 'fr_eule', cat: 'freund', slot: 'f_eule', de: 'Eule', ko: '부엉이', p: 16, hi: 'Huhu! Ich bin die Eule. Ich bin wach in der Nacht.', svg:
      `<path d="M504 74H580" stroke="${WOOD_D}" stroke-width="6" stroke-linecap="round"/><path d="M504 74H580" fill="none" ${ln(1.5)}/><ellipse cx="574" cy="68" rx="7" ry="3.5" fill="${GRN}" ${ln(1.8)} transform="rotate(-25 574 68)"/><ellipse cx="510" cy="68" rx="7" ry="3.5" fill="${GRN}" ${ln(1.8)} transform="rotate(25 510 68)"/>
       <path d="M526 22l2-12 8 8M554 22l-2-12-8 8" fill="#B58A63" ${ln(2.4)}/><ellipse cx="540" cy="46" rx="21" ry="26" fill="#B58A63" ${ln()}/><ellipse cx="540" cy="54" rx="12" ry="15" fill="#EBD3AE" ${ln(2)}/>
       <path d="M533 54l3 3 4-3 4 3 3-3M533 62l3 3 4-3 4 3 3-3" fill="none" stroke="#C9A77E" stroke-width="1.8" stroke-linecap="round"/>
       <circle cx="532" cy="36" r="7.5" fill="#fff" ${ln(2.2)}/><circle cx="548" cy="36" r="7.5" fill="#fff" ${ln(2.2)}/><circle cx="533" cy="37" r="3.4" fill="${K}"/><circle cx="547" cy="37" r="3.4" fill="${K}"/><path d="M537 42h6l-3 5z" fill="${YEL}" ${ln(1.6)}/>
       <path d="M533 72v4M537 72v4M543 72v4M547 72v4" ${ln(2.2)}/>` },
  );

  /* ── Mimis Skiberg (스키장): 방 말고 두 번째 장소. 물건 자리(BSLOTS)와 겨울 옷 ── */
  const ICE = '#EAF4FD', ICE_D = '#C9DFF2', STEEL = '#8FA2B6';
  // 뼈대 선: 굵은 테두리 위에 색 선
  const pole = (d, col, w = 5) => `<path d="${d}" fill="none" ${ln(w + 4)}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const BSLOTS = {
    b_himmel: { cat: 'berg', box: [212, 6, 88, 116], de: 'Etwas für den Himmel' },
    b_lift: { cat: 'berg', box: [392, 26, 196, 180], hint: [424, 62, 130, 116], de: 'Ein Skilift' },
    b_huette: { cat: 'berg', box: [10, 114, 180, 160], de: 'Eine Hütte' },
    b_iglu: { cat: 'berg', box: [396, 206, 128, 88], de: 'Ein Iglu' },
    b_feuer: { cat: 'berg', box: [70, 282, 104, 80], de: 'Ein Lagerfeuer' },
    b_schlitten: { cat: 'berg', box: [394, 300, 120, 62], de: 'Ein Schlitten' },
    b_mann: { cat: 'berg', box: [518, 206, 80, 146], de: 'Ein Schneemann' },
  };
  const BORDER = ['b_himmel', 'b_lift', 'b_huette', 'b_iglu', 'b_mann', 'b_feuer', 'b_schlitten'];
  ITEMS.push(
    { id: 's_huette', cat: 'berg', slot: 'b_huette', de: 'Skihütte', ko: '스키 오두막', p: 18, svg:
      `<rect x="134" y="126" width="17" height="38" fill="#B0593F" ${ln()}/><g fill="#fff" opacity=".9"><circle cx="146" cy="114" r="6"/><circle cx="156" cy="103" r="8"/><circle cx="170" cy="92" r="10"/></g>
       <path d="M34 188L100 134L166 188V268H34Z" fill="${WOOD}" ${ln()}/><path d="M36 206H164M36 226H164M36 247H164" stroke="${WOOD_D}" stroke-width="3"/>
       <rect x="84" y="220" width="32" height="48" rx="3" fill="#A56A3E" ${ln()}/><circle cx="109" cy="245" r="2.4" fill="${YEL}"/>
       ${[44, 126].map(x => `<rect x="${x}" y="210" width="30" height="28" rx="2" fill="${YEL_L}" ${ln()}/><path d="M${x + 15} 210v28M${x} 224h30" ${ln(2)}/><path d="M${x - 3} 240h36" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`).join('')}
       <circle cx="100" cy="180" r="9" fill="${YEL_L}" ${ln(2.5)}/>
       <path d="M13 190L100 118L187 190Q180 203 168 194Q156 204 146 188L100 150L54 188Q44 204 32 194Q20 203 13 190Z" fill="#fff" ${ln()}/>` },
    { id: 's_lift', cat: 'berg', slot: 'b_lift', de: 'Skilift', ko: '리프트', p: 20, svg:
      `<path d="M380 92L610 33" fill="none" ${ln(3)}/>${pole('M440 80V204M427 80H453', STEEL)}${pole('M560 49V190M547 49H573', STEEL)}
       <path d="M500 61V82" ${ln(3)}/><path d="M492 63h16" ${ln(4)}/><path d="M476 90Q476 82 484 82H516Q524 82 524 90V114Q524 124 514 124H486Q476 124 476 114Z" fill="${RED}" ${ln()}/><rect x="482" y="88" width="15" height="17" rx="3" fill="#DDF0FF" ${ln(2)}/><rect x="503" y="88" width="15" height="17" rx="3" fill="#DDF0FF" ${ln(2)}/><path d="M478 112h44" stroke="#fff" stroke-width="3"/>` },
    { id: 's_iglu', cat: 'berg', slot: 'b_iglu', de: 'Iglu', ko: '이글루', p: 14, svg:
      `<path d="M404 288C404 232 432 212 460 212C488 212 516 232 516 288Z" fill="${ICE}" ${ln()}/><path d="M407 266H513M412 244H508M428 224H492M432 266v22M488 266v22M422 244v22M498 244v22M446 224v20M474 224v20M460 212v12" stroke="#A9C8E4" stroke-width="2.6" fill="none"/>
       <path d="M436 290V268A24 25 0 0 1 484 268V290Z" fill="${ICE_D}" ${ln()}/><path d="M445 290V270A15 16 0 0 1 475 270V290Z" fill="#5B7FA8" ${ln(2.5)}/>` },
    { id: 's_mann', cat: 'berg', slot: 'b_mann', de: 'Schneemann', ko: '큰 눈사람', p: 8, svg:
      `<path d="M534 288L520 272M534 288l-13 1M582 288L596 270M582 288l13-1" ${ln(3)}/><circle cx="558" cy="322" r="28" fill="#fff" ${ln()}/><circle cx="558" cy="282" r="21" fill="#fff" ${ln()}/><circle cx="558" cy="248" r="16.5" fill="#fff" ${ln()}/>
       <rect x="546" y="212" width="24" height="20" fill="#4A433C" ${ln(2.5)}/><path d="M538 233h40" ${ln(5)}/><path d="M546 226h24" stroke="${RED}" stroke-width="5"/>
       <circle cx="552" cy="245" r="2" fill="${K}"/><circle cx="564" cy="245" r="2" fill="${K}"/><path d="M558 249l13 3-13 3z" fill="#F08A3C" ${ln(1.6)}/><path d="M550 257q8 5 15 1" fill="none" ${ln(1.8)}/>
       <path d="M543 264q15 8 30 0l-1 8q-14 7-28 0z" fill="${RED}" ${ln(2.2)}/><path d="M565 271l8 18 7-3-7-17z" fill="${RED}" ${ln(2.2)}/><circle cx="556" cy="288" r="2.4" fill="${K}"/><circle cx="557" cy="312" r="2.4" fill="${K}"/><circle cx="557" cy="326" r="2.4" fill="${K}"/>` },
    { id: 's_feuer', cat: 'berg', slot: 'b_feuer', de: 'Lagerfeuer', ko: '모닥불', p: 10, svg:
      `<ellipse cx="122" cy="350" rx="46" ry="9" fill="#D9C7A8" opacity=".7"/><path d="M122 288q24 24 18 42q-2 14-18 14q-17 0-19-15q-1-12 8-19q1 8 6 9q-3-16 5-31z" fill="#F08A3C" ${ln()}/><path d="M122 314q11 11 8 20q-2 8-9 8q-9 0-9-9q0-8 10-19z" fill="${YEL}"/>
       <g transform="rotate(12 122 346)"><rect x="86" y="341" width="72" height="11" rx="5" fill="#A56A3E" ${ln(2.5)}/></g><g transform="rotate(-12 122 346)"><rect x="86" y="341" width="72" height="11" rx="5" fill="${WOOD_D}" ${ln(2.5)}/><circle cx="153" cy="346.500" r="2.6" fill="${YEL_L}"/></g>` },
    { id: 's_schlitten', cat: 'berg', slot: 'b_schlitten', de: 'Schlitten', ko: '썰매', p: 12, svg:
      `${pole('M424 330V350M452 330V350M480 330V350', WOOD_D, 4)}${pole('M402 352H486Q510 352 508 326', WOOD, 5)}
       <rect x="402" y="320" width="92" height="11" rx="5" fill="${RED}" ${ln()}/><path d="M412 325.500h70" stroke="#fff" stroke-width="2.5"/><path d="M508 327q-8-14-24-10" fill="none" ${ln(2.4)}/>` },
    { id: 's_ballon', cat: 'berg', slot: 'b_himmel', de: 'Heißluftballon', ko: '열기구', p: 15, svg:
      `<path d="M244 82L249 100M268 82L263 100" ${ln(2)}/><path d="M256 10C282 10 294 28 294 46C294 64 274 74 268 84H244C238 74 218 64 218 46C218 28 230 10 256 10Z" fill="${YEL}" ${ln()}/>
       <path d="M256 10C240 16 234 30 234 46C234 64 244 74 248 84H264C268 74 278 64 278 46C278 30 272 16 256 10Z" fill="${RED}" ${ln(2)}/><path d="M256 10C249 18 247 32 247 46C247 62 251 74 253 84H259C261 74 265 62 265 46C265 32 263 18 256 10Z" fill="#fff" ${ln(2)}/>
       <rect x="246" y="100" width="20" height="16" rx="3" fill="${WOOD}" ${ln(2.5)}/><path d="M247 107h18" stroke="${WOOD_D}" stroke-width="2"/>` },
    /* 스키 옷 (방에서도 그대로 입고 있음) */
    { id: 'w_helm', cat: 'kleid', slot: 'kopf', de: 'Skihelm', tab: 'ski', ko: '스키 헬멧', p: 10, svg:
      `<path d="M33 38C31 2 89 2 87 38Q60 27 33 38Z" fill="${BLUE}" ${ln(2.8)}/><path d="M53 11Q60 8 67 11L66 29H54Z" fill="#fff" ${ln(1.8)}/><circle cx="44" cy="22" r="2.6" fill="#fff"/><circle cx="76" cy="22" r="2.6" fill="#fff"/>` },
    { id: 'w_brille', cat: 'kleid', slot: 'gesicht', de: 'Skibrille', tab: 'ski', ko: '스키 고글', p: 8, svg:
      `<path d="M27 50L36 52M93 50L84 52" ${ln(6)}/><path d="M44 43H76Q87 43 87 54Q87 65 76 65Q68 65 60 60Q52 65 44 65Q33 65 33 54Q33 43 44 43Z" fill="#F7A35C" fill-opacity=".62" ${ln(3)}/><path d="M42 49l7-2M41 55l3-1" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>` },
    { id: 'w_handschuhe', cat: 'kleid', slot: 'pfoten', de: 'Handschuhe', tab: 'ski', ko: '장갑', p: 6, svg:
      `<g transform="rotate(25 33 96)"><ellipse cx="33" cy="101" rx="8.500" ry="9" fill="${RED}" ${ln(2.5)}/><rect x="25" y="89" width="16" height="6" rx="3" fill="#fff" ${ln(2)}/></g><g transform="rotate(-25 87 96)"><ellipse cx="87" cy="101" rx="8.500" ry="9" fill="${RED}" ${ln(2.5)}/><rect x="79" y="89" width="16" height="6" rx="3" fill="#fff" ${ln(2)}/></g>` },
    { id: 'w_ski', cat: 'kleid', slot: 'fuss', de: 'Ski', tab: 'ski', ko: '스키', p: 12, svg:
      `${pole('M14 116Q15 126 25 126H55', BLUE, 4.5)}${pole('M106 116Q105 126 95 126H65', BLUE, 4.5)}` },
  );
  // 산에서 친구들이 앉는 곳(방 자리에서 옮기기)과 털모자 자리 [x, y, 크기, 색]
  const BFR = { f_schnecke: [-128, 0], f_igel: [-350, 2], f_hase: [8, 0], f_frosch: [4, 2], f_ente: [2, 2], f_eule: [-332, 100] };
  const BHAT = { f_schnecke: [178, 371, .8, BLUE], f_igel: [474, 389, .62, RED], f_hase: [215, 351, .78, GRN], f_frosch: [420, 381, .62, YEL], f_ente: [553, 357, .72, LILA], f_eule: [540, 23, .85, RED] };
  const beanie = ([x, y, s, col]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-15 0C-15-20 15-20 15 0Z" fill="${col}" ${ln(2.8)}/><rect x="-18" y="-4" width="36" height="8" rx="4" fill="#fff" ${ln(2.6)}/><circle cx="0" cy="-17" r="5" fill="#fff" ${ln(2.6)}/></g>`;
  const pine = (x, y, s, snowy = true) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-14" width="10" height="16" fill="${WOOD_D}" ${ln(2.5)}/><path d="M0-62L-36-10H36Z" fill="#4E9A5E" ${ln()}/><path d="M0-92L-29-42H29Z" fill="#5FAF6F" ${ln()}/><path d="M0-118L-21-74H21Z" fill="#6FBF7E" ${ln()}/>${snowy ? '<path d="M0-118L-10-97Q-4-92 0-98Q5-92 10-97ZM-29-42L-21-56Q-14-46-9-52Q-12-42-29-42ZM29-42L21-56Q14-46 9-52Q12-42 29-42ZM-36-10L-27-23Q-19-13-13-19Q-17-10-36-10ZM36-10L27-23Q19-13 13-19Q17-10 36-10Z" fill="#fff"/>' : ''}</g>`;

  const BY = Object.fromEntries(ITEMS.map(x => [x.id, x]));
  // 부정관사 붙인 이름: 'Ein Bett', 'Eine Krone', 'Ein rundes Fenster'
  const FEM = ['s_huette', 'w_brille', 'x_muetze', 'fr_schnecke', 'fr_ente', 'fr_eule', 't_kiste', 'l_haenge', 'l_laterne', 'l_kette', 'p_sonne', 'k_krone', 'k_muetze', 'g_brille', 'g_sonne', 'h_kette'];
  const ADJ = ['f_rund', 'te_rund'];
  const PLU = ['w_handschuhe', 'w_ski'];   // 여러 개: 관사 없이 'Ski!'
  const ein = x => PLU.includes(x.id) ? x.de : (FEM.includes(x.id) ? 'Eine ' : 'Ein ') + (ADJ.includes(x.id) ? x.de[0].toLowerCase() + x.de.slice(1) : x.de);
  const CATS = [['moebel', 'Möbel', '가구'], ['deko', 'Deko', '장식'], ['kleid', 'Kleidung', '옷'], ['fest', 'Advent', '크리스마스'], ['freunde', 'Freunde', '친구'], ['berg', 'Skiberg', '스키장'], ['ski', 'Skisachen', '스키 옷']];
  const TABS = { zimmer: ['moebel', 'deko', 'kleid', 'fest', 'freunde'], berg: ['berg', 'ski'] };
  const tabOf = x => x.tab || (x.cat === 'freund' ? 'freunde' : x.cat);
  const ALLS = Object.assign({}, SLOTS, BSLOTS);
  const boxOf = slot => (ALLS[slot] || FSLOTS[slot]).box;

  /* ── 화면 상태 ── */
  let scene = 'zimmer', tab = 'moebel', sel = null;   // sel: 아직 안 산 물건을 골라 둔 것 (방에 미리 보기)
  const previewOf = slot => sel && BY[sel].slot === slot && !room().owned.includes(sel) ? sel : null;

  /* ── 공개 함수 ── */
  // 하루 상한: 오늘의 복습(하루 첫 번)은 always=true 로 늘 받고, 자유 놀이는 S.cheeseMax 개까지 (기본 5, 0 = 제한 없음)
  const capOf = () => S.cheeseMax === undefined ? 5 : S.cheeseMax;
  function freeToday() { const R = room(); if (!R.free || R.free.d !== today()) R.free = { d: today(), n: 0 }; return R.free; }
  const cheeseFull = () => capOf() > 0 && freeToday().n >= capOf();
  function addCheese(n, always) {
    n = Math.max(0, Math.round(+n || 0));
    if (!always && n) {
      const f = freeToday();
      if (capOf() > 0) n = Math.min(n, Math.max(0, capOf() - f.n));
      f.n += n;
    }
    if (!n) return 0;
    room().cheese += n; save();
    return n;
  }
  function cheeseFullHTML() {
    css();
    return `<div class="room-earn room-full">${cheeseIcon()}<b>Käsekorb voll!</b><small class="ko">오늘 치즈는 다 모았어요. 내일 또!</small></div>`;
  }
  function cheeseHTML(n) {
    css();
    return `<div class="room-earn">${cheeseIcon()}<b>+${n} Käse</b><small class="ko">미미 방에서 써요</small></div>`;
  }
  function roomButton() {
    css();
    return `<button class="roombtn" aria-label="Mimis Zimmer">${roomIcon}${cheeseIcon()}<b>${room().cheese}</b></button>`;
  }
  const roomIcon = `<svg class="room-house" viewBox="0 0 32 32"><path d="M4 15L16 5L28 15" fill="none" stroke="${K}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 13V27H25V13" fill="#fff" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M13 27v-6a3 3 0 0 1 6 0v6" fill="${WOOD}" stroke="${K}" stroke-width="2.2"/></svg>`;
  function mimiAccessories() {
    if (!S || !S.room) return '';
    const w = Object.assign({}, S.room.wear);
    if (sel && BY[sel] && BY[sel].cat === 'kleid' && !S.room.owned.includes(sel) && document.querySelector('.room-scr')) w[BY[sel].slot] = sel;
    return ['fuss', 'hals', 'pfoten', 'gesicht', 'kopf', 'hand'].map(s => w[s] && BY[w[s]] ? `<g class="room-acc${w[s] === sel ? ' room-prev' : ''}" data-w="${s}">${BY[w[s]].svg}</g>` : '').join('');
  }

  /* ── 방 그리기 ── */
  function slotsSVG(order) {
    const R = room(); let o = '';
    for (const s of order) {
      const id = previewOf(s) || R.place[s], box = ALLS[s].box, hb = ALLS[s].hint || box;
      if (id && BY[id]) o += `<g class="room-slot${id === sel ? ' room-prev' : ''}" data-slot="${s}">${BY[id].svg}<rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="transparent"/></g>`;
      else if (!ALLS[s].opt) {
        const [x, y, w, h] = hb, cx = x + w / 2, cy = y + h / 2;
        const shape = ALLS[s].round ? `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2 - 6}" ry="${h / 2 - 8}"/>` : `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="14"/>`;
        o += `<g class="room-slot room-empty" data-slot="${s}">${shape}<circle cx="${cx}" cy="${cy}" r="13"/><path d="M${cx - 6} ${cy}h12M${cx} ${cy - 6}v12"/></g>`;
      }
    }
    return o;
  }
  // Skiberg: 하늘 · 먼 산 · 눈밭 · 나무. 방에 사는 친구들이 털모자를 쓰고 놀러 옴
  function bergSVG() {
    const R = room();
    let o = `<svg class="room-svg room-berg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="room-clip"><rect width="600" height="420" rx="26"/></clipPath></defs><g clip-path="url(#room-clip)">
      <rect width="600" height="420" fill="#CFE6FA"/><circle cx="58" cy="54" r="24" fill="${YEL_L}"/><g fill="#fff" opacity=".9"><path d="M96 74q2-13 16-11q6-13 21-6q14-3 14 11q10 2 7 11H92q-6-2 4-5z"/><path d="M330 34q2-10 12-8q6-10 17-4q11-2 11 8q8 2 5 8H326q-5-2 4-4z"/></g>
      <path d="M-20 250L96 84L190 214L300 100L404 226L500 120L630 250Z" fill="#A9C4E4"/><path d="M96 84L60 136L78 130L92 146L108 130L132 134ZM300 100L264 137L284 134L298 150L314 134L332 138ZM500 120L466 158L484 154L500 168L514 152L530 150Z" fill="#fff"/>
      <path d="M0 236Q120 186 260 226T600 190V420H0Z" fill="#EDF5FC"/>${pine(206, 262, 1.05)}${pine(330, 212, .5)}${pine(362, 222, .62)}${pine(585, 214, .6)}
      <path d="M0 268Q150 236 330 270T600 258V420H0Z" fill="#FBFDFF"/><path d="M0 268Q150 236 330 270T600 258" fill="none" stroke="#CFE0F0" stroke-width="3"/><path d="M30 392q60-16 130 0M350 350q50-12 96 0M420 404q70-14 140 2M190 300q30-8 58 0" fill="none" stroke="#D8E6F3" stroke-width="4" stroke-linecap="round"/>`;
    o += slotsSVG(BORDER);
    o += `<ellipse cx="310" cy="346" rx="52" ry="8" fill="#D8E6F3"/>` + mimiSVG('room-mimi').replace('<svg ', '<svg x="235" y="190" width="150" height="162" ');
    for (const f of FORDER) {
      const id = R.place[f]; if (!id || !BY[id]) continue;
      const [x, y, w, h] = FSLOTS[f].box, [dx, dy] = BFR[f];
      o += `<g class="room-friend" data-id="${id}" transform="translate(${dx} ${dy})"><g class="room-fr-in">${BY[id].svg}${beanie(BHAT[f])}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`;
    }
    const fl = [[40, 120], [110, 40], [180, 160], [240, 90], [320, 60], [390, 140], [455, 30], [520, 170], [570, 70], [290, 180], [70, 220], [480, 230]];
    o += `<g class="room-flakes" fill="#fff">${[0, -420].map(d => fl.map(([x, y], i) => `<circle cx="${x}" cy="${y * 1.7 + d}" r="${2 + i % 3}"/>`).join('')).join('')}</g>`;
    return o + `</g><rect x="1.5" y="1.5" width="597" height="417" rx="25" fill="none" ${ln()}/></svg>`;
  }
  function roomSVG() {
    if (scene === 'berg') return bergSVG();
    const R = room();
    let o = `<svg class="room-svg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="room-clip"><rect width="600" height="420" rx="26"/></clipPath></defs><g clip-path="url(#room-clip)">
      <rect width="600" height="420" fill="#FFF1DC"/>${Array.from({ length: 15 }, (_, i) => `<rect x="${i * 40 + 10}" width="18" height="284" fill="#FCE6C6"/>`).join('')}
      <rect y="284" width="600" height="136" fill="#E6C291"/><path d="M0 322H600M0 362H600M0 402H600M90 290v32M260 322v40M470 290v32M150 362v40M400 362v40M560 322v40" stroke="#D3AB74" stroke-width="2.5"/>
      <rect x="-4" y="276" width="608" height="12" fill="#F8EAD2" ${ln(2.5)}/>`;
    o += slotsSVG(ORDER);
    o += mimiSVG('room-mimi').replace('<svg ', '<svg x="235" y="186" width="150" height="162" ');
    for (const f of FORDER) {
      const id = previewOf(f) || R.place[f], [x, y, w, h] = FSLOTS[f].box, dx = FSLOTS[f].dx || 0;
      if (id && BY[id]) o += `<g class="room-friend${id === sel ? ' room-prev' : ''}" data-id="${id}" transform="translate(${dx} 0)"><g class="room-fr-in">${BY[id].svg}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`;
    }
    o += `</g><rect x="1.5" y="1.5" width="597" height="417" rx="25" fill="none" ${ln()}/></svg>`;
    return o;
  }

  /* ── 가게 ── */
  function cardHTML(x) {
    const R = room(), own = R.owned.includes(x.id), on = x.cat === 'kleid' ? R.wear[x.slot] === x.id : R.place[x.slot] === x.id;
    const vb = x.vb || (x.cat === 'kleid' ? WSLOTS[x.slot] : boxOf(x.slot).join(' '));
    const poor = !own && R.cheese < x.p;
    return `<div class="room-card chunky${own ? ' own' : ''}${on ? ' on' : ''}${sel === x.id ? ' sel' : ''}${poor ? ' poor' : ''}" data-id="${x.id}" data-slot="${x.slot}" role="button">
      <svg class="room-ic" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">${x.svg}</svg>
      <span class="nm">${esc(x.de)}</span><small class="ko">${esc(x.ko)}</small>
      ${own ? `<span class="room-use">${on ? (x.cat === 'kleid' ? 'an' : 'drin') : 'meins'}</span>` : `<span class="room-price">${cheeseIcon()}${x.p}</span>`}
      ${sel === x.id ? `<button class="room-buy">${I.check} Kaufen</button>` : ''}
      ${on ? `<span class="room-bd">${I.check}</span>` : ''}</div>`;
  }
  const SKI_PRICE = 2;   // 리프트 표 한 장
  const SKI_IC = `<svg class="room-ski" viewBox="0 0 44 44" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 34L18 12L26 23L31 17L41 34Z" fill="#DDEBFA" stroke="${K}" stroke-width="2.4"/><path d="M18 12l-5 8 5-1 3 3 3-3z" fill="#fff" stroke="${K}" stroke-width="1.6"/><path d="M6 40H33Q38 40 40 36" stroke="${RED}" stroke-width="3.4"/></svg>`;
  function shopHTML() {
    const R = room(), left = window.skiLeft ? skiLeft() : 0, md = R.medals || {};
    const ride = scene === 'berg' ? `<button class="room-ride chunky${left ? '' : ' none'}">${SKI_IC}<span class="t"><b>Ski fahren</b><small class="ko">${left ? `리프트 표 · 오늘 ${left}번 더` : '오늘은 다 탔어요. 내일 또!'}</small></span>${left ? `<span class="room-price">${cheeseIcon()}${SKI_PRICE}</span>` : ''}</button>${md.g || md.s || md.b ? `<div class="room-medals">${[['g', '#FFC531'], ['s', '#C9D3DE'], ['b', '#D79A63']].filter(([k]) => md[k]).map(([k, c]) => `<span><i style="background:${c}"></i>${md[k]}</span>`).join('')}</div>` : ''}` : '';
    return `${ride}<div class="room-tabs">${CATS.filter(c => TABS[scene].includes(c[0])).map(([k, de, ko]) => `<button class="room-tab${tab === k ? ' on' : ''}" data-tab="${k}">${de}<small class="ko">${ko}</small></button>`).join('')}</div>
      <div class="room-grid">${ITEMS.filter(x => tabOf(x) === tab).map(cardHTML).join('')}</div>`;
  }

  /* ── 화면 ── */
  function mimiRoom(to) {
    css();
    const R = room(), tok = NAV;
    scene = to === 'berg' ? 'berg' : 'zimmer'; sel = null;
    if (!TABS[scene].includes(tab)) tab = TABS[scene][0];
    const berg = scene === 'berg';
    app.innerHTML = `<div class="scr room-scr">
      <div class="top"><button class="back">${I.back}</button><h1 class="room-h">${berg ? 'Mimis Skiberg <small class="ko">미미 스키장</small>' : 'Mimis Zimmer <small class="ko">미미 방 꾸미기</small>'}</h1><span class="sp"></span><button class="room-go chunky" aria-label="${berg ? 'Zimmer' : 'Skiberg'}">${berg ? roomIcon : SKI_IC}<b>${berg ? 'Zimmer' : 'Skiberg'}</b></button><span class="room-cheese">${cheeseIcon()}<b>${R.cheese}</b></span></div>
      <div class="room-main"><div class="room-view"><div class="room-box"></div></div><div class="room-shop"></div></div></div>`;
    const box = app.querySelector('.room-box'), shop = app.querySelector('.room-shop'), cnt = app.querySelector('.room-cheese');
    const drawRoom = () => { box.innerHTML = roomSVG(); };
    const drawShop = keep => { const g = shop.querySelector('.room-grid'), y = g ? g.scrollTop : 0; shop.innerHTML = shopHTML(); if (keep) shop.querySelector('.room-grid').scrollTop = y; };
    const drawCnt = bump => { cnt.querySelector('b').textContent = room().cheese; if (bump) { cnt.classList.remove('room-bump', 'room-shake'); void cnt.offsetWidth; cnt.classList.add(bump); } };
    const all = keep => { drawRoom(); drawShop(keep); drawCnt(); };
    all();
    cleanups.push(() => { sel = null; });
    app.querySelector('.back').onclick = () => go(home);
    app.querySelector('.room-go').onclick = () => { SFX.ok(); go(mimiRoom, berg ? 'zimmer' : 'berg'); };

    const missing = n => n === 1 ? 'Dir fehlt noch ein Stück Käse.' : `Dir fehlen noch ${n} Stück Käse.`;
    function buy(x) {
      const R = room();
      if (R.cheese < x.p) { SFX.no(); drawCnt('room-shake'); say(missing(x.p - R.cheese), 200, 'Übe weiter, dann bekommst du mehr!'); return; }
      R.cheese -= x.p; R.owned.push(x.id);
      if (x.cat === 'kleid') R.wear[x.slot] = x.id; else R.place[x.slot] = x.id;
      sel = null; save(); all(true); drawCnt('room-bump');
      SFX.tada(); confetti(50);
      if (x.hi) { say(`${ein(x)}!`, 300, x.hi); return; }
      say(`${ein(x)}!`, 200, rnd(['Juhu! Danke, Davin!', 'Oh, wie schön! Danke, Davin!', 'Das gefällt mir sehr!']));
    }
    function use(x) {
      const R = room(), m = x.cat === 'kleid' ? R.wear : R.place;
      if (m[x.slot] === x.id) { delete m[x.slot]; SFX.tap(); say(x.hi ? 'Tschüss! Bis bald!' : x.cat === 'kleid' ? 'Abgelegt.' : 'Weggeräumt.'); }
      else { m[x.slot] = x.id; SFX.ok(); say(x.hi || rnd([`${ein(x)}!`, 'Wie schön!', 'Danke, Davin!'])); }
      save(); drawRoom(); drawShop(true);
      if (m[x.slot]) mood('happy', 1500);
    }

    shop.addEventListener('click', e => {
      if (e.target.closest('.room-ride')) {
        const R = room();
        if (!skiLeft()) { SFX.tap(); say('Für heute ist der Lift zu. Morgen fahren wir wieder!'); return; }
        if (R.cheese < SKI_PRICE) { SFX.no(); drawCnt('room-shake'); say(missing(SKI_PRICE - R.cheese), 200, 'Übe weiter, dann bekommst du mehr!'); return; }
        R.cheese -= SKI_PRICE; R.ski.n++; save(); SFX.tada(); go(skiRun); return;
      }
      const t = e.target.closest('.room-tab');
      if (t) { if (t.dataset.tab !== tab) { tab = t.dataset.tab; sel = null; SFX.tap(); all(); say(CATS.find(c => c[0] === tab)[1]); } return; }
      const c = e.target.closest('.room-card'); if (!c) return;
      const x = BY[c.dataset.id];
      if (e.target.closest('.room-buy')) return buy(x);
      if (room().owned.includes(x.id)) { sel = null; return use(x); }
      if (sel === x.id) return buy(x);
      sel = x.id; SFX.tap(); drawRoom(); drawShop(true);
      say(`${ein(x)}!`, 200, `Das kostet ${x.p} Stück Käse.`);
    });
    box.addEventListener('click', e => {
      if (berg && e.target.closest('.room-mimi')) { SFX.ok(); say(rnd(['Juhu, so viel Schnee!', 'Fahren wir Ski?', 'Brr, ist das kalt!', 'Ich liebe den Winter!'])); return; }
      if (e.target.closest('.room-mimi')) { SFX.ok(); say(rnd(['Piep! Hier wohne ich!', 'Danke, Davin!', 'Mein Zimmer wird so schön!', 'Ich mag Käse!'])); return; }
      const fr = e.target.closest('.room-friend');
      if (fr) {
        const x = BY[fr.dataset.id]; if (!room().owned.includes(x.id)) return;
        const inn = fr.querySelector('.room-fr-in'); inn.classList.remove('room-hop'); void inn.getBBox(); inn.classList.add('room-hop');
        SFX.ok(); say(x.hi); return;
      }
      const g = e.target.closest('.room-slot'); if (!g) return;
      const s = g.dataset.slot, cat = ALLS[s].cat;
      const has = t => ITEMS.some(x => x.slot === s && tabOf(x) === t);
      if (!has(tab) || sel) { tab = has(tab) ? tab : has(cat) ? cat : tabOf(ITEMS.find(x => x.slot === s)); sel = null; all(); }
      SFX.tap(); say(`${ALLS[s].de}.`, 200, 'Such dir etwas aus!');
      const cards = [...shop.querySelectorAll(`.room-card[data-slot="${s}"]`)];
      if (cards[0]) cards[0].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      cards.forEach(k => { k.classList.remove('room-wig'); void k.offsetWidth; k.classList.add('room-wig'); });
    });

    if (berg) {
      const neu = !R.seenBerg; R.seenBerg = 1; save();
      later(tok, () => neu ? say('Willkommen auf Mimis Skiberg! Mit Käse kannst du den Berg schmücken und Ski fahren.') : say(rnd(['Juhu, so viel Schnee!', 'Fahren wir Ski?'])), 300);
      return;
    }
    const first = !R.seen; R.seen = 1; save();
    const have = n => n === 1 ? 'Du hast ein Stück Käse.' : n <= 40 ? `Du hast ${n} Stück Käse.` : 'Du hast ganz viel Käse!';
    later(tok, () => first ? say('Das ist Mimis Zimmer! Für jede Übung bekommst du Käse. Mit dem Käse kannst du Sachen für Mimi kaufen.')
      : R.cheese ? say(have(R.cheese), 200, 'Was kaufst du für Mimi?') : say('Übe fleißig, dann bekommst du Käse!'), 300);
  }

  /* ── 모양 (한 번만 넣기) ── */
  function css() {
    if (document.getElementById('room-css')) return;
    const st = document.createElement('style'); st.id = 'room-css';
    st.textContent = `
.roombtn, .room-cheese { display: flex; align-items: center; gap: 6px; font-weight: 700; font-size: 22px; padding: 5px 14px 5px 8px; border-radius: 999px; background: var(--sun-soft); border: 3px solid #FFE08A; color: #7A5600; }
.roombtn { box-shadow: 0 4px 0 #F2CE6B; transition: transform .08s, box-shadow .08s; }
.roombtn:active { transform: translateY(3px); box-shadow: 0 1px 0 #F2CE6B; }
.roombtn .room-house { width: 28px; height: 28px; margin-right: 2px; }
.room-ch { width: 32px; height: 27px; flex: none; }
.room-bump { animation: bump .35s; }
.room-shake { animation: shake .5s; }
.room-earn { display: inline-flex; align-items: center; gap: 8px; padding: 6px 18px 6px 10px; border-radius: 999px; background: var(--sun-soft); border: 3px solid #FFE08A; color: #7A5600; font-weight: 700; font-size: 24px; animation: room-pop .55s .6s both cubic-bezier(.3,1.6,.5,1); }
.room-earn .room-ch { width: 42px; height: 36px; }
.room-earn small { font-size: 13px; color: var(--mute); font-weight: 500; }
@keyframes room-pop { from { transform: scale(0); opacity: 0; } }
.room-full { background: var(--soft); border-color: var(--line); font-size: 21px; }
.room-scr { gap: 14px; }
.room-go { display: flex; align-items: center; gap: 8px; min-height: 54px; padding: 4px 16px 4px 10px; margin-right: 12px; font-weight: 700; font-size: 19px; }
.room-go svg { width: 36px; height: 36px; }
.room-ride { display: flex; align-items: center; gap: 12px; padding: 8px 16px 8px 12px; background: #E3F0FD; border-color: #9CC6F2; box-shadow: 0 5px 0 #7FB0E3; text-align: left; flex: none; }
.room-ride:active { transform: translateY(4px); box-shadow: 0 1px 0 #7FB0E3; }
.room-ride .room-ski { width: 52px; height: 52px; flex: none; }
.room-ride .t { flex: 1; display: flex; flex-direction: column; line-height: 1.2; }
.room-ride .t b { font-size: 24px; }
.room-ride .t small { font-size: 13px; color: #5C7690; }
.room-ride .room-price { font-size: 24px; }
.room-ride.none { filter: saturate(.35); }
.room-medals { display: flex; gap: 16px; justify-content: center; font-weight: 700; font-size: 18px; flex: none; }
.room-medals span { display: flex; align-items: center; gap: 6px; }
.room-medals i { width: 24px; height: 24px; border-radius: 50%; border: 3px solid ${K}; }
.room-berg .room-empty { stroke: #8FB2D6; }
.room-berg .room-empty path { stroke: #6D95BD; }
.room-flakes { pointer-events: none; animation: room-snow 14s linear infinite; }
@keyframes room-snow { from { transform: translateY(0); } to { transform: translateY(420px); } }
@media (max-width: 800px) { .room-h small { display: none; } .room-h { font-size: 26px; } }
.room-h { margin: 0; font-size: 30px; font-weight: 700; }
.room-h small { font-size: 15px; color: var(--mute); margin-left: 6px; font-weight: 500; }
.room-main { flex: 1; min-height: 0; display: flex; gap: 18px; }
.room-view { flex: 1.45; min-width: 0; min-height: 0; display: flex; }
.room-box { flex: 1; min-height: 0; display: flex; }
.room-svg { width: 100%; height: 100%; display: block; overflow: visible; }
.room-slot { cursor: pointer; }
.room-empty { fill: rgba(255,255,255,.4); stroke: #CDB894; stroke-width: 3; stroke-dasharray: 8 7; }
.room-empty circle { fill: #fff; stroke-dasharray: none; stroke-width: 2.5; }
.room-empty path { stroke: #B9A27E; stroke-width: 3; stroke-dasharray: none; stroke-linecap: round; fill: none; }
.room-prev { animation: room-prev 1.1s ease-in-out infinite; }
@keyframes room-prev { 50% { opacity: .45; } }
.room-mimi { cursor: pointer; }
.room-shop { flex: 1; min-width: 360px; min-height: 0; display: flex; flex-direction: column; gap: 12px; background: var(--paper); border: 3px solid var(--line); border-radius: var(--r); box-shadow: 0 6px 0 var(--shade); padding: 12px; }
.room-tabs { display: flex; gap: 8px; }
.room-tab { flex: 1; min-width: 0; padding: 7px 2px; border-radius: 16px; background: var(--soft); border: 3px solid transparent; font-weight: 700; font-size: 17px; display: flex; flex-direction: column; align-items: center; line-height: 1.15; }
.room-friend { cursor: pointer; }
.room-hop { animation: room-hop .55s; transform-box: fill-box; transform-origin: 50% 100%; }
@keyframes room-hop { 35% { transform: translateY(-16px) scale(1.04); } 70% { transform: translateY(0) scale(1.06, .94); } }
.room-tab small { font-size: 12px; color: var(--mute); }
.room-tab.on { background: var(--sun-soft); border-color: var(--sun); }
.room-grid { flex: 1; min-height: 0; overflow-x: hidden; overflow-y: auto; -webkit-overflow-scrolling: touch; display: grid; grid-template-columns: repeat(auto-fill, minmax(122px, 1fr)); gap: 14px 12px; padding: 6px 4px 12px; align-content: start; }
.room-card { position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 6px 10px; cursor: pointer; }
.room-ic { width: 92px; height: 72px; overflow: visible; }
.room-card .nm { font-size: 16px; font-weight: 600; text-align: center; line-height: 1.1; margin-top: 2px; }
.room-card .ko { font-size: 11px; color: var(--mute); }
.room-price { display: flex; align-items: center; gap: 3px; font-weight: 700; font-size: 19px; color: #7A5600; margin-top: 2px; }
.room-price .room-ch { width: 26px; height: 22px; }
.room-card.poor .room-price { opacity: .45; }
.room-use { font-size: 14px; font-weight: 600; color: var(--mute); margin-top: 4px; }
.room-card.on { border-color: var(--ok); background: var(--ok-soft); box-shadow: 0 6px 0 #A8DDB8; }
.room-card.on .room-use { color: var(--ok-d); }
.room-card.sel { border-color: var(--sun); background: var(--sun-soft); box-shadow: 0 6px 0 #F2CE6B; }
.room-bd { position: absolute; top: -9px; right: -9px; width: 30px; height: 30px; border-radius: 50%; background: var(--ok); color: #fff; display: grid; place-items: center; border: 3px solid #fff; }
.room-bd svg { width: 16px; height: 16px; }
.room-buy { margin-top: 6px; padding: 6px 14px; border-radius: 14px; background: var(--sun); box-shadow: 0 4px 0 var(--sun-d); color: #4A3300; font-weight: 700; font-size: 17px; display: flex; align-items: center; gap: 4px; }
.room-buy svg { width: 18px; height: 18px; }
.room-buy:active { transform: translateY(3px); box-shadow: 0 1px 0 var(--sun-d); }
.room-card.poor .room-buy { background: #EFE6D6; box-shadow: 0 4px 0 var(--shade); color: var(--mute); }
.room-wig { animation: shake .5s; }
@media (orientation: portrait) {
  .room-main { flex-direction: column; }
  .room-view { flex: none; height: min(46vh, calc((100vw - 44px) * .7)); }
  .room-shop { min-width: 0; }
}`;
    document.head.append(st);
  }

  function skiLeft() { const R = room(); if (!R.ski || R.ski.d !== today()) R.ski = { d: today(), n: 0 }; return Math.max(0, 3 - R.ski.n); }   // 하루 3번

  Object.assign(window, { cheeseFull, cheeseFullHTML, skiLeft, SKI_PRICE, addCheese, cheeseHTML, roomButton, mimiRoom, mimiAccessories });
})();
