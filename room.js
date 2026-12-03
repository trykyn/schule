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
  };
  const ORDER = ['fenster', 'bild', 'regal', 'lampe', 'teppich', 'pflanze', 'tisch', 'bett'];
  // Mimi가 입는 자리 (아이콘용 보기 칸, Mimi 그림 120×130 안)
  const WSLOTS = { kopf: '22 -16 76 54', gesicht: '24 38 72 30', hals: '30 72 60 42', hand: '80 -14 50 120' };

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
  const BY = Object.fromEntries(ITEMS.map(x => [x.id, x]));
  // 부정관사 붙인 이름: 'Ein Bett', 'Eine Krone', 'Ein rundes Fenster'
  const FEM = ['t_kiste', 'l_haenge', 'l_laterne', 'l_kette', 'p_sonne', 'k_krone', 'k_muetze', 'g_brille', 'g_sonne', 'h_kette'];
  const ADJ = ['f_rund', 'te_rund'];
  const ein = x => (FEM.includes(x.id) ? 'Eine ' : 'Ein ') + (ADJ.includes(x.id) ? x.de[0].toLowerCase() + x.de.slice(1) : x.de);
  const CATS = [['moebel', 'Möbel', '가구'], ['deko', 'Deko', '장식'], ['kleid', 'Kleidung', '옷']];

  /* ── 화면 상태 ── */
  let tab = 'moebel', sel = null;   // sel: 아직 안 산 물건을 골라 둔 것 (방에 미리 보기)
  const previewOf = slot => sel && BY[sel].slot === slot && !room().owned.includes(sel) ? sel : null;

  /* ── 공개 함수 ── */
  function addCheese(n) {
    n = Math.max(0, Math.round(+n || 0));
    if (!n) return 0;
    room().cheese += n; save();
    return n;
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
    return ['hals', 'gesicht', 'kopf', 'hand'].map(s => w[s] && BY[w[s]] ? `<g class="room-acc${w[s] === sel ? ' room-prev' : ''}">${BY[w[s]].svg}</g>` : '').join('');
  }

  /* ── 방 그리기 ── */
  function roomSVG() {
    const R = room();
    let o = `<svg class="room-svg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="room-clip"><rect width="600" height="420" rx="26"/></clipPath></defs><g clip-path="url(#room-clip)">
      <rect width="600" height="420" fill="#FFF1DC"/>${Array.from({ length: 15 }, (_, i) => `<rect x="${i * 40 + 10}" width="18" height="284" fill="#FCE6C6"/>`).join('')}
      <rect y="284" width="600" height="136" fill="#E6C291"/><path d="M0 322H600M0 362H600M0 402H600M90 290v32M260 322v40M470 290v32M150 362v40M400 362v40M560 322v40" stroke="#D3AB74" stroke-width="2.5"/>
      <rect x="-4" y="276" width="608" height="12" fill="#F8EAD2" ${ln(2.5)}/>`;
    for (const s of ORDER) {
      const id = previewOf(s) || R.place[s], box = SLOTS[s].box, hb = SLOTS[s].hint || box;
      if (id && BY[id]) o += `<g class="room-slot${id === sel ? ' room-prev' : ''}" data-slot="${s}">${BY[id].svg}<rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="transparent"/></g>`;
      else {
        const [x, y, w, h] = hb, cx = x + w / 2, cy = y + h / 2;
        const shape = SLOTS[s].round ? `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2 - 6}" ry="${h / 2 - 8}"/>` : `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="14"/>`;
        o += `<g class="room-slot room-empty" data-slot="${s}">${shape}<circle cx="${cx}" cy="${cy}" r="13"/><path d="M${cx - 6} ${cy}h12M${cx} ${cy - 6}v12"/></g>`;
      }
    }
    o += mimiSVG('room-mimi').replace('<svg ', '<svg x="235" y="186" width="150" height="162" ');
    o += `</g><rect x="1.5" y="1.5" width="597" height="417" rx="25" fill="none" ${ln()}/></svg>`;
    return o;
  }

  /* ── 가게 ── */
  function cardHTML(x) {
    const R = room(), own = R.owned.includes(x.id), on = x.cat === 'kleid' ? R.wear[x.slot] === x.id : R.place[x.slot] === x.id;
    const vb = x.vb || (x.cat === 'kleid' ? WSLOTS[x.slot] : SLOTS[x.slot].box.join(' '));
    const poor = !own && R.cheese < x.p;
    return `<div class="room-card chunky${own ? ' own' : ''}${on ? ' on' : ''}${sel === x.id ? ' sel' : ''}${poor ? ' poor' : ''}" data-id="${x.id}" data-slot="${x.slot}" role="button">
      <svg class="room-ic" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">${x.svg}</svg>
      <span class="nm">${esc(x.de)}</span><small class="ko">${esc(x.ko)}</small>
      ${own ? `<span class="room-use">${on ? (x.cat === 'kleid' ? 'an' : 'drin') : 'meins'}</span>` : `<span class="room-price">${cheeseIcon()}${x.p}</span>`}
      ${sel === x.id ? `<button class="room-buy">${I.check} Kaufen</button>` : ''}
      ${on ? `<span class="room-bd">${I.check}</span>` : ''}</div>`;
  }
  function shopHTML() {
    return `<div class="room-tabs">${CATS.map(([k, de, ko]) => `<button class="room-tab${tab === k ? ' on' : ''}" data-tab="${k}">${de}<small class="ko">${ko}</small></button>`).join('')}</div>
      <div class="room-grid">${ITEMS.filter(x => x.cat === tab).map(cardHTML).join('')}</div>`;
  }

  /* ── 화면 ── */
  function mimiRoom() {
    css();
    const R = room(), tok = NAV;
    sel = null;
    app.innerHTML = `<div class="scr room-scr">
      <div class="top"><button class="back">${I.back}</button><h1 class="room-h">Mimis Zimmer <small class="ko">미미 방 꾸미기</small></h1><span class="sp"></span><span class="room-cheese">${cheeseIcon()}<b>${R.cheese}</b></span></div>
      <div class="room-main"><div class="room-view"><div class="room-box"></div></div><div class="room-shop"></div></div></div>`;
    const box = app.querySelector('.room-box'), shop = app.querySelector('.room-shop'), cnt = app.querySelector('.room-cheese');
    const drawRoom = () => { box.innerHTML = roomSVG(); };
    const drawShop = keep => { const g = shop.querySelector('.room-grid'), y = g ? g.scrollTop : 0; shop.innerHTML = shopHTML(); if (keep) shop.querySelector('.room-grid').scrollTop = y; };
    const drawCnt = bump => { cnt.querySelector('b').textContent = room().cheese; if (bump) { cnt.classList.remove('room-bump', 'room-shake'); void cnt.offsetWidth; cnt.classList.add(bump); } };
    const all = keep => { drawRoom(); drawShop(keep); drawCnt(); };
    all();
    cleanups.push(() => { sel = null; });
    app.querySelector('.back').onclick = () => go(home);

    const missing = n => n === 1 ? 'Dir fehlt noch ein Stück Käse.' : `Dir fehlen noch ${n} Stück Käse.`;
    function buy(x) {
      const R = room();
      if (R.cheese < x.p) { SFX.no(); drawCnt('room-shake'); say(missing(x.p - R.cheese), 200, 'Übe weiter, dann bekommst du mehr!'); return; }
      R.cheese -= x.p; R.owned.push(x.id);
      if (x.cat === 'kleid') R.wear[x.slot] = x.id; else R.place[x.slot] = x.id;
      sel = null; save(); all(true); drawCnt('room-bump');
      SFX.tada(); confetti(50);
      say(`${ein(x)}!`, 200, rnd(['Juhu! Danke, Davin!', 'Oh, wie schön! Danke, Davin!', 'Das gefällt mir sehr!']));
    }
    function use(x) {
      const R = room(), m = x.cat === 'kleid' ? R.wear : R.place;
      if (m[x.slot] === x.id) { delete m[x.slot]; SFX.tap(); say(x.cat === 'kleid' ? 'Abgelegt.' : 'Weggeräumt.'); }
      else { m[x.slot] = x.id; SFX.ok(); say(rnd([`${ein(x)}!`, 'Wie schön!', 'Danke, Davin!'])); }
      save(); drawRoom(); drawShop(true);
      if (m[x.slot]) mood('happy', 1500);
    }

    shop.addEventListener('click', e => {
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
      if (e.target.closest('.room-mimi')) { SFX.ok(); say(rnd(['Piep! Hier wohne ich!', 'Danke, Davin!', 'Mein Zimmer wird so schön!', 'Ich mag Käse!'])); return; }
      const g = e.target.closest('.room-slot'); if (!g) return;
      const s = g.dataset.slot, cat = SLOTS[s].cat;
      if (tab !== cat || sel) { tab = cat; sel = null; all(); }
      SFX.tap(); say(`${SLOTS[s].de}.`, 200, 'Such dir etwas aus!');
      const cards = [...shop.querySelectorAll(`.room-card[data-slot="${s}"]`)];
      if (cards[0]) cards[0].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      cards.forEach(k => { k.classList.remove('room-wig'); void k.offsetWidth; k.classList.add('room-wig'); });
    });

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
.room-scr { gap: 14px; }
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
.room-tab { flex: 1; padding: 7px 4px; border-radius: 16px; background: var(--soft); border: 3px solid transparent; font-weight: 700; font-size: 19px; display: flex; flex-direction: column; align-items: center; line-height: 1.15; }
.room-tab small { font-size: 12px; color: var(--mute); }
.room-tab.on { background: var(--sun-soft); border-color: var(--sun); }
.room-grid { flex: 1; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch; display: grid; grid-template-columns: repeat(auto-fill, minmax(122px, 1fr)); gap: 14px 12px; padding: 6px 4px 12px; align-content: start; }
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

  Object.assign(window, { addCheese, cheeseHTML, roomButton, mimiRoom, mimiAccessories });
})();
