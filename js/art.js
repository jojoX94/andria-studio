/* Visuels provisoires : petites scènes dessinées en SVG, affichées
   tant que les vraies photos ne sont pas ajoutées dans data.js. */
(function () {
  let uid = 0;
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const f = (n) => n.toFixed(1);

  const stars = (r, n, w, h) => {
    let s = "";
    for (let i = 0; i < n; i++)
      s += `<circle cx="${f(r() * w)}" cy="${f(r() * h)}" r="${(r() * 1.1 + 0.25).toFixed(2)}" fill="#fff" opacity="${(r() * 0.7 + 0.2).toFixed(2)}"/>`;
    return s;
  };
  const fir = (x, base, h, w, fill) => {
    let s = "";
    for (let i = 0; i < 4; i++) {
      const top = base - h + (h * i) / 5.5, bot = base - h + (h * (i + 2.2)) / 5.2, ww = (w * (i + 1.4)) / 5;
      s += `<polygon points="${f(x)},${f(top)} ${f(x - ww)},${f(Math.min(bot, base))} ${f(x + ww)},${f(Math.min(bot, base))}" fill="${fill}"/>`;
    }
    return s;
  };
  const firRow = (r, n, base, hMin, hMax, fill, w = 400) => {
    let s = "";
    for (let i = 0; i < n; i++) {
      const h = hMin + r() * (hMax - hMin);
      s += fir((i + 0.2 + r() * 0.6) * (w / n), base + r() * 8, h, h * 0.42, fill);
    }
    return s;
  };
  const grad = (id, stops, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops
      .map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ""}/>`)
      .join("")}</linearGradient>`;

  const scenes = {
    mer(r, id) {
      const mx = 130 + r() * 140, my = 110 + r() * 50, hz = 300 + r() * 30;
      let refl = "";
      for (let i = 0; i < 16; i++) {
        const y = hz + 8 + i * 11, w = 14 + i * 5 + r() * 18;
        refl += `<rect x="${f(mx - w / 2 + (r() - 0.5) * 10)}" y="${f(y)}" width="${f(w)}" height="${(1.4 + i * 0.12).toFixed(1)}" rx="1" fill="#f1dfb4" opacity="${(0.75 - i * 0.035).toFixed(2)}"/>`;
      }
      return `<defs>${grad(id + "s", [[0, "#060a1a"], [0.6, "#13254a"], [1, "#2c4a78"]])}
        ${grad(id + "w", [[0, "#1a3158"], [1, "#050914"]])}
        <radialGradient id="${id}g"><stop offset="0" stop-color="#f6e7c0" stop-opacity=".55"/><stop offset="1" stop-color="#f6e7c0" stop-opacity="0"/></radialGradient></defs>
        <rect width="400" height="500" fill="url(#${id}s)"/>${stars(r, 70, 400, hz - 20)}
        <circle cx="${f(mx)}" cy="${f(my)}" r="120" fill="url(#${id}g)"/>
        <circle cx="${f(mx)}" cy="${f(my)}" r="34" fill="#f6ebcf"/>
        <rect y="${f(hz)}" width="400" height="${f(500 - hz)}" fill="url(#${id}w)"/>${refl}`;
    },
    voie(r, id) {
      const a = -38 - r() * 14;
      return `<defs>${grad(id + "s", [[0, "#04061a"], [0.55, "#141a45"], [1, "#3a2a5c"]])}
        <radialGradient id="${id}m"><stop offset="0" stop-color="#e9d9ff" stop-opacity=".5"/><stop offset=".5" stop-color="#7d6bd0" stop-opacity=".22"/><stop offset="1" stop-color="#7d6bd0" stop-opacity="0"/></radialGradient>
        <filter id="${id}b"><feGaussianBlur stdDeviation="9"/></filter></defs>
        <rect width="400" height="500" fill="url(#${id}s)"/>
        <g transform="rotate(${f(a)} 200 220)"><ellipse cx="200" cy="220" rx="330" ry="62" fill="url(#${id}m)" filter="url(#${id}b)"/>
        <ellipse cx="200" cy="220" rx="260" ry="16" fill="#fff" opacity=".16" filter="url(#${id}b)"/>${stars(r, 130, 400, 120).replace(/cy="([\d.]+)"/g, (m, y) => `cy="${f(160 + +y)}"`)}</g>
        ${stars(r, 140, 400, 430)}
        <path d="M0 440 Q90 ${f(390 + r() * 30)} 190 430 T400 ${f(410 + r() * 20)} V500 H0Z" fill="#050616"/>
        ${firRow(r, 9, 452, 30, 70, "#03040f")}`;
    },
    aurore(r, id) {
      let rib = "";
      const cols = ["#4be3a4", "#7af0c0", "#8f6be8", "#3fd0c0"];
      for (let i = 0; i < 4; i++) {
        const y = 90 + i * 45 + r() * 30;
        rib += `<path d="M-20 ${f(y + 60)} C80 ${f(y - 70)},160 ${f(y + 90)},250 ${f(y - 20)} S400 ${f(y - 60)},430 ${f(y + 10)} L430 ${f(y + 120)} C330 ${f(y + 60)},240 ${f(y + 150)},150 ${f(y + 110)} S40 ${f(y + 90)},-20 ${f(y + 170)}Z" fill="${cols[i]}" opacity="${(0.34 - i * 0.04).toFixed(2)}" filter="url(#${id}b)"/>`;
      }
      return `<defs>${grad(id + "s", [[0, "#030817"], [0.7, "#0a2233"], [1, "#12384a"]])}
        ${grad(id + "g", [[0, "#cfe6ea"], [1, "#6f93a8"]])}
        <filter id="${id}b"><feGaussianBlur stdDeviation="14"/></filter></defs>
        <rect width="400" height="500" fill="url(#${id}s)"/>${stars(r, 80, 400, 330)}${rib}
        ${firRow(r, 8, 420, 40, 95, "#04101a")}
        <path d="M0 415 Q110 ${f(396 + r() * 14)} 220 412 T400 404 V500 H0Z" fill="url(#${id}g)" opacity=".9"/>`;
    },
    foret(r, id) {
      return `<defs>${grad(id + "s", [[0, "#dfe6da"], [0.5, "#a9bfae"], [1, "#55735f"]])}</defs>
        <rect width="400" height="500" fill="url(#${id}s)"/>
        <circle cx="${f(120 + r() * 160)}" cy="130" r="46" fill="#fff8e6" opacity=".55"/>
        ${firRow(r, 9, 360, 110, 190, "#8fab98")}
        <rect y="300" width="400" height="200" fill="#c9d8cb" opacity=".35"/>
        ${firRow(r, 7, 420, 150, 250, "#48685a")}
        <rect y="360" width="400" height="140" fill="#b8cbbc" opacity=".25"/>
        ${firRow(r, 5, 510, 230, 360, "#16302a")}`;
    },
    tournesol(r, id) {
      const flower = (x, y, R) => {
        let p = "";
        for (let i = 0; i < 16; i++)
          p += `<ellipse cx="${f(x)}" cy="${f(y - R * 1.05)}" rx="${f(R * 0.26)}" ry="${f(R * 0.62)}" fill="${i % 2 ? "#f2b632" : "#e79a1c"}" transform="rotate(${f(i * 22.5)} ${f(x)} ${f(y)})"/>`;
        return `<path d="M${f(x)} ${f(y)} Q${f(x + 8)} ${f(y + 120)} ${f(x - 4)} 520" stroke="#3f6a2c" stroke-width="${f(R * 0.16)}" fill="none"/>
          <ellipse cx="${f(x + R * 0.9)}" cy="${f(y + R * 2.2)}" rx="${f(R * 0.8)}" ry="${f(R * 0.3)}" fill="#4d7d34" transform="rotate(-24 ${f(x + R * 0.9)} ${f(y + R * 2.2)})"/>
          ${p}<circle cx="${f(x)}" cy="${f(y)}" r="${f(R * 0.52)}" fill="#4a2a12"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(R * 0.3)}" fill="#2e180a"/>`;
      };
      let back = "", front = "";
      for (let i = 0; i < 9; i++) back += flower(20 + i * 46 + r() * 16, 318 + r() * 26, 15 + r() * 5);
      [[90, 330, 46], [270, 300, 56], [180, 420, 38], [345, 430, 40]].forEach(([x, y, R]) => (front += flower(x + r() * 20 - 10, y + r() * 20, R)));
      return `<defs>${grad(id + "s", [[0, "#2f4f86"], [0.45, "#e58f4e"], [0.7, "#f6cf7a"]])}</defs>
        <rect width="400" height="500" fill="url(#${id}s)"/>
        <circle cx="${f(150 + r() * 120)}" cy="250" r="44" fill="#fff1c4" opacity=".9"/>
        <rect y="300" width="400" height="200" fill="#5a7a2c"/>
        <rect y="300" width="400" height="60" fill="#c79a2a" opacity=".55"/>${back}${front}`;
    },
    sapins(r, id) {
      const snowy = (x, base, h) => fir(x, base, h, h * 0.42, "#27455c") + fir(x - 2, base - h * 0.06, h * 0.9, h * 0.3, "#e8f1f6").replace(/<polygon/g, '<polygon opacity=".82"');
      let trees = "", snow = "";
      for (let i = 0; i < 6; i++) trees += fir(30 + i * 70 + r() * 20, 380, 90 + r() * 50, 36, "#6f8fa6");
      [[70, 455, 230], [330, 470, 270], [200, 440, 170]].forEach(([x, b, h]) => (trees += snowy(x + r() * 20 - 10, b, h + r() * 30)));
      for (let i = 0; i < 70; i++) snow += `<circle cx="${f(r() * 400)}" cy="${f(r() * 500)}" r="${(r() * 1.6 + 0.5).toFixed(1)}" fill="#fff" opacity="${(r() * 0.6 + 0.3).toFixed(2)}"/>`;
      return `<defs>${grad(id + "s", [[0, "#0d1c38"], [0.6, "#35557c"], [1, "#9fb9cf"]])}</defs>
        <rect width="400" height="500" fill="url(#${id}s)"/>
        <circle cx="${f(250 + r() * 80)}" cy="95" r="26" fill="#f4f0df" opacity=".9"/>
        ${trees}<path d="M0 430 Q120 ${f(405 + r() * 15)} 230 432 T400 420 V500 H0Z" fill="#eef4f8"/>${snow}`;
    },
    texture(r, id) {
      let arcs = "";
      for (let i = 0; i < 11; i++) {
        const R = 40 + i * 34;
        arcs += `<path d="M${f(60 - R)} 520 A${R} ${R} 0 0 1 ${f(60 + R)} 520" fill="none" stroke="#fffaf0" stroke-width="13" opacity=".55"/>
          <path d="M${f(63 - R)} 524 A${R} ${R} 0 0 1 ${f(63 + R)} 524" fill="none" stroke="#8a7458" stroke-width="5" opacity=".28"/>`;
      }
      for (let i = 0; i < 7; i++) {
        const R = 30 + i * 30;
        arcs += `<path d="M${f(380 - R)} -10 A${R} ${R} 0 0 0 ${f(380 + R)} -10" fill="none" stroke="#fffaf0" stroke-width="11" opacity=".5"/>
          <path d="M${f(383 - R)} -6 A${R} ${R} 0 0 0 ${f(383 + R)} -6" fill="none" stroke="#8a7458" stroke-width="4" opacity=".25"/>`;
      }
      return `<defs>${grad(id + "s", [[0, "#e9dfcd"], [1, "#cdbb9d"]], 1, 1)}</defs>
        <rect width="400" height="500" fill="url(#${id}s)"/>${arcs}
        <circle cx="285" cy="215" r="38" fill="#c9a46a" opacity=".55"/>`;
    },
  };

  /* Scène d'un thème, cadrée pour remplir son conteneur */
  window.artSVG = function (theme, seed = 1) {
    const id = "a" + ++uid;
    const draw = scenes[theme] || scenes.mer;
    return `<svg class="art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visuel provisoire">${draw(rng(seed * 7919), id)}</svg>`;
  };

  /* Grande scène d'accueil : mer de nuit, lune et voile d'aurore */
  window.heroSVG = function () {
    const r = rng(42);
    let refl = "";
    for (let i = 0; i < 22; i++) {
      const y = 628 + i * 12, w = 30 + i * 13 + r() * 40;
      refl += `<rect x="${f(1180 - w / 2 + (r() - 0.5) * 24)}" y="${y}" width="${f(w)}" height="${(1.6 + i * 0.16).toFixed(1)}" rx="1.5" fill="#f1dfb4" opacity="${(0.7 - i * 0.026).toFixed(2)}"/>`;
    }
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${grad("hs", [[0, "#04060f"], [0.5, "#0c1836"], [1, "#274572"]])}${grad("hw", [[0, "#16294d"], [1, "#03050c"]])}
      <radialGradient id="hg"><stop offset="0" stop-color="#f6e7c0" stop-opacity=".5"/><stop offset="1" stop-color="#f6e7c0" stop-opacity="0"/></radialGradient>
      <filter id="hb"><feGaussianBlur stdDeviation="40"/></filter></defs>
      <rect y="-300" width="1600" height="301" fill="#04060f"/><rect width="1600" height="900" fill="url(#hs)"/>
      <path d="M-50 380 C300 120,600 420,900 240 S1500 160,1700 300 L1700 480 C1300 380,1000 520,700 440 S200 420,-50 560Z" fill="#3fd0a8" opacity=".13" filter="url(#hb)"/>
      <path d="M-50 300 C350 200,700 300,1000 180 S1500 260,1700 180 L1700 320 C1300 380,900 320,600 380 S150 340,-50 420Z" fill="#8f6be8" opacity=".1" filter="url(#hb)"/>
      <g class="twinkle">${stars(r, 260, 1600, 600)}</g>
      <circle cx="1180" cy="270" r="300" fill="url(#hg)"/>
      <circle cx="1180" cy="270" r="74" fill="#f6ebcf"/>
      <circle cx="1158" cy="252" r="14" fill="#e6d6ae" opacity=".5"/><circle cx="1204" cy="292" r="9" fill="#e6d6ae" opacity=".45"/>
      <rect y="620" width="1600" height="280" fill="url(#hw)"/>${refl}
    </svg>`;
  };
})();
