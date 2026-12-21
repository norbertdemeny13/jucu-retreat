import {
  ti,
  Me,
  Os,
  ei,
  jo,
  Jn,
  ie,
  we,
  Qn,
  Q,
  xi,
  Bs,
  Jo,
  ga,
  On,
  Lr,
  Rr,
  I,
  Pe,
  _i,
  $o,
  ta,
  Ft,
  gi,
  sa,
  ea,
  Wo,
  da,
  Xo,
  _a,
  ia,
  Hs,
  ve,
  Fe,
  ze,
  Un,
  Uc,
  Xe,
  Of,
  vi,
  Tn,
  Go,
  Vo,
  $e,
  Or,
} from "./three.js";
export function createTour(events) {
  var xn = new ti(),
    Se = new Me(42, 1, 0.85, 600),
    He = new Os({
      antialias: !0,
      alpha: !0,
      powerPreference: "high-performance",
    });
  He.domElement.id = "world";
  He.domElement.setAttribute("aria-label", "Jucu Retreat interactive 3D tour");
  document.body.prepend(He.domElement);
  He.setPixelRatio(
    Math.min(
      devicePixelRatio,
      innerWidth < 760 ? 1.4 : 1.55,
      2100 / innerWidth,
    ),
  );
  He.shadowMap.enabled = !0;
  He.shadowMap.type = Uc;
  var ph = 536;
  function Et() {
    return (ph = (ph * 16807) % 2147483647), ph / 2147483647;
  } // Image-based finishes, metre-scale UVs and relief.
  const compact = innerWidth < 800 || matchMedia("(pointer:coarse)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const loads = [],
    maps = new Map(),
    wind = { value: 0 },
    textures = new ta();
  const er = null;
  function tile(asset, normal = false) {
    const key = asset + (normal ? "-n" : "");
    if (maps.has(key)) return maps.get(key);
    let ready;
    loads.push(new Promise((r) => (ready = r)));
    const map = textures.load(
      "scene/" + key + ".webp",
      () => {
        ready();
        Qs();
      },
      undefined,
      () => {
        ready();
        console.warn("Unavailable finish:", asset);
      },
    );
    map.wrapS = map.wrapT = Un;
    map.anisotropy = compact ? 4 : 8;
    if (!normal) map.colorSpace = ve;
    maps.set(key, map);
    return map;
  }
  function surface(mat, name, size, gain = 1, strength = 0.75, tint) {
    mat.userData.finish = name;
    mat.userData.scale = size;
    mat.map = tile(name);
    mat.normalMap = tile(name, true);
    mat.normalScale.set(strength, strength);
    if (tint) mat.color.set(tint);
    mat.color.multiplyScalar(gain);
    return mat;
  }
  function projectUV(g, m) {
    if (g.userData.useUV) return;
    const { position: p, normal: n, uv: t } = g.attributes;
    g.computeBoundingBox();
    const dims = g.boundingBox.getSize(new I());
    const seed =
      Math.abs(Math.sin(p.getX(0) * 5753 + p.getZ(0) * 388 + g.id)) * 23;
    const { finish: f, scale: k } = m.userData;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        nx = Math.abs(n.getX(i)),
        ny = Math.abs(n.getY(i)),
        nz = Math.abs(n.getZ(i));
      let u = x,
        v = y,
        du = dims.x,
        dv = dims.y;
      if (ny > nx && ny > nz) {
        v = z;
        dv = dims.z;
      } else if (nx > nz) {
        u = z;
        du = dims.z;
      }
      if ((f === "oak" && du > dv) || (f === "deck" && du < dv))
        [u, v] = [v, u];
      if (f === "roof" && ny > nx && ny > nz) [u, v] = [v, u];
      t.setXY(i, u / k + seed, v / k + seed * 0.53);
    }
  }
  function setExterior() {
    zf.forEach((m, index) =>
      surface(m, "oak", 2, 1.34 + 0.06 * index, 1.65, "#ffdea8"),
    );
    surface(qe, "oak", 2, 1.5, 1.25, "#fff0c8");
    surface(An, "oak", 1.9, 1.72, 1.6, "#fff6dc");
    surface(yy, "oak", 2, 1.19, 1.4, "#ffe7ca");
    surface(Ys, "roof", 2.7, 0.78, 1.1, "#eeeefa");
    Ys.metalness = 0.38;
    Ys.roughness = 0.54;
    Mi.color.set("#202328");
    Mi.roughness = 0.43;
    gn.color.set("#141618");
    surface(xy, "plaster", 1.5, 1.18, 1, "#b3b0ac");
  }
  function setInterior() {
    surface(yn, "oak", 1.35, 1.06, 1.45, "#ffd9b5");
    for (const mat of [Ri, Ci, $s, Gf, Yr])
      surface(mat, "linen", 0.43, 2.1, 0.69);
    surface(Wf, "linen", 0.7, 1.92, 1);
    surface(Sh, "plaster", 0.72, 1.5, 0.75, "#e3dbcf");
    surface(is, "plaster", 1.4, 2.8, 0.18, "#fffcf6");
  }
  function setLandscape() {
    surface(ji, "oak", 1.6, 0.89, 1.5, "#ffdfc3");
    surface(sr, "deck", 2.47, 1.4, 0.85, "#ffe9c9");
    surface(Zr, "grass", 3.65, 1.03, 0.8, "#aac973");
    surface(qr, "gravel", 2, 0.95, 0.94, "#faf1e6");
    surface(wh, "gravel", 2.8, 0.69, 0.76, "#cac9c1");
    surface(Ty, "gravel", 1.3, 0.96, 0.8, "#dfd5bb");
    Zr.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
      #include <map_fragment>
      vec3 patchColor=texture2D(map, vMapUv*.185).rgb;
      float shade=dot(patchColor, vec3(.5,1.,.2));
      diffuseColor.rgb *= mix(vec3(.48,.6,.54),vec3(1.71,1.39,.92),smoothstep(.13,.5,shade));
    `,
      );
    };
  }
  function addDetails() {
    // Soft, washable striped canopy above the seats and folded edges on the bedding.
    for (const side of [-1, 1]) {
      for (let i = 0; i < 8; i++) {
        let x = 0.842 + side * (0.81 + i * 0.036);
        let pleat = Re(
          fabric,
          x,
          1.31,
          2.94 + 0.031 * Math.sin(i * 1.95),
          0.066,
          1.96,
          0.07,
          0.022,
        );
        pleat.rotation.z = 0.014 * (i - 4) * side;
      }
    }

    for (const x of [-1.35, -0.45, -2.2, -1.4, -0.95, -0.15])
      zt(
        An,
        x,
        1.08,
        x === -1.35 || x === -0.45 ? 3.11 : -0.389,
        0.058,
        2.16,
        0.048,
      );
    for (const z of [-3.02, 3.015]) zt(An, 0, 2.426, z, 4.7, 0.065, 0.09);
  }

  function Vt(i, t = 0, e = 0.75, n = null) {
    return new jo({ color: i, roughness: e, metalness: t, map: n });
  }
  var zf = ["#e59b56", "#e9a364", "#dc904f", "#efa763", "#e79e58"].map((i) =>
      Vt(i, 0, 0.7, er),
    ),
    mh = () => zf[Math.floor(Et() * 5)],
    qe = Vt("#ffda9d", 0, 0.8, er),
    Ys = Vt("#414d5a", 0.26, 0.48),
    Mi = Vt("#222b36", 0.48, 0.41),
    gn = Vt("#181f29", 0.32, 0.48),
    Cn = Vt("#344b5d", 0.22, 0.18),
    xy = Vt("#797873"),
    _n = Vt("#efe6d5"),
    yy = Vt("#c29b73", 0, 0.7, er),
    An = Vt("#e1bd8c", 0, 0.7, er);
  Cn.emissive.set("#141d25");
  Cn.vertexColors = !0;
  Cn.color.set("#829aae");
  function _e(i, t = xn) {
    let e = new Jn();
    return (e.name = i), t.add(e), e;
  }
  const fabric = surface(Vt("#fffaf3"), "linen", 0.46, 2.1, 0.85);
  const interiorFinish = surface(Vt("#ffffff"), "plaster", 2, 2.22, 0.55);
  var In = _e("Gable 32.5"),
    Mh = _e("Foundation", In),
    xa = _e("Exterior walls", In),
    $i = _e("Roof", In),
    Qi = _e("Timber frame", In),
    kf = _e("Ground floor", In),
    vy = _e("Gables", In),
    My = _e("Joinery", In),
    Xr = _e("Section walls", In);
  function Ue(i, t, e, n = 0, s = 0, r = 0) {
    if (t === Cn) {
      let a = e.attributes.position,
        l = [];
      for (let c = 0; c < a.count; c++) {
        let h = 0.075 + 0.08 * (a.getY(c) + s) + 0.025 * a.getX(c);
        l.push(h, h, h);
      }
      e.setAttribute("color", new ie(l, 3));
    }
    if (t?.userData?.finish && e.attributes.uv) projectUV(e, t);
    let o = new we(e, t);
    return (
      o.position.set(n, s, r),
      (o.castShadow = o.receiveShadow = !0),
      i.add(o),
      o
    );
  }
  function Ct(i, t, e, n, s, r, o, a, l = 0) {
    let c = new Qn(r, o, a);
    let h = Ue(i, t, c, e, n, s);
    return (h.rotation.z = l), h;
  }
  function kr(i, t, e, n, s, r = []) {
    let o = (h) => h.map(([f, d]) => new Q(f, d)),
      a = new xi(o(e));
    a.holes = r.map((h) => new Bs(o(h)));
    let l = new Jo(a, { depth: s, bevelEnabled: !1 }),
      c = l.attributes.uv;
    if (t.map)
      for (let h = 0; h < c.count; h++)
        c.setXY(h, c.getX(h) / 3, c.getY(h) / 1.5);
    return Ue(i, t, l, 0, 0, n - s / 2);
  }
  var bi = (i, t, e, n) => [
      [i, t],
      [e, t],
      [e, n],
      [i, n],
    ],
    ge = 3.35,
    hn = ge + 2.5,
    sv = Math.PI / 4,
    ae = [-1, 1];
  function Si(i, t, e, n, s, r, o, a, l) {
    return Ct(
      i,
      t,
      (e + s) / 2,
      (n + r) / 2,
      o,
      Math.hypot(s - e, r - n),
      a,
      l,
      Math.atan2(r - n, s - e),
    );
  }
  Ct(Mh, xy, 0, -0.21, 0, 4.96, 0.29, 8.1);
  Ct(Mh, gn, 0, -0.075, 0, 5, 0.075, 8.16);
  setExterior();
  const parquet = surface(Vt("#ffffff"), "parquet", 3.4, 2.1, 1.3, "#ebf3ff");
  Ct(kf, parquet, 0, -0.021, 0, 4.698, 0.042, 6.5);

  for (let i of ae) {
    let o = function (u, g, _, p = !1) {
      let m = g.map((P) => P[0]),
        w = g.map((P) => P[1]),
        y = (Math.min(...m) + Math.max(...m)) / 2,
        S = Math.min(...w);
      kr(u, Cn, g, _, 0.028);
      for (let P = 0; P < g.length; P++)
        Si(u, gn, ...g[P], ...g[(P + 1) % g.length], _ + 0.025, 0.082, 0.135);
      p && Ct(u, gn, y, (S + p) / 2, _ + 0.02, 0.074, p - S, 0.09);
    };
    for (let u = 0; u < 6; u++)
      Ct(Mh, yy, 0, -0.02, i * (3.32 + u * 0.14), 4.69, 0.04, 0.136);
    let t = _e("Standing seam", xa);
    (t.rotation.y = (i * Math.PI) / 2), (t.position.x = i * 2.425);
    let e = i === 1 ? 1.32 : -2.3,
      n = i === 1 ? 2.36 : -1.55,
      s = i === 1 ? 1.03 : 1.55,
      r = 2.14;
    kr(t, Ys, bi(-4.09, 0, 4.09, ge), 0, 0.15, [bi(e, s, n, r)]);
    for (let u = 0; u <= 18; u++) {
      let g = (u - 9) * 0.45;
      for (let [_, p] of g > e && g < n
        ? [
            [0, s],
            [r, ge],
          ]
        : [[0, ge]])
        Ct(t, Mi, g, (_ + p) / 2, 0.094, 0.026, p - _, 0.049);
    }
    o(t, bi(e, s, n, r), 0.058, i === 1 ? r : !1);
    for (let u of [s, r])
      Ct(t, Mi, (e + n) / 2, u, 0.106, n - e + 0.15, 0.04, 0.19);
    Ct(xa, Mi, i * 2.49, 0.045, 0, 0.065, 0.09, 8.2);
    for (let u of ae)
      for (let g = 0; g < 30; g++)
        Ct(
          xa,
          mh(),
          i * 2.338,
          ((g + 0.5) * ge) / 30,
          u * 3.67,
          0.028,
          ge / 30 - 0.004,
          0.84,
        );
    Si($i, Ys, 0, hn + 0.055, i * 2.555, ge, 0, 0.115, 8.26),
      Si($i, mh(), 0, hn - 0.033, i * 2.48, ge - 0.013, 0, 0.055, 8.2);
    for (let u = -9; u <= 9; u++)
      Si($i, Mi, 0, hn + 0.154, i * 2.56, ge + 0.094, u * 0.45, 0.055, 0.028);
    Ct($i, Mi, i * 2.531, ge, 0, 0.08, 0.105, 8.27);
    for (let u of ae)
      Si($i, gn, 0, hn + 0.072, i * 2.55, ge + 0.022, u * 4.137, 0.158, 0.057),
        Si(
          $i,
          u === 1 ? qe : Mi,
          0,
          hn - 0.028,
          i * 2.405,
          ge + 0.067,
          u * 4.104,
          0.102,
          0.056,
        ),
        Ct(
          xa,
          u === 1 ? qe : Mi,
          i * 2.407,
          ge / 2,
          u * 4.105,
          0.157,
          ge,
          0.046,
        );
    let a = _e(i === 1 ? "Entry" : "Rear", vy),
      l = _e("Glazing", My);
    for (let u of [a, l])
      (u.position.z = i * 3.175), i < 0 && (u.rotation.y = Math.PI);
    let c =
        i === 1
          ? [
              bi(-1.35, -0.01, -0.45, 2.2),
              bi(-0.19, 0.33, 1.87, 2.2),
              ...ae.map((u) => [
                [0.14 * u, 2.62],
                [1.91 * u, 2.62],
                [1.91 * u, 3.34],
                [0.14 * u, 5.11],
              ]),
            ]
          : [
              [
                [-0.83, 4.33],
                [0.83, 4.33],
                [0, 5.16],
              ],
            ],
      h = [
        [-2.35, -0.02],
        [2.35, -0.02],
        [2.35, ge + 0.15],
        [0, hn],
        [-2.35, ge + 0.15],
      ];
    kr(a, zf[0], h, -0.012, 0.12, c);
    for (let u = 0; u < 52; u++) {
      let g = u * 0.1125,
        _ = g + 0.109,
        p = new xi(h.map((y) => new Q(...y))),
        m = [[(y) => -Math.min(2.35, hn - y), (y) => Math.min(2.35, hn - y)]],
        w = [
          g,
          _,
          ...c
            .flat()
            .map((y) => y[1])
            .filter((y) => y > g && y < _),
        ].sort((y, S) => y - S);
      for (let y = 1; y < w.length; y++) {
        let S = w[y - 1],
          P = w[y],
          R = (S + P) / 2;
        if (P - S < 1e-5) continue;
        let A = [...m[0]];
        for (let C of c)
          for (let X = 0; X < C.length; X++) {
            let [x, M] = C[X],
              [O, F] = C[(X + 1) % C.length];
            M > R != F > R && A.push((B) => x + ((O - x) * (B - M)) / (F - M));
          }
        A.sort((C, X) => C(R) - X(R));
        for (let C = 0; C < A.length; C += 2) {
          let X = A[C],
            x = A[C + 1];
          kr(
            a,
            mh(),
            [
              [X(S), S],
              [x(S), S],
              [x(P), P],
              [X(P), P],
            ],
            0.063,
            0.03,
          );
        }
      }
    }
    c.forEach((u, g) => {
      (i < 0 || g) && o(l, u, 0.081, i < 0 ? !1 : g === 1 ? 2.2 : 4.225);
    });
    let f = _e("Side studs", Qi);
    (f.rotation.y = t.rotation.y), (f.position.x = t.position.x);
    for (let u of [0.04, ge - 0.04]) Ct(f, qe, 0, u, 0, 8.19, 0.08, 0.15);
    for (let u of [
      ...Array.from({ length: 15 }, (g, _) => (_ - 7) * 0.58).filter(
        (g) => g < e - 0.08 || g > n + 0.08,
      ),
      e - 0.03,
      n + 0.03,
    ])
      Ct(f, qe, u, ge / 2, 0, 0.06, ge - 0.16, 0.15);
    for (let u of [s - 0.045, r + 0.045])
      Ct(f, qe, (e + n) / 2, u, 0, n - e, 0.09, 0.15);
    for (let u of [1.12, 2.28])
      for (let [g, _] of [
        [-4.06, e],
        [n, 4.06],
      ])
        Ct(f, qe, (g + _) / 2, u, 0, _ - g, 0.05, 0.135);
    let d = _e("Gable studs", Qi);
    (d.position.z = i * 3.175), Ct(d, qe, 0, 2.33, 0, 4.7, 0.16, 0.15);
    for (let u of [
      -2.3, -1.88, -1.39, -0.41, -0.23, 0.3, 0.85, 1.39, 1.91, 2.3,
    ])
      (i < 0 || u < -0.2 || u > 1.88) &&
        Ct(d, qe, u, 1.125, 0, 0.065, 2.25, 0.15),
        (i < 0 || Math.abs(u) > 1.88) &&
          Ct(
            d,
            qe,
            u,
            (hn - Math.abs(u) + 2.41) / 2,
            0,
            0.065,
            hn - Math.abs(u) - 2.41,
            0.15,
          );
    i > 0 &&
      (Ct(d, qe, 0, 3.99, 0, 0.15, 3.16, 0.15),
      Ct(d, qe, 0.84, 0.29, 0, 2.1, 0.08, 0.15));
    for (let u = -7; u <= 7; u++)
      Si(Qi, qe, 0, hn - 0.12, i * 2.47, ge - 0.09, u * 0.582, 0.17, 0.08);
  }
  Ct($i, Mi, 0, hn + 0.146, 0, 0.135, 0.085, 8.32);
  for (let i = -5; i <= 5; i++)
    Ct(Qi, qe, 0, 4.89, i * 0.582, 1.78, 0.13, 0.075);
  for (let [i, t] of [
    [-2.35, -2.2],
    [-1.4, -0.95],
    [-0.15, 2.35],
  ])
    Vf((i + t) / 2, -0.475, t - i, 0.15);
  Vf(-1.175, -1.825, 0.15, 2.55);
  function Vf(i, t, e, n) {
    Ct(kf, interiorFinish, i, 1.2, t, e, 2.4, n);
    let s = Math.ceil(Math.max(e, n) / 0.55);
    for (let r = 0; r <= s; r++)
      Ct(
        Qi,
        qe,
        i + (r / s - 0.5) * (e - 0.06),
        1.2,
        t + (r / s - 0.5) * (n - 0.06),
        e === 0.15 ? 0.15 : 0.06,
        2.4,
        n === 0.15 ? 0.15 : 0.06,
      );
    for (let r of [0.04, 2.36]) Ct(Qi, qe, i, r, t, e, 0.08, n);
  }
  for (let i of ae) Ct(Xr, _n, i * 2.425, 1.2, 0, 0.15, 2.4, 6.5);
  Ct(Xr, _n, 0, 1.2, -3.175, 4.7, 2.4, 0.15);
  for (let [i, t] of [
    [-2.35, -1.35],
    [-0.45, -0.19],
    [1.87, 2.35],
  ])
    Ct(Xr, _n, (i + t) / 2, 1.2, 3.175, t - i, 2.4, 0.15);
  Ct(Xr, gn, 0.84, 0.19, 3.175, 2.06, 0.38, 0.15);
  Qi.visible = Xr.visible = !1;
  function Hf(i) {
    let t = new Jn(),
      e = new Map();
    i.updateMatrixWorld(!0),
      i.traverseVisible((n) => {
        if (!n.isMesh) return;
        let s = n.geometry.index
          ? n.geometry.toNonIndexed()
          : n.geometry.clone();
        s.applyMatrix4(n.matrixWorld),
          e.has(n.material) || e.set(n.material, []),
          e.get(n.material).push(s);
      });
    for (let [n, s] of e) {
      const batch = Of(s);
      batch.userData.useUV = true;
      Ue(t, n, batch);
    }
    return t;
  }
  var Js = _e("Interiors", In),
    Ri = Vt("#f9efdf"),
    Ci = Vt("#526859"),
    $s = Vt("#879486"),
    Gf = Vt("#bb6237"),
    yn = Vt("#92603c", 0, 0.6, er),
    vn = Vt("#c9995d", 0.6, 0.33),
    is = Vt("#f5f2ea", 0, 0.29),
    Yr = Vt("#cb7951"),
    ts = Vt("#ffdf9a"),
    nr = Vt("#414747"),
    Sh = Vt("#b9b8ad"),
    Wf = Vt("#d1ac7b"),
    Sy = Vt("#405b39");
  ts.emissive.set("#ffcb78");
  ts.emissiveIntensity = 1.6;
  Cn.transparent = !0;
  Cn.opacity = 0.29;
  Cn.depthWrite = !1;
  setInterior();
  var zt = (...i) => Ct(Js, ...i);
  function Re(i, t, e, n, s, r, o, a = 0.055) {
    return Ue(Js, i === _n ? fabric : i, new ga(s, r, o, 2, a), t, e, n);
  }
  function be(i, t, e, n, s, r, o = s) {
    return Ue(Js, i, new On(s, o, r, 28), t, e, n);
  }
  function Ta(i, t, e, n, s, r = s, o = s) {
    let a = Ue(Js, i, new Lr(1, 16, 12), t, e, n);
    return a.scale.set(s, r, o), a;
  }
  function Ea(i, t, e, n) {
    be(Yr, i, t + n * 0.12, e, 0.15 * n, 0.24 * n, 0.11 * n);
    for (let s = 0; s < 11; s++) {
      let r = s * 2.4;
      Ta(
        Sy,
        i + 0.105 * n * Math.sin(r),
        t + n * (0.36 + s * 0.014),
        e + 0.105 * n * Math.cos(r),
        n * 0.055,
        n * 0.23,
        n * 0.033,
      ).rotation.set(0.55 * Math.cos(r), 0, -0.55 * Math.sin(r));
    }
  }
  function Xf(i, t, e, n, s) {
    be(gn, i, t + n / 2, e, 0.008, n),
      be(yn, i, t, e, s * 0.48, 0.18, s),
      be(ts, i, t - 0.086, e, s * 0.91, 0.014),
      Ta(ts, i, t - 0.085, e, 0.045);
  }
  function bh(i, t, e, n) {
    zt(yn, i, t, e, 0.74 * n, 0.94 * n, 0.038),
      zt(Ri, i, t, e + 0.022, 0.68 * n, 0.88 * n, 0.012);
    let s = be(Yr, i + 0.09 * n, t + 0.17 * n, e + 0.036, 0.123 * n, 0.008);
    s.rotation.x = Math.PI / 2;
    for (let r = 0; r < 3; r++) {
      let o = Ta(
        [$s, Ci, nr][r],
        i + (r % 2 ? 0.057 : -0.057) * n,
        t - (0.04 + 0.095 * r) * n,
        e + 0.041 + r * 0.008,
        0.245 * n,
        0.09 * n,
        0.005,
      );
      o.rotation.z = r % 2 ? 0.28 : -0.24;
    }
  }
  zt(gn, -1.337, 1.09, 3.682, 0.072, 2.18, 0.86);
  zt(Ys, -1.294, 1.09, 3.682, 0.024, 2.08, 0.77);
  zt(vn, -1.24, 1, 3.99, 0.095, 0.044, 0.14);
  for (let i of [-1.36, -0.44]) zt(gn, i, 1.11, 3.182, 0.045, 2.22, 0.19);
  zt(gn, -0.9, 2.21, 3.175, 0.97, 0.06, 0.19);
  for (let i of ae) {
    let t = _e("Inner lining", Js);
    (t.rotation.y = (i * Math.PI) / 2),
      (t.position.x = i * 2.338),
      kr(t, interiorFinish, bi(-3.11, 0, 3.11, 3.42), 0, 0.017, [
        i === 1 ? bi(1.32, 1.03, 2.36, 2.14) : bi(-2.3, 1.55, -1.55, 2.14),
      ]),
      Ct(t, An, 0, 0.057, 0, 6.21, 0.114, 0.044),
      Ct(
        t,
        An,
        i === 1 ? 1.84 : -1.925,
        i === 1 ? 1.02 : 1.54,
        0,
        i === 1 ? 1.18 : 0.86,
        0.046,
        0.2,
      );
    for (let e of [-0.38, 0.8, 1.98, 3.06])
      Si(Js, yn, 0, hn - 0.17, i * 2.37, ge - 0.04, e, 0.15, 0.095);
  }
  zt(interiorFinish, 0, 2.47, -1.75, 4.7, 0.14, 2.72);
  zt(interiorFinish, 0, 2.275, -0.475, 4.7, 0.25, 0.15);
  zt(An, 0, 2.56, -0.366, 4.7, 0.18, 0.16);
  for (let i of [-2.2, -1.4, -0.95, -0.15])
    zt(An, i, 1.08, -0.475, 0.045, 2.16, 0.19);
  for (let i of [-1.8, -0.55]) zt(An, i, 2.15, -0.475, 0.85, 0.065, 0.19);
  {
    // Jucu finishes fitted to the original galley, console and lounge footprints.
    const sage = Vt("#8c9f8c", 0, 0.46),
      rim = Vt("#98a996", 0, 0.4),
      shadow = Vt("#4e6156", 0, 0.55),
      brass = Vt("#efbf63", 0.48, 0.26),
      black = Vt("#171b21", 0.25, 0.32),
      glass = Vt("#202b36", 0.34, 0.16),
      teal = Vt("#146376", 0, 0.44),
      deep = Vt("#073342", 0, 0.5),
      stone = surface(Vt("#fffdf7", 0, 0.29), "marble", 2.4, 1.87, 0.35),
      slats = surface(Vt("#ffecd3", 0, 0.51), "oak", 1.8, 1.72, 1.52),
      walnut = surface(Vt("#d5b39a", 0, 0.51), "oak", 1.3, 0.77, 1.32),
      paleOak = surface(Vt("#edf3ff", 0, 0.41), "oak", 1.75, 1.97, 1.3),
      linen = (t, k = 0.44) => surface(Vt(t, 0, 0.92), "linen", k, 2.4, 0.78),
      fabric = linen("#8994a1"),
      seams = linen("#647383"),
      navy = linen("#142634"),
      rug = linen("#405878", 0.91),
      rugEdge = linen("#354965", 0.8),
      bulb = Vt("#fff6de", 0, 0.39);
    // Jucu upholstery, rug, casework and wood samples alongside measured roughness.
    for (const [m, id, k, gain] of [
      [fabric, "jucu-seat", 0.25, 1.37],
      [rug, "jucu-mat", 0.49, 1.3],
      [sage, "jucu-sage", 1.26, 1.38],
      [walnut, "bed-walnut", 0.77, 1.12],
    ]) {
      m.map = tile(id);
      m.map.wrapS = m.map.wrapT = 1002;
      m.color.setScalar(gain);
      m.userData.finish = id;
      m.userData.scale = k;
    }
    bulb.emissive.set("#ffe0ad");
    bulb.emissiveIntensity = 1.5;
    brass.emissive.set("#573407");
    brass.emissiveIntensity = 0.33;
    const line = (m, x, y, z, X, Y, Z, r = 0.008, r2 = r) => {
      const a = Ue(
        Js,
        m,
        new On(r2, r, Math.hypot(X - x, Y - y, Z - z), 10),
        (x + X) / 2,
        (y + Y) / 2,
        (z + Z) / 2,
      );
      a.quaternion.setFromUnitVectors(
        new I(0, 1, 0),
        new I(X - x, Y - y, Z - z).normalize(),
      );
      return a;
    };
    // Recessed shaker panels, slim brass handles with separate returns.
    function door(x, y, z, h, w, side, top = false) {
      const inset = Math.min(0.052, h * 0.16);
      zt(sage, x, y, z, 0.022, h, w);
      for (const s of [-1, 1]) {
        zt(rim, x + 0.016, y, z + (s * (w - inset)) / 2, 0.012, h, inset);
        zt(
          rim,
          x + 0.016,
          y + (s * (h - inset)) / 2,
          z,
          0.012,
          inset,
          w - 2 * inset,
        );
      }
      const Y = y + (top ? -1 : 1) * (h / 2 - (side ? 0.154 : 0.054)),
        Z = z + side * (w / 2 - 0.052),
        dy = side ? 0.083 : 0,
        dz = side ? 0 : 0.092;
      line(brass, x + 0.059, Y - dy, Z - dz, x + 0.059, Y + dy, Z + dz, 0.0068);
      for (const s of [-1, 1])
        line(
          brass,
          x + 0.021,
          Y + s * dy,
          Z + s * dz,
          x + 0.059,
          Y + s * dy,
          Z + s * dz,
          0.0068,
        );
    }
    zt(shadow, -2.05, 0.08, 1.41, 0.51, 0.16, 2.6);
    zt(shadow, -2.05, 0.5, 1.41, 0.55, 0.72, 2.62);
    for (let i = 1; i < 5; i++) {
      const z = 0.365 + i * 0.523;
      if (i === 1) {
        for (const [y, h] of [
          [0.28, 0.27],
          [0.546, 0.242],
          [0.766, 0.18],
        ])
          door(-1.765, y, z, h, 0.515, 0);
      } else door(-1.765, 0.502, z, 0.71, 0.515, i % 2 ? -1 : 1);
    }
    // Built-in oven and microwave at the back end of the run.
    zt(sage, -2.05, 1.626, 0.365, 0.55, 1.542, 0.53);
    door(-1.765, 0.382, 0.365, 0.468, 0.515, 0);
    door(-1.765, 1.972, 0.365, 0.77, 0.515, 0, true);
    for (const [y, h] of [
      [0.903, 0.557],
      [1.386, 0.392],
    ]) {
      zt(black, -1.756, y, 0.365, 0.041, h, 0.511);
      zt(glass, -1.731, y - 0.041, 0.365, 0.012, h - 0.15, 0.448);
      zt(black, -1.722, y - 0.041, 0.365, 0.008, h - 0.203, 0.394);
      zt(nr, -1.713, y + h / 2 - 0.098, 0.365, 0.027, 0.019, 0.443);
      for (const s of [-1, 1]) {
        zt(
          nr,
          -1.727,
          y + h / 2 - 0.098,
          0.365 + s * 0.203,
          0.044,
          0.019,
          0.015,
        );
        line(
          nr,
          -1.739,
          y + h / 2 - 0.041,
          0.365 + s * 0.178,
          -1.716,
          y + h / 2 - 0.041,
          0.365 + s * 0.178,
          0.021,
        );
      }
      zt(teal, -1.734, y + h / 2 - 0.04, 0.365, 0.005, 0.021, 0.063);
    }
    zt(sage, -2.163, 1.989, 1.681, 0.326, 0.816, 2.1);
    for (let i = 1; i < 5; i++)
      door(
        -1.992,
        1.974,
        0.365 + i * 0.523,
        0.776,
        0.514,
        i % 2 ? -1 : 1,
        true,
      );
    zt(black, -2.151, 1.56, 0.902, 0.359, 0.032, 0.506);
    zt(nr, -1.969, 1.56, 0.902, 0.009, 0.023, 0.506);
    zt(bulb, -2.104, 1.573, 1.94, 0.014, 0.006, 1.513);
    // A marble waterfall edge and backsplash. A real sink recess breaks up the slab.
    zt(stone, -2.03, 0.899, 0.992, 0.63, 0.064, 0.728);
    zt(stone, -2.03, 0.899, 2.32, 0.63, 0.064, 0.86);
    for (const s of [-1, 1])
      zt(stone, -2.03 + s * 0.255, 0.899, 1.623, 0.12, 0.064, 0.534);
    zt(stone, -2.03, 0.441, 2.734, 0.63, 0.882, 0.032);
    zt(stone, -2.309, 1.253, 1.68, 0.036, 0.65, 2.104);
    zt(black, -2.03, 0.862, 1.623, 0.414, 0.01, 0.545);
    for (const s of [-1, 1]) {
      zt(black, -2.03 + s * 0.196, 0.901, 1.623, 0.019, 0.076, 0.555);
      zt(black, -2.03, 0.901, 1.623 + s * 0.268, 0.402, 0.076, 0.019);
    }
    be(nr, -2.03, 0.869, 1.623, 0.034, 0.006);
    be(black, -2.257, 1.064, 1.623, 0.016, 0.278);
    for (let i = 0; i < 8; i++) {
      const t = (i * Math.PI) / 8,
        a = t + Math.PI / 8;
      line(
        black,
        -2.153 - 0.104 * Math.cos(t),
        1.203 + 0.104 * Math.sin(t),
        1.623,
        -2.153 - 0.104 * Math.cos(a),
        1.203 + 0.104 * Math.sin(a),
        1.623,
        0.016,
      );
    }
    be(black, -2.049, 1.18, 1.623, 0.019, 0.061);
    be(black, -2.257, 1.031, 1.702, 0.016, 0.2);
    zt(black, -2.022, 0.939, 0.973, 0.443, 0.014, 0.55);
    for (const z of [0.848, 1.098]) {
      be(nr, -2.05, 0.947, z, 0.109, 0.003);
      be(glass, -2.05, 0.949, z, 0.105, 0.003);
      be(rim, -1.835, 0.948, z, 0.01, 0.003);
    }
    for (const z of [2.351, 2.524]) {
      be(is, -2.174, 1.018, z, 0.065, 0.17);
      be(paleOak, -2.174, 1.108, z, 0.069, 0.018);
    }
    Ea(-2.174, 0.932, 2.09, 0.57);
    // Slatted oak on the kitchen end panel, flush with the existing cabinets.
    zt(walnut, -2.049, 1.206, 0.089, 0.549, 2.37, 0.024);
    for (let n = 0; n < 11; n++)
      zt(slats, -2.298 + n * 0.05, 1.206, 0.066, 0.032, 2.37, 0.027);
    // Four staggered opal glass pendants suspended from the gable.
    line(black, -0.79, 4.984, 1.28, -0.79, 2.91, 1.28, 0.009);
    be(black, -0.79, 2.9, 1.28, 0.167, 0.037);
    for (const [dx, dz, b] of [
      [-0.102, -0.065, 2.49],
      [0.089, -0.09, 2.61],
      [0.093, 0.083, 2.39],
      [-0.092, 0.083, 2.55],
    ]) {
      const x = -0.79 + dx,
        z = 1.28 + dz;
      line(black, x, b + 0.072, z, x, 2.9, z, 0.004);
      be(brass, x, b + 0.101, z, 0.017, 0.05);
      Ta(bulb, x, b, z, 0.081, 0.094, 0.081);
    }
    // Fit the Jucu shelving and breakfast bar to the free stretch of wall beside the stairs.
    zt(deep, 2.275, 1.682, 1.421, 0.025, 0.51, 1.34);
    for (const z of [0.765, 1.277, 1.69, 2.077])
      zt(teal, 2.166, 1.682, z, 0.238, 0.52, 0.028);
    for (const y of [1.435, 1.69, 1.927])
      zt(teal, 2.166, y, 1.421, 0.24, 0.025, 1.34);
    for (let i = 0; i < 5; i++)
      zt(
        [paleOak, brass, Ri, walnut, navy][i],
        2.133,
        1.788,
        1.33 + i * 0.055,
        0.152,
        0.168 - i * 0.011,
        0.045,
      );
    Ta(brass, 2.142, 1.537, 0.948, 0.086, 0.091, 0.086);
    Ta(Ri, 2.13, 1.544, 1.86, 0.079, 0.102, 0.079);
    be(brass, 2.13, 1.644, 1.86, 0.028, 0.052);
    zt(paleOak, 2.097, 0.907, 1.422, 0.425, 0.048, 1.281);
    for (const z of [0.8, 2.043])
      zt(paleOak, 2.098, 0.44, z, 0.422, 0.886, 0.041);
    for (const z of [1.146, 1.704]) {
      Re(black, 1.816, 0.61, z, 0.336, 0.073, 0.366, 0.032);
      Re(black, 1.667, 0.766, z, 0.071, 0.32, 0.366, 0.032).rotation.z = 0.081;
      for (const sx of ae)
        for (const sz of ae)
          be(black, 1.818 + sx * 0.134, 0.296, z + sz * 0.138, 0.015, 0.587);
    }
    zt(rug, 0.565, 0.012, 1.85, 1.95, 0.023, 1.65);
    for (let i = 0; i < 6; i++)
      for (let t of ae)
        zt(
          i % 2 ? Ri : Gf,
          0.565,
          0.024,
          1.85 + t * (0.67 + i * 0.022),
          1.92,
          0.002,
          0.013,
        );
    Re(fabric, 0.62, 0.235, 2.664, 1.92, 0.27, 0.754);
    Re(fabric, 0.62, 0.562, 2.968, 1.92, 0.79, 0.193);
    for (let i of ae) {
      Re(fabric, 0.62 + i * 0.898, 0.46, 2.64, 0.13, 0.61, 0.8),
        Re(fabric, 0.62 + i * 0.406, 0.434, 2.566, 0.8, 0.18, 0.61),
        (Re(
          fabric,
          0.62 + i * 0.406,
          0.74,
          2.817,
          0.799,
          0.575,
          0.204,
        ).rotation.x = 0.12),
        (Re(
          i === 1 ? navy : Ri,
          0.62 + i * 0.61,
          0.729,
          2.557,
          0.362,
          0.403,
          0.178,
          0.08,
        ).rotation.x = 0.25);
      for (let t of ae)
        be(yn, 0.62 + i * 0.835, 0.075, 2.65 + t * 0.29, 0.034, 0.15);
    }
    be(paleOak, 0.326, 0.403, 1.568, 0.337, 0.048);
    be(walnut, 0.326, 0.209, 1.568, 0.124, 0.385, 0.194);
    zt(Ri, 0.272, 0.449, 1.535, 0.236, 0.04, 0.176);
    zt(Ci, 0.272, 0.476, 1.535, 0.22, 0.015, 0.156);
    be(Yr, 0.51, 0.49, 1.656, 0.054, 0.126, 0.045);
    Ea(1.998, 0, 2.726, 1.17);
    Xf(0.28, 2.48, 1.79, 3.019, 0.3);
  }
  var mezzHeight = 2.6,
    railZ = -0.31,
    stairTop = -0.61,
    stairFoot = 1.54,
    flightLength = stairFoot - stairTop,
    riser = mezzHeight / 13,
    tread = flightLength / 12;
  for (let i = 0; i < 28; i++)
    zt(
      An,
      -2.31 + ((i + 0.5) * 4.62) / 28,
      2.57,
      -1.707,
      4.62 / 28 - 0.002,
      0.06,
      2.794,
    );
  zt(yn, -0.997, 2.51, 0.091, 0.777, 0.13, 0.804);
  for (let i = 0; i < 5; i++)
    zt(An, -1.386 + (i + 0.5) * 0.1554, 2.585, 0.091, 0.154, 0.03, 0.804);
  zt(yn, -1.358, 2.318, 0.086, 0.055, 0.199, 0.808);
  zt(yn, -0.983, 2.49, 0.493, 0.811, 0.16, 0.064);
  for (let i = 0; i < 12; i++) {
    let t = stairFoot - (i + 0.5) * tread,
      e = riser * (i + 1);
    zt(An, t, e - 0.034, 0.086, tread + 0.021, 0.068, 0.798),
      zt(
        yn,
        t + tread * 0.5 - 0.019,
        e - riser * 0.5,
        0.087,
        0.033,
        riser - 0.012,
        0.764,
      ),
      zt(vn, t + tread * 0.5 - 0.005, e + 0.001, 0.088, 0.012, 0.003, 0.77),
      zt(qe, t, e + 0.429, 0.473, 0.043, 0.875, 0.044);
  }
  for (let i of [-0.266, 0.443])
    Si(Js, yn, stairFoot - 0.022, 0.033, stairTop, 2.416, i, 0.134, 0.069);
  Si(
    Js,
    An,
    stairFoot,
    0.995,
    stairTop,
    mezzHeight + 0.795,
    0.473,
    0.067,
    0.067,
  );
  for (let [i, t, e] of [
    [stairFoot, 0.47, 0],
    [stairTop, 0.47, mezzHeight - 0.08],
    [-1.353, 0.47, mezzHeight],
    [-1.353, railZ, mezzHeight],
  ])
    zt(qe, i, e + 0.438, t, 0.067, 0.89, 0.067);
  function loftRail(i, t, e) {
    zt(An, (i + t) / 2, mezzHeight + 0.838, e, t - i + 0.047, 0.066, 0.062);
    let n = Math.round((t - i) / 0.745);
    zt(qe, (i + t) / 2, mezzHeight + 0.081, e, t - i, 0.065, 0.063);
    for (let s = 0; s <= n; s++) {
      let r = i + ((t - i) * s) / n;
      if ((zt(qe, r, mezzHeight + 0.412, e, 0.062, 0.824, 0.069), s < n))
        for (let o of ae)
          Si(
            Js,
            qe,
            r,
            mezzHeight + 0.462 + o * 0.351,
            r + (t - i) / n,
            mezzHeight + 0.462 - o * 0.351,
            e + o * 0.014,
            0.049,
            0.031,
          );
    }
  }
  loftRail(-1.353, stairTop, 0.472);
  loftRail(stairTop, 2.105, railZ);
  loftRail(-2.105, -1.353, railZ);
  zt(An, -1.353, mezzHeight + 0.838, 0.077, 0.055, 0.065, 0.8);
  for (let i = 0; i < 6; i++)
    zt(qe, -1.353, mezzHeight + 0.412, -0.209 + i * 0.112, 0.036, 0.824, 0.036);
  for (let i = 0; i < 12; i++) {
    let t = 0.23 + i * 0.071,
      e = ((stairFoot - t) * riser) / tread - 0.308;
    zt(An, t, e / 2, 0.27, 0.053, e, 0.05);
  }
  zt(yn, 0.045, 0.505, -0.045, 0.256, 0.052, 0.56);
  Ea(0.033, 0.538, 0.066, 0.652);
  var levelY = mezzHeight;
  zt(Wf, -0.134, levelY + 0.013, -1.519, 1.64, 0.025, 1.73);
  for (let i of ae)
    for (let t = 0; t < 4; t++)
      zt(
        Ci,
        -0.134 + i * (0.679 + 0.036 * t),
        levelY + 0.027,
        -1.519,
        0.016,
        0.005,
        1.725,
      );
  Re(yn, 1.498, levelY + 0.137, -1.855, 1.087, 0.253, 2.083);
  Re(Ri, 1.498, levelY + 0.35, -1.855, 1.076, 0.204, 2.057);
  Re(_n, 1.498, levelY + 0.476, -1.69, 1.098, 0.124, 1.724);
  Re(Yr, 1.498, levelY + 0.545, -1.203, 1.119, 0.053, 0.552);
  Re(Ri, 1.498, levelY + 0.55, -2.624, 0.87, 0.211, 0.413, 0.085).rotation.x =
    0.19;
  Re(Ci, 1.498, levelY + 0.634, -2.416, 0.674, 0.284, 0.172, 0.07).rotation.x =
    -0.19;
  for (let i = 0; i < 12; i++)
    zt(yn, 1.012 + i * 0.087, levelY + 0.396, -2.934, 0.062, 0.784, 0.063);
  zt(An, -0.062, levelY + 0.749, -2.807, 1.498, 0.061, 0.55);
  for (let i of ae)
    zt(yn, -0.062 + i * 0.684, levelY + 0.359, -2.807, 0.069, 0.72, 0.51);
  be(yn, -0.091, levelY + 0.463, -2.397, 0.222, 0.064);
  for (let i of ae)
    for (let t of ae)
      zt(
        gn,
        -0.091 + i * 0.12,
        levelY + 0.22,
        -2.397 + t * 0.119,
        0.027,
        0.441,
        0.027,
      );
  Ea(-0.6, levelY + 0.785, -2.85, 0.684);
  zt(Ri, -0.109, levelY + 0.799, -2.768, 0.345, 0.034, 0.221);
  zt(Gf, -0.109, levelY + 0.822, -2.768, 0.351, 0.012, 0.225);
  be(vn, 0.468, levelY + 0.805, -2.856, 0.107, 0.041);
  be(vn, 0.468, levelY + 0.948, -2.856, 0.018, 0.282);
  Ta(ts, 0.468, levelY + 1.159, -2.856, 0.136);
  Re($s, -1.59, levelY + 0.186, -2.298, 0.868, 0.34, 0.884, 0.135);
  Re($s, -1.59, levelY + 0.49, -2.653, 0.858, 0.628, 0.219, 0.098).rotation.x =
    -0.1;
  Re(Gf, -1.59, levelY + 0.522, -2.431, 0.519, 0.366, 0.169, 0.065).rotation.x =
    -0.17;
  be(yn, -1.739, levelY + 0.203, -1.483, 0.241, 0.405);
  for (let i = 0; i < 3; i++)
    zt(
      [Ri, Ci, Yr][i],
      -1.736,
      levelY + 0.427 + i * 0.044,
      -1.482,
      0.278,
      0.043,
      0.184,
    ).rotation.y = 0.15 * i;
  for (let i of ae) {
    for (let t of [-1.34, -2.9])
      Si(Js, yn, 0, hn - 0.17, i * 2.37, ge - 0.04, t, 0.124, 0.089);
    zt(yn, i * 2.225, levelY + 0.316, -1.716, 0.101, 0.63, 2.77);
  }
  Xf(0.05, 4.622, -1.69, 0.211, 0.12);
  {
    const wallBoards = [An, qe, An, qe];
    for (let i of ae) {
      for (let t = 0; t < 23; t++) {
        let e = 0.075 + t * 0.15;
        if (i === 1 || e < 1.48 || e > 2.22)
          zt(wallBoards[t % 4], i * 2.319, e, 1.355, 0.019, 0.147, 3.514);
        else
          for (let [n, s] of [
            [0.561, 1.923],
            [2.718, 0.764],
          ])
            zt(wallBoards[t % 4], i * 2.319, e, n, 0.019, 0.147, s);
      }
      for (let t = 0; t < 21; t++)
        zt(
          wallBoards[(t * 3) % 4],
          i * (t + 0.5) * 0.11,
          hn - 0.121 - (t + 0.5) * 0.11,
          0,
          0.152,
          0.036,
          6.21,
          -i * sv,
        );
    }
    for (let i = 0; i < 20; i++) {
      let t = 2.67 + i * 0.14,
        e = Math.min(2.31, hn - t - 0.061);
      if (t < 4.26 || t > 5.237)
        zt(wallBoards[i % 4], 0, t, -3.086, e * 2, 0.137, 0.021);
      else {
        let n = Math.max(0.016, 5.23 - t);
        for (let s of ae)
          zt(
            wallBoards[i % 4],
            (s * (e + n)) / 2,
            t,
            -3.086,
            e - n,
            0.137,
            0.021,
          );
      }
    }
    for (let i of [-2.64, -1.69, -0.74])
      zt(gn, 0, 4.879, i, 1.707, 0.173, 0.113);
    for (let i = 0; i < 16; i++)
      for (let [t, e] of [
        [-2.275, 0.15],
        [-1.175, 0.45],
        [1.1, 2.5],
      ])
        zt(wallBoards[i % 4], t, 0.075 + 0.15 * i, -0.391, e, 0.148, 0.014);
    for (let i of [-2.2, -1.4, -0.95, -0.15])
      zt(gn, i, 1.08, -0.365, 0.053, 2.16, 0.048);
    for (let i of [-1.8, -0.55]) zt(gn, i, 2.15, -0.365, 0.86, 0.06, 0.048);
  }

  const commonRoom = Js;
  const bedrooms = [0, 1, 2].map((variant) => {
    Js = new Jn();
    Js.name = ["Ocean", "Olive", "Terracotta"][variant];
    {
      // Jucu bedroom collections. All dimensions below are in metres in the cabin's local frame.
      const teal = variant === 0,
        olive = variant === 1,
        clay = variant === 2,
        cx = 0.78;
      const { sin, cos, PI, abs, sqrt, pow, exp, max, min } = Math;
      const sat = (t) => min(1, max(0, t)),
        mix = (a, b, t) => a + (b - a) * t;
      function swatch(name, color, scale, gain = 1, rough = 0.86) {
        const material = Vt(color, 0, rough);
        material.map = tile("bed-" + name);
        material.color.multiplyScalar(gain);
        material.userData.finish = "bed-" + name;
        material.userData.scale = scale;
        return material;
      }
      const walnut = swatch("walnut", "#ffeddf", 0.61, 1.52, 0.48),
        velour = swatch(
          "velvet",
          teal ? "#086785" : olive ? "#94922b" : "#c55924",
          0.29,
          1.8,
        ),
        casework = Vt(
          teal ? "#045e75" : olive ? "#834723" : "#1e242c",
          0.06,
          0.48,
        ),
        brass = Vt("#e2ac4f", 0.63, 0.24),
        dark = Vt("#201f25", 0.21, 0.47),
        piping = Vt(teal ? "#20232c" : olive ? "#b7b6ad" : "#c4a386"),
        cover = teal
          ? swatch("slate", "#c4b8b8", 0.29, 1.65)
          : olive
            ? surface(Vt("#c4ac92"), "linen", 0.36, 2.1, 0.64)
            : swatch("chenille", "#ffefd7", 0.49, 1.46),
        smallCase = teal
          ? cover
          : swatch("woven", olive ? "#fff5d5" : "#ece4df", 0.39, 1.7),
        sheets = olive
          ? swatch("sateen", "#f2f7ff", 0.71, 1.31, 0.66)
          : surface(Vt("#f4f4fa"), "linen", 0.38, 2.54, 0.56),
        plain = surface(Vt("#f7f6f8"), "linen", 0.35, 2.42, 0.49),
        wool = surface(Vt("#d5c6b7"), "linen", 0.34, 2.04, 0.46),
        drapes = swatch("drape", clay ? "#c29d70" : "#53637c", 0.4, 1.67),
        lamp = Vt("#fff7e2", 0.05, 0.26);
      lamp.emissive.set("#ffca65");
      lamp.emissiveIntensity = 2.3;
      // Custom fabric grids preserve the weave along the folds.
      function mesh(mat, n, m, point, repeatX = 1, repeatY = 1) {
        const g = new Pe(),
          p = [],
          uv = [],
          faces = [];
        for (let j = 0; j <= m; j++)
          for (let i = 0; i <= n; i++) {
            const u = i / n,
              v = j / m;
            p.push(...point(u, v));
            uv.push(u * repeatX, v * repeatY);
            if (i && j) {
              const q = j * (n + 1) + i;
              faces.push(q - n - 2, q - n - 1, q - 1, q - n - 1, q, q - 1);
            }
          }
        g.setAttribute("position", new ie(p, 3));
        g.setAttribute("uv", new ie(uv, 2));
        g.setIndex(faces);
        g.computeVertexNormals();
        g.userData.useUV = true;
        mat.side = Fe;
        return Ue(Js, mat, g);
      }
      function line(mat, a, b, r = 0.006, n = 6) {
        const start = new I(...a),
          end = new I(...b),
          dir = end.clone().sub(start);
        const obj = Ue(
          Js,
          mat,
          new On(r, r, dir.length(), n, 1, true),
          ...start.lerp(end, 0.5).toArray(),
        );
        obj.quaternion.setFromUnitVectors(new I(0, 1, 0), dir.normalize());
        return obj;
      }
      function cord(mat, n, point, r, facets = 5) {
        let prev = point(0);
        for (let i = 1; i <= n; i++) {
          const next = point(i / n);
          line(mat, prev, next, r, facets);
          prev = next;
        }
      }
      function luminous(mat, kind) {
        const c = document.createElement("canvas");
        c.width = 128;
        c.height = 256;
        const ctx = c.getContext("2d"),
          im = ctx.createImageData(128, 256);
        for (let j = 0; j < 256; j++)
          for (let i = 0; i < 128; i++) {
            const x = i / 127,
              y = 1 - j / 255;
            const d =
              kind === "bar"
                ? y * 1.065
                : Math.hypot((x - 0.5) * 0.696, (y - 0.635) * 2.4);
            const intensity =
              kind === "bar"
                ? 0.89 * exp(-d * 20) + 0.1 * exp(-d * 4)
                : 1.24 * exp((-d * d) / 0.019) + 0.31 * exp((-d * d) / 0.077);
            const f = 255 * min(1, pow(intensity, 0.48));
            im.data.set([f, f, f, 255], (j * 128 + i) * 4);
          }
        ctx.putImageData(im, 0, 0);
        mat.emissiveMap = new ei(c);
        mat.emissiveMap.colorSpace = ve;
        mat.emissive.set(kind === "bar" ? "#19ff53" : "#ffb32a");
        mat.emissiveIntensity = kind === "bar" ? 1.65 : 1.75;
        return mat;
      }
      zt(interiorFinish, 0.62, 1.2, -3.088, 3.44, 2.4, 0.022);
      zt(wool, 0.61, 0.012, -1.815, 3.419, 0.024, 2.535);
      if (teal) {
        // Four upholstered panel runs, with alternating diagonal seams.
        const inset = Vt("#073c4a"),
          panel = luminous(walnut.clone(), "spots");
        panel.userData = {};
        for (const dir of [-1, 1]) {
          const x = cx + dir * 1.19;
          mesh(panel, 1, 1, (u, v) => [x + (u - 0.5) * 0.695, v * 2.4, -3.045]);
          zt(walnut, x, 1.2, -3.066, 0.697, 2.4, 0.038);
          zt(casework, x + dir * 0.344, 1.193, -3.027, 0.023, 2.386, 0.053);
          // Twisted ribbon sconces, gold backplates and light diffusers.
          Re(brass, x, 1.52, -3.005, 0.074, 0.192, 0.055, 0.012);
          for (const s of [-1, 1]) {
            const curve = (t) => [
              x + s * 0.065 * sin((t - 0.05) * PI * 1.37),
              1.357 + 0.333 * t,
              -2.945 + s * 0.036 * cos(t * PI * 1.49),
            ];
            cord(brass, 17, curve, 0.0165, 7);
            cord(
              lamp,
              17,
              (t) => {
                const [a, b, c] = curve(t);
                return [a, b, c + 0.011];
              },
              0.009,
              6,
            );
          }
        }
        zt(walnut, -0.927, 1.2, -3.037, 0.344, 2.4, 0.035);
        zt(inset, cx, 1.2, -3.039, 1.702, 2.39, 0.049);
        const pitch = 0.256;
        for (let k = 0; k < 4; k++)
          for (let j = -1; j < 10; j++) {
            const lift = (u) => j * pitch + 0.218 * (k % 2 ? u : 1 - u);
            if (
              min(lift(0), lift(1)) > 2.385 ||
              max(lift(0), lift(1)) + pitch < 0.21
            )
              continue;
            mesh(
              velour,
              6,
              6,
              (u, v) => {
                const x = cx - 0.851 + k * 0.4255 + 0.002 + 0.4215 * u,
                  y = max(0.2, min(2.396, lift(u) + 0.251 * v));
                const puff = pow(max(0, sin(u * PI) * sin(v * PI)), 0.28);
                return [
                  x,
                  y,
                  -3.013 + 0.059 * puff + 0.003 * cos(11 * u + 7 * v),
                ];
              },
              1.3,
              1,
            );
          }
      } else if (olive) {
        const mural = swatch("mural", "#fff9ff", 1, 1.12, 0.93);
        mesh(mural, 1, 1, (u, v) => [-1.096 + 3.426 * u, v * 2.4, -3.072]);
        let x = cx - 0.855;
        for (const width of [0.257, 0.154, 0.151, 0.586, 0.151, 0.154, 0.257]) {
          Re(
            velour,
            x + width / 2,
            0.848,
            -3.007,
            width - 0.004,
            1.189,
            0.137,
            0.037,
          );
          x += width;
        }
      } else {
        const concrete = luminous(
          surface(Vt("#cfcabe"), "plaster", 1.8, 1.8, 0.56),
          "bar",
        );
        concrete.userData = {};
        mesh(concrete, 1, 1, (u, v) => [
          -1.096 + 3.426 * u,
          1.45 + v * 0.95,
          -3.064,
        ]);
        zt(casework, 0.615, 0.722, -3.023, 3.43, 1.444, 0.095);
        const strip = Vt("#32db5a");
        strip.emissive.set("#10ff38");
        strip.emissiveIntensity = 1.6;
        zt(strip, 0.615, 1.448, -3.002, 3.421, 0.012, 0.042);
        for (const sign of [-1, 1])
          Re(
            velour,
            cx + sign * 0.423,
            0.846,
            -2.919,
            0.84,
            1.126,
            0.122,
            0.049,
          );
      }
      // Upholstered plinth, mattress and independent folded layers.
      Re(velour, cx, 0.207, -1.995, 1.706, 0.382, 2.004, 0.047);
      Re(velour, cx, 0.342, -1.101, 1.737, 0.124, 0.234, 0.043);
      Re(plain, cx, 0.467, -1.996, 1.628, 0.221, 1.947, 0.073);
      const quilt = (u, v, style) => {
        const x = (u - 0.5) * (style === 2 ? 1.918 : 1.988),
          t = abs(x),
          edge = max(0, t - 0.773);
        const head =
          style === 0
            ? -2.532
            : style === 1
              ? -2.255
              : style === 2
                ? -1.49 - 0.271 * x
                : -1.913 + 0.392 * x;
        const foot = style === 3 ? -0.979 - 0.136 * x : -0.968;
        const z =
          mix(foot, head, v) +
          0.018 * sin(u * 8 + style) +
          0.011 * sin(u * 15 + v * 5);
        const flick =
          0.007 * cos(21 * u + 15 * v) +
          0.004 * sin(63 * u + 6 * v) +
          0.003 * cos(42 * v);
        let y = 0.597 + flick + 0.025 * sin(PI * v) + 0.018 * sin(PI * u);
        if (olive) {
          const a = sin((u * 7.5 + v * 5) * PI),
            b = sin((u * 7.5 - v * 5) * PI);
          y +=
            0.022 * pow(abs(a * b), 0.57) - 0.017 * exp(-5 * (a * a + b * b));
        }
        if (!style) y += 0.026 * exp(-((v - 0.936) ** 2) / 0.003);
        if (style) y += 0.045 + 0.011 * sin(v * 15 + u);
        if (style === 2)
          y += 0.047 * exp(-((v - 0.75 - 0.157 * sin(u * 5)) ** 2) / 0.018);
        const ripple = 0.008 * sin(v * 28 + style) + 0.004 * cos(v * 55);
        return [
          cx +
            Math.sign(x) *
              (min(0.776, t) +
                0.066 * (1 - exp(-edge * 35)) +
                (style ? 0.032 : 0) * sat(edge / 0.06) +
                (edge > 0.01 ? ripple * sat(edge / 0.11) : 0)),
          y - max(0, edge - 0.012) * 0.92 - max(0, z + 1.079) * 0.67,
          z,
        ];
      };
      mesh(
        sheets,
        olive ? 64 : 34,
        olive ? 48 : 30,
        (u, v) => quilt(u, v, 0),
        2.85,
        2.08,
      );
      const style = variant + 1;
      mesh(
        cover,
        38,
        27,
        (u, v) => quilt(u, v, style),
        teal ? 8.6 : 3.64,
        teal ? 6.21 : 1.76,
      );
      cord(piping, 30, (t) => quilt(t, 0.994, 0), 0.005);
      if (olive)
        for (let k = 0; k < 39; k++) {
          const [x, y, z] = quilt((k + 0.5) / 39, 0.006, 2);
          line(
            cover,
            [x, y, z],
            [x + 0.009 * sin(k * 7), y - 0.098 - 0.016 * cos(k), z + 0.025],
            0.006,
            4,
          );
        }
      function cushion(mat, x, y, z, w, h, d, angle, twist) {
        for (const dir of [-1, 1]) {
          const obj = mesh(
            mat,
            18,
            14,
            (u, v) => {
              const a = u * 2 - 1,
                b = v * 2 - 1,
                loft = pow(max(0, (1 - a * a) * (1 - b * b)), 0.37);
              const crease =
                0.009 * sin(a * 11 + b * 6) + 0.004 * sin(b * 25 + 8 * a);
              return [
                a * w * 0.5 * (1 - 0.09 * (1 - b * b)),
                b * h * 0.5 * (1 - 0.09 * (1 - a * a)) + 0.009 * cos(a * 8),
                dir * (d * 0.73 * loft + crease * loft),
              ];
            },
            w / (mat.userData.scale || 0.38),
            h / (mat.userData.scale || 0.38),
          );
          obj.position.set(x, y, z);
          obj.rotation.set(angle, 0.044 * twist, 0.037 * twist);
        }
      }
      for (const s of [-1, 1]) {
        cushion(
          olive ? sheets : plain,
          cx + s * 0.384,
          0.819,
          -2.697,
          0.763,
          0.478,
          0.181,
          -0.261,
          s,
        );
        cushion(
          smallCase,
          cx + s * 0.292,
          olive ? 0.787 : 0.739,
          -2.488,
          0.492,
          olive ? 0.414 : 0.287,
          0.146,
          -0.182,
          s,
        );
        const x = cx + s * 1.174;
        // Cantilevered walnut drawers with inset fronts, fine reveals and pulls.
        zt(clay ? casework : walnut, x, 0.413, -2.813, 0.581, 0.226, 0.423);
        zt(dark, x, 0.411, -2.597, 0.558, 0.2, 0.012);
        zt(
          clay ? is : olive ? walnut : casework,
          x,
          0.411,
          -2.587,
          0.548,
          0.193,
          0.018,
        );
        const pull = olive ? 0.043 : 0.102;
        line(
          brass,
          [x - pull, 0.408, -2.544],
          [x + pull, 0.408, -2.544],
          0.008,
          8,
        );
        for (const a of [-1, 1])
          line(
            brass,
            [x + pull * a, 0.408, -2.578],
            [x + pull * a, 0.408, -2.545],
            0.007,
          );
        const z = clay ? -2.965 : teal ? -3.025 : -3.055;
        zt(is, x, 0.697, z, 0.129, 0.072, 0.018);
        for (const a of [-1, 1])
          be(nr, x + a * 0.029, 0.697, z + 0.011, 0.018, 0.006).rotation.x =
            PI / 2;
        if (olive) {
          Ta(lamp, x, 0.587, -2.793, 0.089, 0.065, 0.089);
          be(lamp, x, 0.701, -2.793, 0.071, 0.149, 0.143);
          be(brass, x, 0.777, -2.793, 0.07, 0.009);
        }
        if (teal && s > 0) {
          Ta(is, x, 0.639, -2.817, 0.063, 0.12, 0.064);
          be(is, x, 0.739, -2.817, 0.04, 0.031);
          for (let j = 0; j < 8; j++) {
            const a = -0.988 + 0.283 * j;
            line(
              brass,
              [x, 0.744, -2.817],
              [
                x + 0.15 * sin(a),
                0.77 + 0.142 * cos(a),
                -2.806 + 0.034 * sin(3 * j),
              ],
              0.002,
            );
            Ta(
              velour,
              x + 0.134 * sin(a),
              0.78 + 0.161 * cos(a),
              -2.801 + 0.034 * sin(3 * j),
              0.025,
              0.119,
              0.022,
            ).rotation.z = -a;
          }
        }
      }
      // Window treatment and tied-back curtains on the exterior wall.
      line(brass, [2.206, 2.31, -2.814], [2.206, 2.31, -0.86], 0.014, 9);
      const sheer = Vt("#f6f5f2");
      sheer.transparent = true;
      sheer.opacity = 0.32;
      sheer.depthWrite = false;
      mesh(sheer, 72, 5, (u, v) => [
        2.26 + 0.021 * sin(u * PI * 26 + v),
        0.045 + v * 2.228,
        -2.59 + 1.465 * u,
      ]).castShadow = false;
      for (const s of [-1, 1]) {
        const center = -1.85 + s * 0.756;
        mesh(
          drapes,
          26,
          17,
          (u, v) => {
            const pinch = exp(-((v - 0.398) ** 2) / 0.023),
              splay = 0.341 - 0.249 * pinch + 0.19 * v ** 3;
            return [
              2.148 + 0.045 * (1 - 0.59 * pinch) * sin(u * 9 * PI + v * 0.61),
              0.043 + 2.233 * v + 0.013 * cos(19 * u) * (1 - v),
              center + (u - 0.5) * splay - s * 0.091 * v ** 3,
            ];
          },
          1,
          3.4,
        );
        line(
          brass,
          [2.114, 0.947, center - 0.069],
          [2.114, 0.918, center + 0.069],
          0.013,
        );
      }
      // Layered pendant with warm diffuser.
      be(dark, cx, 2.392, -1.68, 0.072, 0.016);
      be(dark, cx, 2.307, -1.68, 0.006, 0.178);
      be(dark, cx, 2.177, -1.68, 0.198, 0.117);
      be(brass, cx, 2.118, -1.68, 0.183, 0.013);
      be(lamp, cx, 2.103, -1.68, 0.141, 0.02);
    }

    const fitted = Hf(Js);
    fitted.name = Js.name;
    fitted.children.forEach((child) => {
      if (child.material.transparent) child.castShadow = false;
      else contactLight(child.material);
    });
    Js = commonRoom;
    return fitted;
  });
  {
    // Jucu finishes on the original shower room footprint, in cabin-local metres.
    const black = Vt("#14191e", 0.38, 0.34),
      blue = Vt("#086895", 0.08, 0.42),
      chrome = Vt("#8299a6", 0.72, 0.22);
    const floor = surface(Vt("#24638a"), "plaster", 0.87, 1.98, 0.45);
    const cove = Vt("#fffbe5");
    cove.emissive.set("#ffda93");
    cove.emissiveIntensity = 2.2;
    const ceramic = Vt("#fcffff", 0, 0.23);
    const tex = tile("jucu-terrazzo");
    tex.wrapS = tex.wrapT = 1002;
    const wall = Vt("#fffaf4", 0, 0.43, tex);
    wall.color.multiplyScalar(1.38);

    wall.normalMap = tile("plaster", true);
    wall.normalScale.set(0.27, 0.27);
    wall.customProgramCacheKey = () => "jucuTerrazzo";
    wall.onBeforeCompile = (shader) => {
      shader.vertexShader =
        "varying vec3 bathLocal;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nbathLocal=position;",
        );
      shader.fragmentShader =
        "varying vec3 bathLocal;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
      vec3 b=bathLocal;
      outgoingLight *= (.63+.37*smoothstep(.02,.58,b.y));
      outgoingLight += vec3(1.,.53,.125)*exp(-15.*abs(2.364-b.y))*1.5*diffuseColor.rgb;
      float vanitySpot=length((b.zy-vec2(-1.07,1.986))*vec2(4.5,6.6));
      outgoingLight += (b.x < -2.29 ? .35 : 0.)*vec3(.74,.87,1.)*exp(-vanitySpot*vanitySpot);
      #include <opaque_fragment>`,
        );
    };
    // Thin tile cladding. Trim it to the original sill and jambs.
    function panel(x, y, z, w, h, d) {
      const g = zt(wall, x, y, z, w, h, d).geometry,
        { position: p, uv } = g.attributes;
      for (let i = 0; i < p.count; i++)
        uv.setXY(
          i,
          ((w > d ? p.getX(i) + x : p.getZ(i) + z) + x * 0.023) / 0.81,
          (p.getY(i) + y) / 0.93,
        );
    }
    const gap = 0.0018;
    for (let j = 0; j < 4; j++) {
      const low = j * 0.6;
      for (let i = 0; i < 2; i++)
        panel(
          -2.056 + i * 0.533,
          low + 0.3,
          -3.074,
          0.533 - gap,
          0.6 - gap,
          0.024,
        );
      for (let i = 0; i < 5; i++) {
        const a = -3.064 + i * 0.5028,
          b = a + 0.5028;
        panel(-1.255, low + 0.3, (a + b) / 2, 0.01, 0.6 - gap, 0.5028 - gap);
        const ys = [
          low,
          ...[1.55, 2.14].filter((y) => y > low && y < low + 0.6),
          low + 0.6,
        ];
        for (let n = 1; n < ys.length; n++) {
          const mid = (ys[n] + ys[n - 1]) / 2;
          for (const [u, v] of mid > 1.55 && mid < 2.14
            ? [
                [a, Math.min(-2.3, b)],
                [Math.max(-1.55, a), b],
              ]
            : [[a, b]]) {
            if (v - u > 0.003)
              panel(
                -2.325,
                mid,
                (u + v) / 2,
                0.018,
                ys[n] - ys[n - 1] - 0.0008,
                v - u - gap,
              );
          }
        }
      }
    }
    zt(blue, -1.785, 0.009, -1.815, 1.065, 0.017, 2.53);
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 2; j++)
        zt(
          floor,
          -2.05 + j * 0.53,
          0.018,
          -0.803 - i * 0.506,
          0.528,
          0.016,
          0.504,
        );
    for (const x of [-2.3, -1.278])
      zt(cove, x, 2.383, -1.807, 0.027, 0.026, 2.51);
    zt(cove, -1.789, 2.383, -3.04, 1.012, 0.026, 0.027);
    // Same low shower tray, matte rail, wall mixer, flexible hose and shower heads.
    Re(ceramic, -1.78, 0.054, -2.662, 1.054, 0.073, 0.79, 0.015);
    zt(black, -1.73, 0.093, -2.81, 0.39, 0.005, 0.057);
    for (let i = 0; i < 9; i++)
      zt(chrome, -1.89 + i * 0.04, 0.096, -2.81, 0.002, 0.001, 0.052);
    const rod = (m, a, b, r) => {
      const from = new I(...a),
        to = new I(...b),
        dir = to.sub(from),
        mid = from.clone().addScaledVector(dir, 0.5);
      const mesh = Ue(
        Js,
        m,
        new On(r, r, dir.length() + 0.001, 12),
        mid.x,
        mid.y,
        mid.z,
      );
      mesh.quaternion.setFromUnitVectors(new I(0, 1, 0), dir.normalize());
      return mesh;
    };
    be(black, -1.73, 2.12, -2.72, 0.143, 0.024);
    be(nr, -1.73, 2.105, -2.72, 0.136, 0.006);
    for (let n of [6, 12, 18])
      for (let i = 0; i < n; i++) {
        const a = (2 * Math.PI * i) / n;
        be(
          black,
          -1.73 + n * 0.0067 * Math.cos(a),
          2.101,
          -2.72 + n * 0.0067 * Math.sin(a),
          0.003,
          0.004,
        );
      }
    rod(black, [-1.73, 2.16, -3.02], [-1.73, 2.16, -2.72], 0.014);
    be(black, -1.73, 2.146, -2.72, 0.016, 0.035);
    be(black, -1.73, 1.6, -3.02, 0.015, 1.14);
    rod(black, [-1.864, 1.064, -2.986], [-1.596, 1.064, -2.986], 0.025);
    for (const x of [-1.813, -1.647])
      rod(black, [x, 1.064, -3.062], [x, 1.064, -2.986], 0.026);
    const hose = new Rr(
      [
        [-1.68, 1.05, -2.986],
        [-1.69, 0.693, -2.96],
        [-1.96, 0.663, -2.922],
        [-1.94, 1.599, -2.935],
      ].map((a) => new I(...a)),
    ).getPoints(28);
    for (let i = 1; i < hose.length; i++)
      rod(black, hose[i - 1].toArray(), hose[i].toArray(), 0.008);
    rod(black, [-1.94, 1.6, -2.935], [-1.955, 1.823, -2.864], 0.014);
    rod(black, [-1.944, 1.714, -3.06], [-1.944, 1.714, -2.9], 0.026);
    be(black, -1.955, 1.838, -2.862, 0.06, 0.026).rotation.x = -0.89;
    // Floating WC in front of the concealed flush plate.
    Re(ceramic, -1.398, 0.326, -1.855, 0.29, 0.238, 0.322, 0.081);
    Ta(ceramic, -1.495, 0.354, -1.855, 0.237, 0.135, 0.18);
    for (const [h, depth] of [
      [0.45, 0.042],
      [0.49, 0.026],
    ]) {
      const outline = [
        [0.208, -0.17],
        [0.208, 0.17],
        [-0.045, 0.17],
      ];
      for (let i = 1; i <= 28; i++)
        outline.push([
          -0.045 - 0.182 * Math.sin((i * Math.PI) / 28),
          0.17 * Math.cos((i * Math.PI) / 28),
        ]);
      const lid = kr(Js, ceramic, outline, 0, depth);
      lid.position.set(-1.49, h, -1.855);
      lid.rotation.x = -Math.PI * 0.5;
    }
    zt(chrome, -1.27, 0.991, -1.855, 0.021, 0.128, 0.204);
    for (const z of [-1.903, -1.81])
      zt(nr, -1.282, 0.976, z, 0.006, 0.062, 0.088);
    // Open shelf, framed blue fronts, black bar pulls and warm pale worktop.
    zt(blue, -2.19, 0.321, -1.07, 0.27, 0.39, 0.55);
    for (const z of [-1.206, -0.934]) {
      zt(blue, -2.044, 0.321, z, 0.021, 0.375, 0.264);
      for (const s of [-1, 1]) {
        zt(blue, -2.03, 0.321, z + s * 0.118, 0.012, 0.37, 0.025);
        zt(blue, -2.03, 0.321 + s * 0.172, z, 0.012, 0.025, 0.215);
        zt(black, -2.014, 0.455, z + s * 0.059, 0.044, 0.011, 0.011);
        zt(black, -2.168, 0.632, z + s * 0.106, 0.268, 0.238, 0.012);
      }
      zt(black, -1.992, 0.455, z, 0.011, 0.012, 0.132);
    }
    Re(is, -2.17, 0.791, -1.07, 0.318, 0.08, 0.56, 0.008);
    // Lathed vessel with a thin rolled rim and a recessed waste.
    const points = [],
      indices = [],
      uv = [],
      segments = 44;
    const section = [
      [0.058, 0.83],
      [0.084, 0.835],
      [0.11, 0.854],
      [0.123, 0.883],
      [0.128, 0.932],
      [0.122, 0.933],
      [0.118, 0.899],
      [0.107, 0.883],
      [0.085, 0.866],
      [0.014, 0.856],
    ];
    section.forEach(([radius, y], j) => {
      for (let i = 0; i <= segments; i++) {
        const a = (2 * Math.PI * i) / segments,
          n = points.length / 3,
          m = n - segments - 1;
        points.push(
          -2.145 + radius * Math.sin(a),
          y,
          -1.07 + radius * 1.29 * Math.cos(a),
        );
        uv.push(i / segments, j / 10);
        if (i && j) indices.push(m - 1, m, n, n, n - 1, m - 1);
      }
    });
    const bowl = new Pe();
    bowl.setAttribute("position", new ie(points, 3));
    bowl.setAttribute("uv", new ie(uv, 2));
    bowl.setIndex(indices);
    bowl.computeVertexNormals();
    Ue(Js, black, bowl);
    be(chrome, -2.145, 0.855, -1.07, 0.017, 0.007);
    be(black, -2.287, 0.955, -1.07, 0.015, 0.25);
    rod(black, [-2.287, 1.032, -1.07], [-2.158, 1.032, -1.07], 0.011);
    be(black, -2.158, 1.021, -1.07, 0.012, 0.023);
    zt(black, -2.256, 1.08, -1.07, 0.085, 0.008, 0.015);
    // Arched frame and three directional vanity lights.
    // Trace the reflecting ray to the tiled wall, floor and ceiling in cabin space.
    const mirror = Vt("#bac8ce", 0.35, 0.15);
    mirror.envMapIntensity = 0.26;
    mirror.customProgramCacheKey = () => "jucuArch";
    mirror.onBeforeCompile = (shader) => {
      shader.uniforms.bathPattern = { value: tex };
      shader.vertexShader =
        "varying vec3 archPos,eyeInCabin;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `
      #include <begin_vertex>
      archPos=position;
      eyeInCabin=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);`,
        );
      shader.fragmentShader =
        "varying vec3 archPos,eyeInCabin; uniform sampler2D bathPattern;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
      vec3 ray=reflect(normalize(archPos-eyeInCabin),vec3(1.,0.,0.));
      vec3 distToFace=(mix(vec3(-2.31,.026,-3.062),vec3(-1.26,2.4,-.55),step(vec3(0.),ray))-archPos)/ray;
      float hitDist=min(distToFace.x,min(distToFace.y,distToFace.z));
      vec3 hit=archPos+ray*hitDist;
      bool sideHit=distToFace.x<=distToFace.z;
      vec2 coords=vec2(sideHit?hit.z-.029:hit.x-.04,hit.y);
      vec3 tint=texture2D(bathPattern,coords/vec2(.81,.93)).rgb*vec3(.69,.71,.74);
      tint+=vec3(.9,.48,.12)*exp(-14.*abs(hit.y-2.37));
      if(sideHit && abs(hit.z+1.855)<.102 && abs(hit.y-.991)<.064)tint=vec3(.12,.17,.22);
      if(!sideHit && hit.z>-.56)tint=vec3(.43,.45,.43);
      if(!sideHit && hit.z<-3.05 && abs(hit.x+1.73)<.014 && hit.y>1.06 && hit.y<2.15)tint=vec3(.032);
      if(distToFace.y<=min(distToFace.x,distToFace.z)) tint=hit.y>1.?vec3(.75,.72,.68):vec3(.025,.1,.152);
      outgoingLight=mix(tint,outgoingLight,.12);
      #include <opaque_fragment>`,
        );
    };
    for (const [mat, r, x] of [
      [black, 0.256, -2.298],
      [mirror, 0.25, -2.283],
    ]) {
      const p = [
        [-r, 1.371 - r],
        [r, 1.371 - r],
      ];
      for (let i = 0; i <= 30; i++)
        p.push([
          r * Math.cos((i * Math.PI) / 30),
          1.677 + r * Math.sin((i * Math.PI) / 30),
        ]);
      const arch = kr(Js, mat, p, 0, 0.016);
      arch.position.set(x, 0, -1.07);
      arch.rotation.y = Math.PI / 2;
    }
    zt(vn, -2.282, 2.05, -1.07, 0.04, 0.055, 0.35);
    for (let j = -1; j <= 1; j++) {
      const a = [-2.27, 2.052, -1.07 + j * 0.134],
        b = [-2.222, 1.986, -1.07 + j * 0.161];
      rod(black, a, b, 0.032);
      rod(cove, b, [b[0] + 0.004, b[1] - 0.006, b[2] + j * 0.003], 0.026);
    }
    Ea(-2.26, 1.564, -2.161, 0.42);
  }

  addDetails(); // Coordinates are in the shared cabin's local metre grid after merging.
  function contactLight(material) {
    material.customProgramCacheKey = () => "cabinFalloff";
    material.onBeforeCompile = (shader) => {
      shader.vertexShader =
        "varying vec3 cabinPoint;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\ncabinPoint = position;",
        );
      shader.fragmentShader =
        "varying vec3 cabinPoint;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
      vec3 cp=cabinPoint;
      float wallDistance=min(abs(2.33-abs(cp.x)),abs(3.1-abs(cp.z)));
      float insideMask=(1.-smoothstep(3.10,3.35,abs(cp.z)))*(1.-smoothstep(2.33,2.4,abs(cp.x)));
      float heightAO=.58+.42*smoothstep(-.05,.53,cp.y);
      float ceiling=mix(1.,.72,smoothstep(1.86,2.48,cp.y)*(1.-step(-.48,cp.z)));
      float wallShade=1.-.39*(1.-smoothstep(.0,.30,wallDistance))*(1.-smoothstep(.02,.42,cp.y));
      float rear=mix(.76,1.,smoothstep(-2.95,2.6,cp.z));
      float shade=heightAO*wallShade*ceiling*rear;
      outgoingLight*=mix(.96,shade,insideMask);
      #include <opaque_fragment>
    `,
        );
    };
  }
  for (const mat of [
    parquet,
    An,
    yn,
    interiorFinish,
    Ci,
    Ri,
    $s,
    Gf,
    Yr,
    Sh,
    is,
    Wf,
    fabric,
  ])
    contactLight(mat);

  var wy = Hf(In);
  xn.remove(In);
  var ir = _e("Lake meadow"),
    Ve = _e("Landscape", ir),
    ji = Vt("#77553a"),
    qs = Vt("#343839"),
    qr = Vt("#dec59e"),
    sr = Vt("#bf895a"),
    Ty = Vt("#bab397"),
    Bn = Vt("#428080", 0.05, 0.34),
    Zr = Vt("#91a462"),
    wh = Vt("#858684");
  function Th(i, t, e = 1) {
    let n = document.createElement("canvas");
    n.width = n.height = 512;
    let s = n.getContext("2d");
    (s.fillStyle = "#dedede"), s.fillRect(0, 0, 512, 512);
    for (let o of [32, 12, 4, 1]) {
      s.globalAlpha = o === 1 ? 0.36 : 0.12;
      for (let a = 0; a < 42e4 / o / o; a++)
        (s.fillStyle = Et() < 0.48 ? "#666" : "#fff"),
          s.fillRect(Et() * 512, Et() * 512, o, o);
    }
    let r = new ei(n);
    (r.wrapS = r.wrapT = Un),
      r.repeat.set(t, t * e),
      (r.colorSpace = ve),
      (r.anisotropy = 4),
      (i.map = r);
  }
  Th(Bn, 2, 6);
  setLandscape();
  function Ei(i, t, e, n, s, r = 0, o = 0) {
    let a = Ct(Ve, i, t, r - 0.06, e, n, 0.12, s);
    return (a.rotation.y = o), a;
  }
  Ei(Zr, 0, 0, 960, 960);
  var Eh = [],
    Qe = [
      [-45, -7, -0.34],
      [-26, 0, 1.57],
      [-4, -11, -1.57],
      [15, -9, -0.15],
      [30, 1, 3.06],
      [46, -9, 0.1],
    ],
    Ey = [
      [-54, -5],
      [-51, 0],
      [-43, 1],
      [-33, -7],
      [-25, -8],
      [-15, -7],
      [-6, -5],
      [1, -6],
      [6, -4],
      [9, 2],
      [15, 3],
      [21, -2],
      [24, -10],
      [29, -13],
      [36, -11],
      [39, -4],
      [45, 0],
      [53, -1],
      [57, -6],
      [60, -14],
      [73, -15],
      [96, -15],
    ];
  function Kr(i, t, e, n) {
    let s = new Rr(i.map(([h, f]) => new I(h, n, f))),
      r = [],
      o = [],
      a = [],
      l = i.length * 10;
    for (let h = 0; h <= l; h++) {
      let f = s.getPoint(h / l),
        d = s.getTangent(h / l);
      for (let g of [-1, 1])
        r.push(f.x + (g * d.z * t) / 2, n, f.z - (g * d.x * t) / 2),
          o.push((h * s.getLength()) / l / 2, (g * t) / 4);
      let u = h * 2;
      h && a.push(u - 2, u - 1, u, u, u - 1, u + 1);
    }
    let c = new Pe();
    c.setAttribute("position", new ie(r, 3));
    c.setAttribute("uv", new ie(o, 2));
    c.setIndex(a);
    c.computeVertexNormals();
    e.side = Fe;
    c.userData.useUV = true;
    Ue(Ve, e, c);
    return s;
  }
  var si = Kr(Ey, 2.1, qr, 0.048),
    es = si.getSpacedPoints(250);
  Kr(
    [
      [-135, 33],
      [-80, 34],
      [-20, 31],
      [38, 34],
      [74, 39],
      [130, 32],
    ],
    16,
    Bn,
    0.025,
  );
  Kr(
    [
      [-160, -28],
      [-65, -28],
      [0, -43],
      [135, -85],
    ],
    5,
    wh,
    0.028,
  );
  Kr(
    [
      [-146, 12],
      [-111, 0],
      [-90, -1],
      [-73, 0],
      [-54, -5],
    ],
    5,
    wh,
    0.026,
  );
  Ei(wh, -64, -7, 27, 11, 0.035, 0.25);
  var gh = [
      ["2024 VW T-Roc Life", "CJ 24 DNO", 1.82, 4.24, 1.58, 9015443],
      ["Mercedes-Benz GLC", "CJ 12 MML", 1.91, 4.72, 1.65, 16448248],
      ["Audi Q8", "B333LIF", 2, 4.99, 1.71, 7633795],
      ["2003 G-Class Off-road", "", 1.94, 4.68, 2.06, 1645341],
      ["Mercedes-AMG C63 S", "CJ 55 LIF", 1.89, 4.76, 1.43, 16448248],
    ],
    Gs = Vt("#d7dadb", 0.18, 0.32),
    ni = Vt("#16171a"),
    Yf = Vt("#253543", 0.18, 0.18),
    _h = Vt("#f3fcff"),
    Ay = Vt("#ba141c");
  _h.emissive.set("#aeccdf");
  var Ah = [];
  function Ff(i, t, e, n, s, r, o = !1) {
    let a = document.createElement("canvas");
    (a.width = 768), (a.height = Math.round((768 * r) / s));
    let l = a.getContext("2d"),
      c = a.height;
    if (o)
      if (
        ((l.fillStyle = "#13202a"),
        l.fillRect(0, 0, 768, c),
        (l.strokeStyle = "white"),
        (l.lineWidth = 28),
        t === "Q8")
      )
        for (let d = 0; d < 4; d++)
          l.beginPath(), l.arc(136 + d * 165, c / 2, 112, 0, 7), l.stroke();
      else if (
        (l.beginPath(), l.arc(384, 384, 350, 0, 7), l.stroke(), t === "VW")
      )
        for (let d of [
          [
            [204, 130],
            [384, 404],
            [564, 130],
          ],
          [
            [80, 270],
            [260, 663],
            [384, 436],
            [508, 663],
            [688, 270],
          ],
        ])
          l.beginPath(), d.forEach((u) => l.lineTo(...u)), l.stroke();
      else
        for (let d = 0; d < 3; d++) {
          let u = (d * 2 * Math.PI) / 3;
          l.beginPath(),
            l.moveTo(384, 384),
            l.lineTo(384 + 340 * Math.sin(u), 384 - 340 * Math.cos(u)),
            l.stroke();
        }
    else
      (l.fillStyle = "white"),
        l.fillRect(0, 0, 768, c),
        (l.fillStyle = "#123cad"),
        l.fillRect(0, 0, 81, c),
        (l.fillStyle = "white"),
        (l.font = "bold 40px Arial"),
        l.fillText("RO", 9, c - 16),
        (l.fillStyle = "black"),
        (l.font = "bold 124px Arial"),
        (l.textAlign = "center"),
        l.fillText(t, 421, c * 0.8, 640);
    let h = Vt("#ffffff");
    (h.map = new ei(a)),
      (h.map.colorSpace = ve),
      (h.map.anisotropy = 8),
      (h.emissiveMap = h.map),
      h.emissive.set("#888888");
    let f = Ue(i, h, new _i(s, r), 0, e, n);
    n < 0 && (f.rotation.y = Math.PI);
  }
  for (let i = 0; i <= 9; i++)
    Ei(_n, -76.35 + i * 2.7, -5.76 - 0.675 * i, 0.065, 5, 0.048, 0.25);
  {
    // Cross sections follow each car's own wheelbase, hood, glass and roof line.
    const satin = Vt("#b5bdc1", 0.58, 0.26),
      black = Vt("#121416", 0.14, 0.36),
      rubber = Vt("#1d1d1f", 0, 0.82),
      deep = Vt("#090a0d", 0.02, 0.77),
      rim = Vt("#515860", 0.66, 0.25),
      lens = Vt("#28323c", 0.48, 0.13),
      stop = Vt("#9b0613", 0.18, 0.21),
      amber = Vt("#e7952a", 0.19, 0.25),
      glazing = Vt("#77858b", 0.96, 0.093),
      running = Vt("#dce7ed", 0.24, 0.19),
      red = Vt("#cb1323", 0.22, 0.21);
    glazing.envMapIntensity = 1.64;
    running.emissive.set("#b2c3d6");
    red.emissive.set("#8b0206");
    const pi = Math.PI,
      stages = (n, f) => Array.from({ length: n + 1 }, (_, k) => f(k / n, k)),
      blend = (a, b, t) => a + (b - a) * t,
      limit = (x) => Math.min(1, Math.max(0, x)),
      square = (x) => x * x;
    // Feathered ambient contact beneath chassis and wheels, kept out of the shadow caster batch.
    const pad = document.createElement("canvas");
    pad.width = 128;
    pad.height = 256;
    const px = pad.getContext("2d"),
      img = px.createImageData(128, 256);
    for (let y = 0; y < 256; y++)
      for (let x = 0; x < 128; x++) {
        const u = Math.abs((x - 63.5) / 64),
          v = Math.abs((y - 127.5) / 128);
        const chassis = 0.64 * Math.exp(-((u / 0.61) ** 6 + (v / 0.668) ** 8));
        const tires =
          0.84 *
          Math.exp(-(square((u - 0.59) / 0.128) + square((v - 0.493) / 0.065)));
        img.data.set(
          [19, 14, 9, Math.min(239, Math.round((chassis + tires) * 255))],
          (y * 128 + x) * 4,
        );
      }
    px.putImageData(img, 0, 0);
    const contactMap = new ei(pad);
    contactMap.colorSpace = ve;
    const shadowMat = new gi({
      map: contactMap,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    gh.forEach(([name, plate, width, length, height, color], index) => {
      const car = _e(name, Ve),
        X = -75 + 5.4 * index,
        Z = -6.1 - index * 1.35;
      car.position.set(X, 0.045, Z);
      car.rotation.y = 0.25;
      const contact = Ue(
        ir,
        shadowMat,
        new _i(width * 1.52, length * 1.25),
        X,
        0.039,
        Z,
      );
      contact.rotation.set(-pi / 2, 0.25, 0, "YXZ");
      contact.castShadow = contact.receiveShadow = false;
      Ah.push([
        X + (index === 4 ? -1.35 : 3.26),
        1.34,
        Z + length * 0.5 + 3.46,
        X + 0.1,
        index === 3 ? 0.98 : 0.81,
        Z + 0.7,
        innerWidth < innerHeight ? 49 : 33,
      ]);
      const metal = Vt(color, index === 3 ? 0.23 : 0.39, 0.193),
        vw = index === 0,
        glc = index === 1,
        audi = index === 2,
        off = index === 3,
        amg = index === 4;
      const L = length * 0.5,
        W = width * 0.5,
        H = height;
      const [
        wheel,
        front,
        rear,
        belt,
        baseF,
        topF,
        baseB,
        topB,
        taper,
        clearance,
      ] = [
        [0.34, 1.29, -1.3, 1.0, 1.04, 0.31, -2.04, -1.6, 0.18, 0.18],
        [0.365, 1.46, -1.43, 1.055, 1.02, 0.26, -2.27, -1.65, 0.21, 0.205],
        [0.399, 1.49, -1.51, 1.109, 1.06, 0.22, -2.39, -1.46, 0.22, 0.21],
        [0.438, 1.45, -1.4, 1.284, 0.92, 0.72, -2.28, -2.23, 0.085, 0.36],
        [0.33, 1.48, -1.37, 0.918, 0.98, 0.15, -1.86, -1.03, 0.22, 0.125],
      ][index];
      const box = (m, x, y, z, w, h, d) => Ct(car, m, x, y, z, w, h, d);
      function tube(m, a, b, r, n = 5) {
        const start = new I(...a),
          end = new I(...b),
          v = end.clone().sub(start);
        const ob = Ue(
          car,
          m,
          new On(r, r, v.length(), n, 1, true),
          ...start.lerp(end, 0.5).toArray(),
        );
        ob.quaternion.setFromUnitVectors(new I(0, 1, 0), v.normalize());
      }
      function rail(m, points, r, n = 5) {
        for (let j = 1; j < points.length; j++)
          tube(m, points[j - 1], points[j], r, n);
      }
      function patch(m, rows, flip = false) {
        const pos = [],
          uv = [],
          faces = [],
          nc = rows[0].length,
          nr = rows.length;
        rows.forEach((row, j) =>
          row.forEach((v, k) => {
            pos.push(...v);
            uv.push(k / (nc - 1), j / (nr - 1));
            if (j && k) {
              const f = j * nc + k,
                b = f - nc,
                c = b - 1,
                d = f - 1;
              if (flip) faces.push(c, d, b, b, d, f);
              else faces.push(c, b, d, b, f, d);
            }
          }),
        );
        const geo = new Pe();
        geo.setAttribute("position", new ie(pos, 3));
        geo.setAttribute("uv", new ie(uv, 2));
        geo.setIndex(faces);
        geo.computeVertexNormals();
        return Ue(car, m, geo);
      }
      // Painted body and genuine arch openings, curving in across both bumpers.
      const arch = wheel + (off ? 0.076 : 0.043);
      const nearAxle = (z) => Math.min(Math.abs(z - front), Math.abs(z - rear));
      const shoulder = (z) =>
        belt -
        Math.max(0, (z - 0.8) / (L - 0.8)) ** 1.7 *
          (off ? 0.025 : amg ? 0.13 : 0.118) +
        0.04 * limit(-z / 1.5) -
        0.04 * limit((-z - L + 0.38) / 0.38);
      const span = (z) => {
        const r = off ? 0.095 : 0.29,
          u = limit((Math.abs(z) - L + r) / r);
        return (
          W -
          r * (1 - Math.sqrt(Math.max(0, 1 - u * u))) +
          0.014 * Math.exp(-square(nearAxle(z) / 0.56))
        );
      };
      const stations = [
        -L,
        -L + 0.019,
        -L + 0.068,
        -L + 0.15,
        -L + 0.31,
        -0.82,
        -0.29,
        0.17,
        0.76,
        L - 0.3,
        L - 0.14,
        L - 0.06,
        L - 0.014,
        L,
      ];
      for (const z of [front, rear])
        stations.push(
          ...stages(14, (t) => z + arch * Math.cos(pi * t)),
          z - arch - 0.012,
          z + arch + 0.012,
        );
      const hull = stations
        .sort((a, b) => a - b)
        .map((z) => {
          const p = span(z),
            e = shoulder(z),
            d = nearAxle(z),
            a =
              d <= arch + 0.001
                ? wheel + Math.sqrt(Math.max(0, arch * arch - d * d))
                : clearance;
          const side = [
            [p - 0.047, a],
            [p - 0.029, blend(a, e, 0.09)],
            [p - 0.015, blend(a, e, 0.3)],
            [p - 0.013, blend(a, e, 0.54)],
            [p, blend(a, e, 0.75)],
            [p - 0.01, blend(a, e, 0.88)],
            [p - 0.037, e - 0.043],
            [p - 0.09, e - 0.016],
            [p * 0.67, e - 0.007],
            [p * 0.51, e + 0.002],
          ];
          return [
            ...side.map(([x, y]) => [x, y, z]),
            [0, e + 0.013, z],
            ...side.reverse().map(([x, y]) => [-x, y, z]),
          ];
        });
      patch(metal, hull);
      for (const dir of [-1, 1]) {
        const row = (dir === 1 ? hull.at(-1) : hull[0]).slice(5, -5).reverse();
        patch(metal, [row.map(([x]) => [x, clearance, dir * L]), row], dir < 0);
      }
      box(deep, 0, clearance + 0.054, 0, width - 0.29, 0.105, length - 0.21);
      for (const sign of [-1, 1]) {
        const arcpts = (z, r, x) => [
          [sign * x, clearance, z - r],
          ...stages(14, (t) => [
            sign * x,
            wheel + r * Math.sin(t * pi),
            z - r * Math.cos(t * pi),
          ]),
          [sign * x, clearance, z + r],
        ];
        for (const z of [front, rear]) {
          patch(
            deep,
            [
              arcpts(z, arch + 0.005, W + 0.012),
              arcpts(z, arch + 0.005, W - 0.32),
            ],
            sign > 0,
          );
          const archBack = arcpts(z, arch + 0.018, W - 0.28);
          patch(
            deep,
            [archBack.map(([x, y, u]) => [x, clearance, u]), archBack],
            sign > 0,
          );
          const outer = arch + (off ? 0.063 : amg ? 0.022 : 0.039);
          patch(
            off || vw ? black : metal,
            [
              arcpts(z, arch, W + 0.022),
              arcpts(z, outer, W + 0.031),
              arcpts(z, outer + 0.018, W - 0.027),
            ],
            sign > 0,
          );
          patch(
            black,
            [arcpts(z, arch - 0.011, W + 0.018), arcpts(z, arch, W + 0.022)],
            sign > 0,
          );
        }
        const parts = [
          [-L + 0.272, rear - arch],
          [rear + arch, front - arch],
          [front + arch, L - 0.272],
        ];
        for (const [a, b] of parts) {
          box(
            amg ? metal : black,
            sign * (W - 0.036),
            clearance + 0.034,
            (a + b) / 2,
            0.098,
            0.079,
            b - a + 0.005,
          );
          if (b - a > 0.85)
            box(
              satin,
              sign * (W + 0.015),
              clearance + 0.037,
              (a + b) / 2,
              0.012,
              0.023,
              b - a - 0.1,
            );
        }
        if (off) box(rim, sign * (W + 0.041), 0.34, 0, 0.18, 0.056, 1.88);
        const x = sign * (W - 0.001);
        for (const z of [-1.12, -0.14, 0.84]) {
          const bottom =
            nearAxle(z) < arch + 0.035
              ? wheel +
                Math.sqrt(Math.max(0, (arch + 0.041) ** 2 - nearAxle(z) ** 2))
              : clearance + 0.11;
          rail(
            black,
            [
              [x - sign * 0.009, bottom, z],
              [x + sign * 0.003, belt - 0.202, z],
              [sign * (W - 0.003), belt - 0.099, z],
              [sign * (W - 0.03), belt - 0.042, z - 0.032],
              [sign * (W - 0.071), belt - 0.02, z - 0.044],
            ],
            0.004,
            4,
          );
        }
        for (const z of [-0.96, 0.008]) {
          box(black, x, belt - 0.137, z, 0.047, 0.034, 0.183);
          box(
            off ? black : satin,
            x + sign * 0.024,
            belt - 0.131,
            z,
            0.027,
            0.027,
            0.155,
          );
        }
        if (off) box(black, x, 0.98, 0, 0.063, 0.071, 4.27);
        // Hood creases and shut line.
        rail(
          metal,
          stages(6, (t) => {
            const z = blend(baseF, L - 0.065, t);
            return [
              sign * span(z) * blend(0.75, 0.49, t),
              shoulder(z) - 0.001,
              z,
            ];
          }),
          0.009,
        );
        rail(
          black,
          stages(8, (t) => {
            const z = blend(baseF, L - 0.11, t);
            return [sign * (span(z) - 0.123), shoulder(z) - 0.011, z];
          }),
          0.003,
          4,
        );
      }
      // Convex wraparound glass with tapered pillars and brightwork.
      const glass = (t, sign, k) => {
        const w = W - 0.066 - (taper - 0.066) * t + 0.012 * Math.sin(pi * t),
          f = blend(baseF, topF, t),
          r = blend(baseB, topB, t);
        const a = off ? 0.038 : 0.133;
        const [x, z] = [
          [0, f + 0.041],
          [w * 0.6, f + 0.021],
          [w - a, f],
          [w - 0.025, f - 0.046],
          [w, f - a],
          [w + 0.009, blend(f, r, 0.38)],
          [w + 0.01, blend(f, r, 0.61)],
          [w, r + a],
          [w - 0.024, r + 0.05],
          [w - a, r],
          [w * 0.57, r - 0.018],
          [0, r - 0.037],
        ][k];
        return [
          x * sign,
          blend(
            belt - 0.035 + 0.068 * limit((0.6 - z) / 2),
            H - 0.082 - 0.028 * (x / w) ** 2,
            t,
          ),
          z,
        ];
      };
      const ring = (t) => [
        ...stages(11, (_, i) => glass(t, 1, i)),
        ...stages(11, (_, i) => glass(t, -1, 11 - i)).slice(1),
      ];
      patch(glazing, stages(4, ring));
      // Match the rims, door line and side profile to the two axles.
      const [backEdge, ax0, ax1, nose, baseY, bandY, roofY] = [
        [9, 78, 327, 389, 196, 84, 38],
        [13, 89, 329, 386, 195, 84, 41],
        [19, 90, 322, 384, 188, 86, 49],
        [29, 93, 324, 376, 214, 92, 34],
        [12, 92, 329, 386, 182, 89, 53],
      ][index];
      const bodyMat = Vt("#ffffff", 0.22, 0.31, tile("side" + index));
      bodyMat.side = Fe;
      bodyMat.emissiveMap = bodyMat.map;
      bodyMat.emissive.setScalar(0.18);
      function sideUV([x, y, z]) {
        const along =
          z < rear
            ? blend(backEdge, ax0, (z + L) / (rear + L))
            : z < front
              ? blend(ax0, ax1, (z - rear) / (front - rear))
              : blend(ax1, nose - (off ? 15 : 36), (z - front) / (L - front));
        return [
          along / 400,
          1 -
            (y < belt
              ? blend(baseY, bandY, y / belt)
              : blend(bandY, roofY, (y - belt) / (H - belt - 0.06))) /
              220,
        ];
      }
      for (const sign of [-1, 1]) {
        const flank = hull
          .filter((row) => Math.abs(row[0][2]) < L - 0.18)
          .map((row) =>
            row
              .slice(0, 8)
              .map(([x, y, z]) => [sign * (x + 0.004), y + 0.003, z]),
          );
        project(flank, sideUV, bodyMat, sign < 0);
        project(
          stages(5, (t) =>
            stages(5, (_, i) => {
              const [x, y, z] = glass(t, sign, i + 3);
              return [x + sign * 0.004, y, z];
            }),
          ),
          sideUV,
          bodyMat,
          sign < 0,
        );
        for (const axle of [front, rear]) {
          const rows = stages(6, (t) =>
            stages(32, (q) => [
              sign * (W + 0.032 - 0.012 * t),
              wheel + 0.82 * wheel * t * Math.cos(pi * q * 2),
              axle + 0.82 * wheel * t * Math.sin(pi * q * 2),
            ]),
          );
          project(
            rows,
            ([x, y, z]) => [
              (axle === front ? ax1 : ax0) / 400 +
                ((z - axle) / wheel) * (off ? 0.085 : 0.077),
              1 - (baseY - ((off ? 40 : 32) * y) / wheel) / 220,
            ],
            bodyMat,
            sign > 0,
          );
        }
      }
      const top = ring(1);
      patch(metal, [
        top,
        top.map(([x, y, z]) => [x * 1.023, y + 0.031, z]),
        top.map(([x, y, z]) => [x * 0.986, H - 0.041, z * 0.976]),
        top.map(([x, y, z]) => [x * 0.842, H - 0.017, z * 0.889]),
        top.map(([x, y, z]) => [x * 0.012, H, z * 0.02]),
      ]);
      for (const sign of [-1, 1]) {
        rail(
          black,
          stages(5, (t) => glass(t, sign, 2)),
          0.017,
          6,
        );
        rail(
          black,
          stages(3, (_, i) => glass(0.98, sign, i)),
          0.018,
          5,
        );
        const wiper = stages(5, (t) => {
          const f = 0.093 + t * 0.033,
            x = sign * (0.056 + t * 0.563);
          return [
            x,
            blend(belt - 0.035, H - 0.082, f),
            blend(baseF, topF, f) + 0.066 - 0.078 * x * x,
          ];
        });
        rail(black, wiper, 0.009, 5);
        tube(
          black,
          [sign * 0.39, belt - 0.014, baseF + 0.055],
          wiper[2],
          0.013,
        );
        for (const k of [3, 8])
          rail(
            metal,
            stages(5, (t) => glass(t, sign, k)),
            k === 8 ? (off ? 0.059 : 0.078) : 0.039,
            8,
          );
        for (const k of [0, 0.996])
          rail(
            off ? black : satin,
            stages(5, (_, i) => glass(k, sign, i + 3)),
            0.013,
            5,
          );
        for (const j of [0, 1]) {
          const path = stages(4, (t) => {
            const [x, y] = glass(t, sign, 5);
            return [
              x,
              y,
              j === 0
                ? -0.159 - 0.022 * t
                : blend(-1.235, off ? -1.226 : -1.043, t),
            ];
          });
          if (!amg || !j) rail(black, path, j ? 0.029 : 0.044, 5);
        }
        if (!amg && !audi) {
          const x = sign * (W - 0.246);
          rail(
            off ? black : satin,
            [
              [x, H - 0.04, topF - 0.05],
              [x, H + 0.024, topF - 0.21],
              [x, H + 0.033, topB + 0.21],
              [x, H - 0.04, topB + 0.04],
            ],
            off ? 0.038 : 0.021,
          );
        }
        const mz = baseF - 0.267;
        tube(
          black,
          [sign * (W - 0.11), belt + 0.034, mz],
          [sign * (W + 0.109), belt + 0.121, mz + 0.028],
          0.029,
          7,
        );
        const mirror = Ue(
          car,
          amg ? black : metal,
          new Lr(1, 10, 6),
          sign * (W + 0.113),
          belt + 0.13,
          mz,
        );
        mirror.scale.set(0.131, 0.073, 0.086);
        const face = Ue(
          car,
          lens,
          new Lr(1, 9, 5),
          sign * (W + 0.113),
          belt + 0.132,
          mz - 0.057,
        );
        face.scale.set(0.106, 0.055, 0.017);
        box(
          running,
          sign * (W + 0.14),
          belt + 0.134,
          mz + 0.079,
          0.109,
          0.009,
          0.009,
        );
      }
      if (off) {
        box(black, 0, H + 0.05, -0.56, 1.61, 0.043, 2.4);
        for (let i = -3; i <= 3; i++)
          box(rim, 0, H + 0.086, -0.56 + i * 0.374, 1.67, 0.022, 0.035);
      }
      // Lathed sidewalls, polished rim lips, recessed rotors and twin fork spokes.
      for (const sign of [-1, 1])
        for (const axle of [front, rear]) {
          const spin = (m, pattern, n = 24) =>
            patch(
              m,
              pattern.map(([x, r]) =>
                stages(n, (t) => [
                  sign * (W + x),
                  wheel + wheel * r * Math.cos(t * 2 * pi),
                  axle + wheel * r * Math.sin(t * 2 * pi),
                ]),
              ),
              sign < 0,
            );
          const wheelLip = off ? 0.57 : audi ? 0.74 : amg ? 0.76 : 0.686;
          spin(
            rubber,
            [
              [-0.261, 0.15],
              [-0.261, 0.88],
              [-0.234, 0.986],
              [-0.195, 1],
              [-0.046, 1],
              [-0.013, 0.968],
              [0.005, 0.9],
              [0.005, wheelLip],
            ],
            28,
          );
          spin(rim, [
            [0.005, wheelLip],
            [-0.025, wheelLip - 0.053],
            [-0.054, 0.01],
          ]);
          spin(satin, [
            [0.004, wheelLip + 0.006],
            [0.009, wheelLip - 0.029],
          ]);
          spin(black, [
            [-0.044, wheelLip - 0.064],
            [-0.039, 0.044],
          ]);
          spin(
            rim,
            [
              [-0.034, wheelLip - 0.135],
              [-0.028, 0.025],
            ],
            20,
          );
          spin(
            rim,
            [
              [0.006, wheelLip + 0.047],
              [0.007, wheelLip + 0.036],
            ],
            24,
          );
          spin(
            satin,
            [
              [0.013, 0.177],
              [0.024, 0.12],
              [0.024, 0.005],
            ],
            12,
          );
          spin(
            black,
            [
              [0.026, 0.108],
              [0.026, 0.001],
            ],
            12,
          );
          for (let m = 0; m < (off ? 6 : 5); m++) {
            const a = (2 * pi * m) / (off ? 6 : 5);
            Ue(
              car,
              rim,
              new On(0.009, 0.009, 0.012, 6),
              sign * (W + 0.024),
              wheel + 0.052 * Math.cos(a),
              axle + 0.052 * Math.sin(a),
            ).rotation.z = pi / 2;
            for (const leaf of [-1, 1]) {
              const A = [
                sign * (W + 0.009),
                wheel + 0.1 * wheel * Math.cos(a),
                axle + 0.1 * wheel * Math.sin(a),
              ];
              const b = a + leaf * (off ? 0.071 : audi ? 0.173 : 0.119),
                B = [
                  sign * (W + 0.001),
                  wheel + (wheelLip - 0.017) * wheel * Math.cos(b),
                  axle + (wheelLip - 0.017) * wheel * Math.sin(b),
                ];
              tube(off ? rim : satin, A, B, off ? 0.023 : 0.014, 4);
              if (!off)
                tube(
                  rim,
                  [A[0] - sign * 0.014, A[1], A[2]],
                  [B[0] - sign * 0.021, B[1], B[2]],
                  0.024,
                  4,
                );
            }
          }
          if (off)
            for (let k = 0; k < 23; k++) {
              const a = (k * 2 * pi) / 23;
              box(
                rubber,
                sign * (W - 0.119),
                wheel + wheel * Math.cos(a),
                axle + wheel * Math.sin(a),
                0.253,
                0.027,
                0.059,
              ).rotation.x = a;
            }
        }
      // Wrapped grilles and headlight housings. Radiused outlines scale about their centroid.
      function bezel(mat, points, z, depth, edge, frame = satin) {
        const center = points.reduce(
          (p, q) => [p[0] + q[0] / points.length, p[1] + q[1] / points.length],
          [0, 0],
        );
        const row = (size, d) =>
          [...points, points[0]].map(([x, y, dz = 0]) => [
            blend(center[0], x, size),
            blend(center[1], y, size),
            z + d + dz * size,
          ]);
        const [x0, y0] = points[0],
          [x1, y1] = points[1],
          fn =
            (x0 - center[0]) * (y1 - center[1]) -
              (y0 - center[1]) * (x1 - center[0]) <
            0;
        const back = fn !== z < 0;
        patch(
          frame,
          [row(1, 0), row(1, depth * 0.7), row(1 - edge, depth)],
          back,
        );
        patch(mat, [row(1 - edge, depth), row(0, depth)], back);
      }
      const corners = (x, y, w, h, r) => [
        [x - w + r, y + h],
        [x + w - r, y + h],
        [x + w, y + h - r],
        [x + w, y - h + r],
        [x + w - r, y - h],
        [x - w + r, y - h],
        [x - w, y - h + r],
        [x - w, y + h - r],
      ];
      // The fronts are mapped from one photograph onto three surfaces of each chassis.
      const [center, half, y0, y1, y2, y3, topHalf] = [
        [192, 125, 614, 517, 477, 422, 81],
        [509, 134, 606, 508, 466, 410, 85],
        [841, 143, 618, 508, 477, 414, 90],
        [1170, 115, 581, 474, 437, 372, 89],
        [1490, 136, 626, 531, 490, 433, 88],
      ][index];
      const frontPaint = Vt("#ffffff", 0.08, 0.4, tile("../assets/cars"));
      frontPaint.emissiveMap = frontPaint.map;
      frontPaint.emissive.setScalar(0.23);
      frontPaint.side = Fe;
      function project(rows, uvAt, mat = frontPaint, flip = false) {
        const shape = patch(mat, rows, flip).geometry,
          uv = shape.attributes.uv;
        rows.forEach((row, j) =>
          row.forEach((p, k) =>
            uv.setXY(
              j * row.length + k,
              ...uvAt(p, k / (row.length - 1), j / (rows.length - 1)),
            ),
          ),
        );
      }
      const profG = (x) => (off ? 0.094 : 0.282);
      const curve = (x) => {
        const radius = profG(x),
          q = limit((Math.abs(x) - W + radius) / radius);
        return L + 0.038 - radius * (1 - Math.sqrt(1 - q * q)) - 0.017 * x * x;
      };
      const lip = (x) => shoulder(curve(x)) + 0.027 - 0.059 * x * x;
      project(
        stages(12, (t) =>
          stages(42, (q) => {
            const x =
              (q * 2 - 1) * (W - 0.009 - 0.024 * Math.abs(2 * t - 1) ** 3);
            return [
              x,
              blend(clearance + 0.02, lip(x), t),
              curve(x) + 0.009 * Math.sin(t * 3 * pi),
            ];
          }),
        ),
        (_, u, t) => [
          (center + (2 * u - 1) * half) / 1672,
          1 - blend(y0, y1, t) / 941,
        ],
      );
      project(
        stages(12, (t) =>
          stages(42, (q) => {
            const x = (q * 2 - 1) * blend(W - 0.033, W - 0.096, t),
              z = blend(curve(x), baseF + 0.023, t);
            return [
              x,
              shoulder(z) + 0.028 - 0.059 * x * x + 0.007 * Math.sin(t * pi),
              z,
            ];
          }),
        ),
        (_, u, t) => [
          (center + (2 * u - 1) * blend(half, half * 0.89, t)) / 1672,
          1 - blend(y1, y2, t) / 941,
        ],
      );
      project(
        stages(6, (t) =>
          [2, 1, 0, 1, 2].map((k, n) => {
            const [x, y, z] = glass(t, n < 2 ? -1 : 1, k);
            return [x, y, z + 0.016];
          }),
        ),
        ([x], q, t) => [
          (center +
            (x / Math.abs(glass(t, 1, 2)[0])) *
              blend(half * 0.78, topHalf, t)) /
            1672,
          1 - blend(y2, y3, t) / 941,
        ],
      );
      if (plate) {
        box(black, 0, belt * 0.66, -L - 0.023, 0.545, 0.126, 0.114);
        Ff(car, plate, belt * 0.66, -L - 0.082, 0.52, 0.109);
      }
      for (const sign of [-1, 1]) {
        const rearY = off ? 0.619 : belt * 0.802;
        const lampX = sign * (W - (off ? 0.266 : 0.439));
        bezel(
          stop,
          corners(lampX, rearY, off ? 0.13 : 0.15, 0.076, 0.031),
          -L + 0.004,
          -0.046,
          0.165,
          black,
        );
        box(
          red,
          lampX,
          rearY + 0.022,
          -L - 0.046,
          off ? 0.211 : 0.3,
          0.021,
          0.014,
        );
        if (!off) {
          const tail = (t, y, r) => [
            sign * (W - 0.31 + r * Math.sin((t * pi) / 2)),
            y,
            -L + 0.279 - r * Math.cos((t * pi) / 2),
          ];
          patch(
            stop,
            [
              stages(9, (t) => tail(t, rearY - 0.075 + 0.028 * t, 0.329)),
              stages(9, (t) => tail(t, rearY + 0.075, 0.329)),
            ],
            sign < 0,
          );
          rail(
            red,
            stages(9, (t) => tail(t, rearY + 0.022, 0.342)),
            0.012,
          );
          box(
            stop,
            sign * (W + 0.009),
            rearY + 0.013,
            -L + 0.34,
            0.027,
            0.119,
            0.133,
          );
        }
        for (let i = 0; i < (amg ? 2 : 1); i++) {
          const x = sign * (W - 0.261 - i * 0.109);
          Ue(
            car,
            satin,
            new On(0.051, 0.051, 0.157, 12),
            x,
            clearance + 0.072,
            -L + 0.026,
          ).rotation.x = pi * 0.5;
          Ue(
            car,
            deep,
            new On(0.042, 0.042, 0.016, 12),
            x,
            clearance + 0.072,
            -L - 0.055,
          ).rotation.x = pi * 0.5;
        }
      }
      if (audi || vw || glc) {
        box(metal, 0, H - 0.084, topB - 0.047, 1.42, 0.054, 0.137);
        box(red, 0, H - 0.097, topB - 0.118, 0.631, 0.016, 0.018);
      }
      for (const dir of [-1]) {
        const curved = (dy, extra) =>
          stages(28, (t) => {
            const x = (t - 0.5) * 2 * (W - 0.029),
              u = limit((Math.abs(x) - W + 0.298) / 0.29);
            return [
              x,
              clearance + dy,
              dir * (L + 0.046 - 0.281 * (1 - Math.sqrt(1 - u * u)) + extra),
            ];
          });
        patch(
          black,
          [
            curved(0.008, -0.034),
            curved(0.027, 0.005),
            curved(0.061, 0.007),
            curved(0.108, -0.011),
            curved(0.126, -0.081),
          ],
          dir < 0,
        );
        rail(off ? black : satin, curved(0.043, 0.008), 0.012, 5);
      }
      if (off) {
        Ue(
          car,
          rubber,
          new On(0.407, 0.407, 0.25, 28),
          0,
          1.062,
          -L - 0.14,
        ).rotation.x = pi * 0.5;
        Ue(
          car,
          rim,
          new On(0.261, 0.261, 0.067, 20),
          0,
          1.062,
          -L - 0.25,
        ).rotation.x = pi * 0.5;
        Ue(
          car,
          black,
          new On(0.21, 0.21, 0.067, 20),
          0,
          1.062,
          -L - 0.26,
        ).rotation.x = pi * 0.5;
      }
    });
  }

  var ss = new xi();
  ss.moveTo(60, -13);
  ss.lineTo(97, -13);
  ss.lineTo(97, 0);
  ss.quadraticCurveTo(97, 5, 91, 5);
  ss.lineTo(60, 5);
  ss.closePath();
  var Rh = Ue(Ve, Bn, new $o(ss), 0, 0.04, 0);
  Rh.rotation.x = Math.PI / 2;
  var ya = Rh.geometry.attributes.uv;
  for (let i = 0; i < ya.count; i++)
    ya.setXY(i, ya.getX(i) / 38, ya.getY(i) / 19);
  function Aa(i, t, e, n) {
    for (let s = 0; s < n * 5; s++)
      Ei(sr, i, t - n / 2 + s * 0.2 + 0.1, e, 0.19, 0.32);
    for (let s of ae)
      for (let r of ae)
        Ct(
          Ve,
          ji,
          i + s * (e / 2 - 0.16),
          0.2,
          t + r * (n / 2 - 0.15),
          0.17,
          0.55,
          0.17,
        );
  }
  for (let i of [70, 78, 86]) Aa(i, -12, 3, 4);
  Aa(60, -4, 4, 11);
  Aa(63, -8, 2, 3);
  Aa(63, 0, 2, 2);
  Ue(Ve, qr, new On(4.5, 4.5, 0.1, 64), 0, 0.02, 0);
  for (let i of ae)
    for (let t of ae)
      Ct(Ve, sr, i * 2, 1.39, t * 0.64, 0.15, 3, 0.15).rotation.x = t * -0.42;
  Ct(Ve, ji, 0, 2.76, 0, 4.55, 0.18, 0.18);
  for (let i of ae) {
    Ct(Ve, sr, i * 0.85, 0.6, 0, 0.75, 0.08, 0.42);
    for (let t of ae)
      Ct(Ve, qs, i * 0.85 + t * 0.3, 1.66, 0, 0.025, 2.15, 0.025);
  }
  Qe.forEach(([i, t, e], n) => {
    let s = wy.clone();
    s.add(bedrooms[n % 3].clone());
    s.children.forEach((l) => {
      l.material === Cn && (l.castShadow = !1);
    }),
      (s.name = "P" + (n + 1)),
      s.position.set(i, 0.34, t),
      (s.rotation.y = e),
      ir.add(s);
    let r = i + 5 * Math.sin(e),
      o = t + 5 * Math.cos(e);
    Ei(sr, r, o, 5, 2, 0.29, e);
    let a = es.reduce((l, c) =>
      Math.hypot(r - c.x, o - c.z) < Math.hypot(r - l.x, o - l.z) ? c : l,
    );
    Eh.push(
      ...Kr(
        [
          [r, o],
          [a.x, a.z],
        ],
        1.3,
        qr,
        0.04,
      ).getSpacedPoints(15),
    ),
      Ei(Ty, i + 6.2 * Math.sin(e), t + 6.2 * Math.cos(e), 2.4, 0.48, 0.16, e);
  });
  var Ry = new ta();
  function Ch(i) {
    let loaded;
    loads.push(new Promise((r) => (loaded = r)));
    let t = Ry.load(
      "scene/" + i + ".webp",
      () => {
        loaded();
        for (let e of Jf) e.visible = !!e.material.map.image;
        (He.shadowMap.needsUpdate = true), Qs();
      },
      void 0,
      () => {
        loaded();
        Qs();
      },
    );
    return (t.colorSpace = ve), (t.anisotropy = 4), t;
  }
  var Ra = Ch(compact ? "lilienstein-2k" : "lilienstein"),
    Ih = Ch("Birch"),
    Ph = Ch("Meadow");
  xn.background = new Ft("#cce0ed");
  var Sa = new we(
    new Lr(425, 64, 32),
    new gi({ map: Ra, side: ze, fog: !1, depthWrite: !1 }),
  );
  Sa.renderOrder = -2;
  xn.add(Sa); // The same sky lights the metalwork and the windows.
  Sa.rotation.y = -3.08;
  Ra.wrapS = Un;
  const environment = Ch("lilienstein-2k");
  environment.mapping = 303;
  xn.environment = environment;
  xn.environmentIntensity = 0.49;
  xn.environmentRotation.y = -3.08;
  Cn.color.set("#abc5c3");
  Cn.metalness = 0.45;
  Cn.roughness = 0.11;
  Cn.opacity = 0.48;
  Cn.envMapIntensity = 1.28;
  Bn.color.set("#275553");
  Bn.roughness = 0.2;
  Bn.metalness = 0.45;
  Bn.bumpMap = Bn.map;
  Bn.bumpScale = 0.035;
  function plantShader(mat, herb) {
    mat.customProgramCacheKey = () => (herb ? "grassWind" : "treeWind");
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.windTime = wind;
      shader.vertexShader =
        "uniform float windTime;\n" +
        shader.vertexShader
          .replace(
            "#include <begin_vertex>",
            `
      #include <begin_vertex>
      float sway = sin(position.x*1.27+position.z*.46+windTime)*.58+sin(position.x*.27+windTime*1.86)*.42;
      transformed.x += ${herb ? ".057" : ".011"} * max(position.y,0.) * sway;
      transformed.z += ${herb ? ".037" : ".006"} * max(position.y,0.) * sin(windTime*1.34+position.z);
    `,
          )
          .replace(
            "#include <defaultnormal_vertex>",
            `
      objectNormal=normalize(vec3(.12,1.,.08));
      #include <defaultnormal_vertex>
    `,
          );
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <normal_fragment_begin>",
        `
      #include <normal_fragment_begin>
      if(!gl_FrontFacing)normal=-normal;
    `,
      );
      if (mat.map)
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <map_fragment>",
          `
      #include <map_fragment>
      ${herb ? "if(min(sampledDiffuseColor.r,min(sampledDiffuseColor.g,sampledDiffuseColor.b))>.43)discard;diffuseColor.rgb*=vec3(.79,.83,.57);" : "diffuseColor.rgb*=vec3(1.,.93,.74);"}
    `,
        );
    };
  }

  var Zf = [],
    Kf = [],
    Jf = [];
  function $f(i, t) {
    let e = [],
      n = [],
      s = [],
      r = [];
    function o(l, c, h, f, d, u = 2) {
      let g = Et() * Math.PI,
        _ = 0.66 + Et() * 0.32;
      for (let p = 0; p < u; p++) {
        let m = Math.cos(g) * f * 0.5,
          w = Math.sin(g) * f * 0.5,
          y = e.length / 3,
          S = -h * 0.045;
        e.push(
          l - m,
          S,
          c - w,
          l + m,
          S,
          c + w,
          l + m,
          h + S,
          c + w,
          l - m,
          h + S,
          c - w,
        ),
          n.push(
            (d + 0.002) / t,
            0,
            (d + 0.998) / t,
            0,
            (d + 0.998) / t,
            1,
            (d + 0.002) / t,
            1,
          );
        for (let P of [0.45, 0.45, 1, 1]) r.push(_ * P, _ * P, _ * P);
        s.push(y, y + 1, y + 2, y, y + 2, y + 3), (g += Math.PI / u);
      }
    }
    function a() {
      let l = new Pe();
      for (let [f, d, u] of [
        ["position", e, 3],
        ["uv", n, 2],
        ["color", r, 3],
      ])
        l.setAttribute(f, new ie(d, u));
      l.setIndex(s), l.computeVertexNormals();
      let c = new jo({
        map: i,
        side: Fe,
        alphaTest: 0.505,
        vertexColors: true,
        roughness: 0.93,
      });
      plantShader(c, i === Ph);
      let h = Ue(ir, c, l);
      (h.castShadow = true), (h.visible = !1), Jf.push(h);
    }
    return { add: o, finish: a };
  }
  var jf = $f(Ih, 2),
    Lh = $f(Ph, 3);
  function Dh(i, t, e) {
    Zf.push([i, t]),
      jf.add(i, t, e, e * (0.78 + Et() * 0.32), Et() < 0.53 ? 0 : 1, 3);
  }
  for (let [i, t] of [
    [-50, -13],
    [-36, -10],
    [-32, 4],
    [-20, 7],
    [-14, -18],
    [3, -12],
    [6, 5],
    [21, -7],
    [25, 4],
    [37, 4],
    [39, -14],
    [52, -11],
    [55, 4],
    [61, -17],
    [92, -17],
    [98, 4],
    [-77, -11],
    [-40, -4],
    [-10, 1],
    [9, -11],
    [34, 6],
    [66, 6],
    [82, -18],
  ])
    Dh(i, t, 5 + Et() * 4);
  for (let i of ae)
    for (let t = 0; t < 150; t++) {
      let e = Et() * 244 - 122,
        n = i * (20 + Et() * 7);
      Et() > 0.26 && Dh(e, n, 3 + Et() * 9);
    }
  for (let i of ae)
    for (let t = 0; t < 70; t++)
      Dh(i * (104 + Et() * 15), Et() * 75 - 38, 4 + Et() * 9);
  jf.finish();
  function Uh(i, t, e) {
    for (let n = 0; n < 6; n++) {
      let s = e * (0.36 + Et() * 0.65);
      Lh.add(
        i + Et() * 1.3 - 0.65,
        t + Et() * 1.3 - 0.65,
        s,
        s * 1.15,
        Et() < 0.55 ? 0 : Et() < 0.42 ? 1 : 2,
      );
    }
  }
  for (let i = 0; i < 400; i++) {
    let t = Et() * 173 - 75;
    Uh(t, Et() < 0.5 ? 6 + Et() * 2 : -17 - Et() * 2, 0.45 + Et() * 0.56);
  }
  for (let i = 0; i < 570; i++) {
    let t = Et() * 0.83,
      e = si.getPoint(t),
      n = si.getTangent(t),
      s = (Et() < 0.5 ? 1 : -1) * (2 + Et() * 2.8),
      r = e.x + s * n.z,
      o = e.z - s * n.x;
    r > 56 ||
      r < -51 ||
      Math.hypot(r, o) < 4.8 ||
      Qe.some(
        ([a, l, c]) =>
          Math.hypot(r - a - 5 * Math.sin(c), o - l - 5 * Math.cos(c)) < 3.6,
      ) ||
      Eh.some((a) => Math.hypot(a.x - r, a.z - o) < 1.65) ||
      Uh(r, o, 0.35 + Et() * 0.55);
  }
  for (let i = 0; i < 380; i++)
    Lh.add(60 + Et() * 37, 5.25 + Et(), 0.45 + Et() * 0.65, 0.8, 0);
  for (let [i, t, e] of Qe)
    for (let n of ae)
      for (let s = 0; s < 5; s++) {
        let r = n * 3.35,
          o = s * 1.65 - 3;
        Uh(
          i + r * Math.cos(e) + o * Math.sin(e),
          t - r * Math.sin(e) + o * Math.cos(e),
          0.8,
        );
      }
  for (let i = 0; i < (compact ? 1800 : 3300); i++) {
    const at = Et() * 0.85,
      p = si.getPoint(at),
      v = si.getTangent(at),
      d = (Et() < 0.5 ? 1 : -1) * (1.26 + Et() ** 1.5 * 1.35);
    const x = p.x + v.z * d,
      z = p.z - v.x * d,
      h = 0.21 + Et() ** 1.6 * 0.32;
    if (
      x < 57 &&
      Math.hypot(x, z) > 4.4 &&
      !Eh.some((f) => (x - f.x) ** 2 + (z - f.z) ** 2 < 1.17) &&
      !Qe.some(
        ([a, b, c]) =>
          Math.hypot(x - a - 5 * Math.sin(c), z - b - 5 * Math.cos(c)) < 3.36,
      )
    )
      Lh.add(x, z, h, h * 1.08, Et() < 0.8 ? 2 : 0, 2);
  }
  Lh.finish();
  var Qf = [],
    td = [];
  function ed(i, t, e) {
    let n = Et(),
      s = Et() * 0.07;
    for (let r = 0; r < 12; r++) {
      let o = i + Et() * 0.36 - 0.18,
        a = t + Et() * 0.36 - 0.18,
        l = Et() * 6.28,
        c = e * (0.24 + Et() * 0.81),
        h = 0.005 + Et() * 0.009,
        f = Math.cos(l) * h,
        d = Math.sin(l) * h;
      Qf.push(
        o - f,
        0.004,
        a - d,
        o + f,
        0.004,
        a + d,
        o + c * 0.45 * Math.sin(l),
        c,
        a - c * 0.45 * Math.cos(l),
      ),
        td.push(
          0.032,
          0.026,
          0.004,
          0.038,
          0.043,
          0.005,
          0.14 + s + n * 0.19,
          0.195 + s,
          0.027 + s,
        );
    }
  }
  for (let i = 0; i < (compact ? 6100 : 9900); i++) {
    let t = Et(),
      e = si.getPoint(t),
      n = si.getTangent(t),
      s = (Et() < 0.5 ? 1 : -1) * (1.02 + Et() ** 2 * 1.95),
      r = e.x + n.z * s,
      o = e.z - n.x * s;
    r < -52 ||
      Math.hypot(r, o) < 4.5 ||
      (r > 58 && o > -14.4) ||
      Eh.some((a) => (a.x - r) ** 2 + (a.z - o) ** 2 < 0.65) ||
      ed(r, o, 0.1 + Math.min(0.38, (Math.abs(s) - 1) * 0.41) * Et());
  }
  for (let i = 0; i < 1700; i++)
    ed(60 + Et() * 37, 5 + Et() * 1.8, 0.22 + Et() * 0.55);
  var Nh = new Pe();
  Nh.setAttribute("position", new ie(Qf, 3));
  Nh.setAttribute("color", new ie(td, 3));
  Nh.computeVertexNormals();
  var Cy = new we(Nh, new jo({ side: Fe, vertexColors: !0 }));
  Cy.receiveShadow = true;
  plantShader(Cy.material, true);
  xn.add(Cy);
  var Ca = Vt("#ffdb8d");
  Ca.emissive.set("#ffba52");
  Ca.emissiveIntensity = 2;
  for (let i = 4; i < es.length; i += 11) {
    let t = es[i],
      e = si.getTangentAt(i / 250),
      n = t.x - e.z * 1.36,
      s = t.z + e.x * 1.36;
    Kf.push([n, s]),
      Ct(Ve, qs, n, 0.35, s, 0.12, 0.7, 0.12),
      Ct(Ve, Ca, n, 0.68, s, 0.108, 0.085, 0.108),
      Ct(Ve, qs, n, 0.75, s, 0.13, 0.06, 0.13);
  }
  {
    // Weathered oak, sewn cushions and a small arrangement of meadow stems.
    const oak = surface(Vt("#f5dec8", 0.025, 0.51), "oak", 1.18, 1.14, 1.31);
    const cloth = surface(Vt("#f4ecdf", 0, 0.95), "linen", 0.62, 1.47, 0.74);
    const flax = surface(Vt("#9a9975", 0, 0.93), "linen", 0.38, 1.58, 0.85);
    const stone = surface(
      Vt("#ead8c2", 0.02, 0.58),
      "plaster",
      0.42,
      1.68,
      0.7,
    );
    const foliage = new jo({ side: Fe, vertexColors: true, roughness: 0.88 });
    const contactPlanes = [];
    const image = document.createElement("canvas");
    image.width = 1024;
    image.height = 410;
    const ctx = image.getContext("2d");
    ctx.scale(204.8, 205);
    ctx.translate(2.5, -4);
    function shade(a, b, w, h, strength) {
      ctx.save();
      ctx.translate(a, b);
      ctx.scale(w, h);
      const grad = ctx.createRadialGradient(0, 0, 0.03, 0, 0, 1);
      grad.addColorStop(0, "rgba(24,11,4," + strength + ")");
      grad.addColorStop(0.55, "rgba(34,17,5," + strength * 0.43 + ")");
      grad.addColorStop(1, "rgba(40,18,8,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }
    for (const middle of [-0.11, 1.52]) {
      shade(middle, 5.17, 0.73, 0.6, 0.36);
      const rot = middle < 0 ? 0.29 : -0.29;
      for (const i of [-1, 1])
        for (const j of [-1, 1]) {
          const x =
              middle + i * 0.32 * Math.cos(rot) + j * 0.296 * Math.sin(rot),
            z = 5.17 - i * 0.32 * Math.sin(rot) + j * 0.296 * Math.cos(rot);
          shade(x, z, 0.148, 0.111, 0.52);
          shade(x, z, 0.056, 0.052, 0.77);
        }
    }
    shade(0.7, 5.2, 0.39, 0.33, 0.62);
    shade(0.7, 5.2, 0.239, 0.233, 0.82);
    shade(2.258, 4.236, 0.274, 0.251, 0.81);
    shade(0, 4.023, 4, 0.171, 0.35);
    function pillow(parent, m, x, y, z, width, height, depth, puff, tilt) {
      const g = new Qn(2, 2, 2, 8, 6, 2),
        p = g.attributes.position,
        q = new I(),
        r = depth * 0.43;
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i),
          v = p.getY(i),
          w = p.getZ(i);
        q.set(
          Math.abs(u) > 0.99 ? u : 0,
          Math.abs(v) > 0.99 ? v : 0,
          w,
        ).normalize();
        const f = 1 - Math.min(1, u * u),
          l = 1 - Math.min(1, v * v);
        const bulge = f * l * (puff + 0.004 * Math.sin(8 * u - 2.7 * v));
        g.attributes.normal.setXYZ(
          i,
          q.x + u * puff * 5 * l,
          q.y + v * puff * 8 * f,
          q.z,
        );
        g.attributes.uv.setXY(i, u * 0.5 + 0.5, v * 0.5 + 0.5);
        p.setXYZ(
          i,
          vi.clamp(u * 1.22, -1, 1) * (width * 0.5 - r) + q.x * r,
          vi.clamp(v * 1.41, -1, 1) * (height * 0.5 - r) + q.y * r,
          w * (depth * 0.5 - r + bulge) + q.z * r,
        );
      }
      g.normalizeNormals();
      g.userData.useUV = true;
      const mesh = Ue(parent, m, g, x, y, z);
      mesh.rotation.x = tilt;
      return mesh;
    }
    function turned(parent, m, x, y, z, profile, count, reed = 0) {
      const g = new Pe(),
        points = [],
        faces = [],
        uv = [];
      profile.forEach(([radius, h], row) => {
        for (let j = 0; j < count; j++) {
          const angle = (Math.PI * 2 * j) / count,
            R = radius + (j % 2 && radius > 0.03 ? reed : 0),
            i = row * count + j,
            next = row * count + ((j + 1) % count);
          points.push(R * Math.sin(angle), h, R * Math.cos(angle));
          uv.push(j / count, h);
          if (row)
            faces.push(i - count, next - count, next, next, i, i - count);
        }
      });
      g.setAttribute("position", new ie(points, 3));
      g.setAttribute("uv", new ie(uv, 2));
      g.setIndex(faces);
      g.computeVertexNormals();
      Ue(parent, m, g, x, y, z);
    }
    // Narrow woven stripes near the ends of the bolster.
    flax.customProgramCacheKey = () => "patioBolster";
    flax.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
      #include <map_fragment>
      float p=abs(vMapUv.x-.5);
      float stripe=step(.294,p)-step(.314,p)+step(.331,p)-step(.348,p)+step(.371,p)-step(.383,p);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.58,.399),stripe*.87);`,
      );
    };
    let seed = 341;
    const random = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    for (const [x, z, angle] of Qe) {
      const plane = new _i(5, 2);
      plane.rotateX(-Math.PI * 0.5);
      plane.translate(0, 0.292, 5);
      plane.rotateY(angle);
      plane.translate(x, 0, z);
      contactPlanes.push(plane.toNonIndexed());
      const deck = _e("Terrace", Ve);
      deck.position.set(x, 0, z);
      deck.rotation.y = angle;
      for (const offset of [-0.11, 1.52]) {
        const chair = _e("Oak lounge chair", deck);
        chair.position.set(offset, 0.29, 5.17);
        chair.rotation.y = offset < 0 ? 0.29 : -0.29;
        // Angled legs, slats, eased armrests and brass pivot pins.
        for (const sign of [-1, 1]) {
          const edge = sign * 0.31;
          for (const side of [-1, 1]) {
            const leg = Ct(
              chair,
              oak,
              edge,
              0.265,
              side * 0.258,
              0.042,
              0.545,
              0.052,
            );
            leg.rotation.x = -side * 0.146;
            leg.rotation.z = sign * 0.038;
            Ue(
              chair,
              vn,
              new On(0.009, 0.009, 0.006, 8),
              edge + sign * 0.02,
              0.352,
              side * 0.247,
            ).rotation.z = Math.PI / 2;
          }
          Ct(chair, oak, edge, 0.33, 0, 0.052, 0.065, 0.63);
          Ct(chair, oak, edge, 0.622, -0.315, 0.041, 0.65, 0.043).rotation.x =
            -0.214;
          Ue(
            chair,
            oak,
            new ga(0.069, 0.038, 0.68, 1, 0.012),
            edge,
            0.55,
            0.013,
          );
        }
        for (let i = 0; i < 6; i++)
          Ct(chair, oak, 0, 0.332, -0.246 + i * 0.099, 0.614, 0.036, 0.087);
        for (let i = 0; i < 4; i++)
          Ct(
            chair,
            oak,
            0,
            0.438 + i * 0.146,
            -0.269 - i * 0.031,
            0.615,
            0.094,
            0.038,
          ).rotation.x = -0.214;
        pillow(
          chair,
          cloth,
          0,
          0.415,
          0.021,
          0.576,
          0.599,
          0.11,
          0.015,
          -Math.PI / 2 + 0.033,
        );
        pillow(
          chair,
          cloth,
          0,
          0.715,
          -0.227,
          0.585,
          0.558,
          0.131,
          0.028,
          -0.214,
        );
        pillow(
          chair,
          flax,
          (offset < 0 ? 1 : -1) * 0.025,
          0.565,
          -0.098,
          0.431,
          0.198,
          0.115,
          0.033,
          -0.31,
        ).rotation.z = offset < 0 ? 0.045 : -0.065;
      }
      // Turned pedestal and bullnose edge.
      turned(
        deck,
        oak,
        0.7,
        0.29,
        5.2,
        [
          [0.168, 0],
          [0.169, 0.022],
          [0.156, 0.03],
          [0.108, 0.37],
          [0.122, 0.435],
          [0.135, 0.442],
        ],
        48,
        0.005,
      );
      turned(
        deck,
        oak,
        0.7,
        0.729,
        5.2,
        [
          [0, 0],
          [0.264, 0],
          [0.28, 0.012],
          [0.28, 0.04],
          [0.273, 0.048],
          [0, 0.048],
        ],
        32,
      );
      turned(
        deck,
        stone,
        0.7,
        0.777,
        5.2,
        [
          [0.041, 0],
          [0.047, 0.004],
          [0.065, 0.047],
          [0.062, 0.081],
          [0.034, 0.137],
          [0.034, 0.159],
          [0.03, 0.161],
          [0.028, 0.137],
        ],
        20,
      );
      const px = 2.258,
        pz = 4.236;
      turned(
        deck,
        stone,
        px,
        0.29,
        pz,
        [
          [0.116, 0],
          [0.128, 0.01],
          [0.151, 0.064],
          [0.17, 0.302],
          [0.163, 0.321],
          [0.147, 0.32],
          [0.144, 0.265],
        ],
        24,
      );
      Ue(deck, gn, new On(0.145, 0.141, 0.02, 16), px, 0.572, pz);
      // Each slender grass blade is a folded ribbon with a warmer tip.
      const positions = [],
        colors = [],
        rgb = new Ft();
      function tri(a, b, c, col, level = 1) {
        rgb.set(col).multiplyScalar(level);
        positions.push(...a, ...b, ...c);
        for (let n = 0; n < 3; n++) colors.push(rgb.r, rgb.g, rgb.b);
      }
      function leaf(a, b, c, dir, w, col) {
        const dx = w * Math.cos(dir),
          dz = w * Math.sin(dir);
        const l = [b[0] + dx, b[1], b[2] + dz],
          r = [b[0] - dx, b[1], b[2] - dz];
        tri(a, r, l, col, 0.69);
        tri(l, r, c, col, 1.12);
      }
      for (let i = 0; i < 86; i++) {
        const d = i * 2.399 + random() * 0.23,
          u = Math.cos(d),
          v = Math.sin(d),
          k = random(),
          h = 0.31 + 0.44 * (1 - k) + 0.14 * random(),
          spread = 0.06 + 0.28 * k;
        const col = [0x92a05e, 0x646e39, 0x918641, 0xa69b5a, 0x586938][i % 5];
        let l, r;
        for (let j = 0; j <= 4; j++) {
          const f = j / 4,
            w = 0.008 * (1 - f * f),
            s = 0.097 * k + f * f * spread;
          const x = px + u * s,
            y = 0.548 + h * (f - f * f * k * 0.72),
            z = pz + v * s;
          const a = [x + w * v, y, z - w * u],
            b = [x - w * v, y, z + w * u];
          if (j) {
            tri(l, r, a, col, 0.24 + 0.26 * j);
            if (j < 4) tri(r, b, a, col, 0.23 + 0.26 * j);
          }
          if (j === 4 && k < 0.32) {
            const q = random() * 0.1 + 0.095;
            leaf(
              a,
              [x + 0.014 * u, y + 0.32 * q, z + 0.014 * v],
              [x + 0.064 * u, y + q, z + 0.064 * v],
              d + 0.7,
              0.012,
              0xd4b674,
            );
            leaf(
              a,
              [x + 0.021 * u, y + 0.4 * q, z + 0.021 * v],
              [x + 0.058 * u, y + 0.97 * q, z + 0.058 * v],
              d + 2.2,
              0.009,
              0xe2c784,
            );
          }
          l = a;
          r = b;
        }
      }
      for (let i = 0; i < 17; i++) {
        const d = i * 2.399,
          u = Math.cos(d),
          v = Math.sin(d),
          spread = 0.029 + random() * 0.132,
          h = 0.156 + random() * 0.135 - 0.41 * spread;
        const a = [0.7 + 0.022 * u, 0.915, 5.2 + 0.022 * v],
          x = 0.7 + u * spread,
          y = 0.935 + h,
          z = 5.2 + v * spread;
        const head = [x, y, z],
          col = i % 5 ? 0xfff6df : 0xbf97b8;
        leaf(
          a,
          [(a[0] + x) / 2, (a[1] + y) / 2, (a[2] + z) / 2],
          head,
          d + 1.57,
          0.003,
          0x5a6c38,
        );
        for (let k = 0; k < 4; k++) {
          const f = 0.24 + k * 0.16,
            t = d + k * 2.23,
            p = a.map((e, j) => e + f * (head[j] - e));
          leaf(
            p,
            [
              p[0] + Math.cos(t) * 0.021,
              p[1] + 0.025,
              p[2] + Math.sin(t) * 0.021,
            ],
            [
              p[0] + Math.cos(t) * 0.055,
              p[1] + 0.04,
              p[2] + Math.sin(t) * 0.055,
            ],
            t + 1.31,
            0.012,
            k % 2 ? 0x89a75f : 0x677e41,
          );
        }
        const size = 0.013 + random() * 0.011;
        const center = [x, y + 0.006, z];
        for (let j = 0; j < 6; j++) {
          const t = d + (j * Math.PI) / 3,
            dx = size * Math.cos(t),
            dz = size * Math.sin(t),
            dy = 0.005 - 0.43 * (u * dx + v * dz);
          const b = [
              x + dx * 0.78 - dz * 0.31,
              y + dy,
              z + dz * 0.78 + dx * 0.31,
            ],
            c = [x + dx * 0.78 + dz * 0.31, y + dy, z + dz * 0.78 - dx * 0.31];
          tri(head, b, c, col);
          tri(b, c, [x + dx, y + dy - 0.002, z + dz], col);
          tri(
            center,
            [x + dx * 0.35, y + 0.005, z + dz * 0.35],
            [x - dz * 0.35, y + 0.005, z + dx * 0.35],
            0xe8a230,
          );
        }
      }
      const leaves = new Pe();
      leaves.setAttribute("position", new ie(positions, 3));
      leaves.setAttribute("color", new ie(colors, 3));
      leaves.computeVertexNormals();
      Ue(deck, foliage, leaves);
      // Slim black metal casing and a warm glass diffuser.
      Ct(deck, gn, -1.69, 1.99, 3.291, 0.174, 0.322, 0.036);
      Ct(deck, Ca, -1.69, 1.99, 3.37, 0.108, 0.25, 0.13);
      for (const s of [-1, 1]) {
        Ct(deck, gn, -1.69, 1.99 + s * 0.134, 3.379, 0.168, 0.026, 0.172);
        Ct(deck, gn, -1.69 + s * 0.071, 1.99, 3.452, 0.012, 0.27, 0.013);
      }
    }
    const shadeMap = new ei(image);
    shadeMap.colorSpace = ve;
    xn.add(
      new we(
        Of(contactPlanes),
        new gi({
          map: shadeMap,
          transparent: true,
          opacity: 0.88,
          depthWrite: false,
        }),
      ),
    );
  }

  ir.add(Hf(Ve));
  ir.remove(Ve); // Low-angle direct sunlight, ambient sky, contact shade and camera-relative shadows.
  var Ii = new sa(0xffdfac, 4.35);
  const fill = new ea(0xfff3e3, 0xe5bc8e, 1.14);
  Ii.position.set(-73, 39, 61);
  xn.add(Ii, Ii.target, fill);
  Ii.castShadow = true;
  Ii.shadow.mapSize.setScalar(compact ? 1536 : 2048);
  Ii.shadow.bias = -0.000095;
  Ii.shadow.normalBias = 0.023;
  Ii.shadow.radius = 2;
  xn.fog = new Wo(0xf4ddbd, 0.006);
  let lastSun = "";
  function updateSun() {
    for (const block of ir.children) {
      if (!/^P[1-6]$/.test(block.name)) continue;
      const dist = Se.position.distanceTo(block.position);
      const furnishings = block.children[block.children.length - 1];
      if (furnishings.isGroup) furnishings.visible = dist < 24;
    }

    let indoors = ns >= 0,
      wide = Se.position.y > 40,
      span = wide ? 118 : indoors ? 12 : Se.position.y > 8 ? 46 : 27;
    let x = wide ? 6 : Math.round(Se.position.x / 10) * 10,
      z = wide ? -6 : Math.round(Se.position.z / 10) * 10;
    const key = [x, z, span].join(".");
    if (lastSun !== key) {
      Ii.position.set(x - 73, 39, z + 61);
      Ii.target.position.set(x, 0, z);
      Object.assign(Ii.shadow.camera, {
        left: -span,
        right: span,
        top: span * 0.75,
        bottom: -span * 0.75,
        near: 1,
        far: 240,
      });
      Ii.shadow.camera.updateProjectionMatrix();
      Ii.shadow.normalBias = wide ? 0.069 : indoors ? 0.006 : 0.019;
      Ii.shadow.bias = wide ? -0.00024 : -0.000065;
      He.shadowMap.needsUpdate = true;
      lastSun = key;
    }
    wind.value = reduce.matches ? 0 : performance.now() * 0.00125;
    fill.intensity = indoors ? 1.34 : 0.86;
    xn.environmentIntensity = indoors ? 0.29 : 0.42;
    if (Ze) xn.fog.density = indoors ? 0.001 : 0.009;
    for (let m of Jf) m.receiveShadow = !wide;
    Cy.visible = !wide;
  }
  function castSoftShadow() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d"),
      g = ctx.createRadialGradient(64, 64, 5, 64, 64, 64);
    g.addColorStop(0, "rgba(20,10,1,.92)");
    g.addColorStop(0.55, "rgba(13,9,3,.65)");
    g.addColorStop(1, "rgba(15,9,3,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const dark = new gi({
      map: new ei(c),
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      side: Fe,
    });
    let shapes = [];
    function shade(x, y, z, w, d, a) {
      const p = new _i(w, d);
      p.rotateX(-Math.PI / 2);
      p.rotateY(a);
      p.translate(x, y, z);
      shapes.push(p.toNonIndexed());
    }
    for (const [x, z, a] of Qe) {
      shade(x, 0.056, z, 9, 13, a);
      for (const [u, v, w, d, h] of [
        [0.62, 2.66, 2.41, 1.02, 0.036],
        [0.326, 1.568, 0.89, 0.86, 0.036],
        [1.498, -1.855, 1.57, 2.38, 2.609],
        [-1.59, -2.298, 1.23, 1.21, 2.609],
        [0.8, -1.89, 2.95, 3.29, 0.032],
        [-2, 1.43, 1.42, 3.52, 0.012],
        [0.68, 5.2, 3.52, 1.87, -0.044],
      ]) {
        shade(
          x + u * Math.cos(a) + v * Math.sin(a),
          0.34 + h,
          z + v * Math.cos(a) - u * Math.sin(a),
          w,
          d,
          a,
        );
      }
    }
    for (let [x, z] of Zf) shade(x, 0.051, z, 5, 4, 0);
    xn.add(new we(Of(shapes), dark));
  }
  castSoftShadow();
  {
    // Lock the mineral grain to the ground plane. The same scale continues across the soft edges.
    ir.traverse((mesh) => {
      if (mesh.material !== qr) return;
      // The thin path faces downward. Receive surrounding shade without self-occluding.
      mesh.castShadow = false;
      const { position: p, uv: t } = mesh.geometry.attributes;
      for (let n = 0; n < p.count; n++)
        t.setXY(n, p.getX(n) / 2.45, p.getZ(n) / 2.45);
      t.needsUpdate = true;
    });
    let seed = 81436;
    const rand = () =>
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
      turn = Math.PI * 2,
      C = Math.cos,
      S = Math.sin,
      xx = () => rand() * 2 - 1;
    function batch() {
      return { p: [], c: [], t: [], ix: [] };
    }
    const gravel = batch(),
      leaves = batch(),
      ao = batch();
    function v(m, x, y, z, c, k = 1) {
      const i = m.p.length / 3;
      m.p.push(x, y, z);
      m.c.push(c[0] * k, c[1] * k, c[2] * k);
      if (m === gravel) m.t.push((x + y * 0.52) / 1.8, (z + y * 0.73) / 1.8);
      if (m === ao) m.c.push(k);
      return i;
    }
    function shadow(x, z, r, y = 0.005) {
      const col = [0.035, 0.028, 0.012],
        o = v(ao, x, y, z, col, 0.68);
      for (let j = 0; j < 7; j++) {
        v(
          ao,
          x + C((j * turn) / 7) * r,
          y,
          z + S((j * turn) / 7) * r * 0.83,
          col,
          0,
        );
        ao.ix.push(o, o + 1 + ((j + 1) % 7), o + 1 + j);
      }
    }
    const inDeck = (x, z) =>
        Qe.some(([a, b, r]) => {
          let u = Math.abs((x - a) * C(r) - (z - b) * S(r)),
            w = (x - a) * S(r) + (z - b) * C(r);
          return (
            (u < 2.66 && w > -4.3 && w < 6.12) ||
            (u < 1.38 && w >= 6 && w < 6.58)
          );
        }),
      onLink = (x, z) => Eh.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < 0.68);
    function pebble(x, y, z, r, rock = false) {
      const fn = rock ? 10 : 5,
        phi = rand() * turn,
        h = r * (0.44 + rand() * 0.45),
        f = 0.44 + rand() * 0.57,
        steps = rock ? 4 : 1,
        b = gravel.p.length / 3,
        g = 0.35 + rand() * 0.61,
        col = [g * 0.92, g * 0.98, g * 1.14],
        moss = [0.19, 0.25, 0.079];
      for (let j = 0; j < steps; j++) {
        const u = j / steps,
          R = r * Math.sqrt(1 - u * u);
        for (let k = 0; k < fn; k++) {
          let a = (k * turn) / fn,
            dx = C(a) * R * (1 + 0.16 * xx()),
            dz = S(a) * R * f * (1 + 0.13 * xx());
          v(
            gravel,
            x + dx * C(phi) - dz * S(phi),
            y + h * (u + 0.115 * xx()),
            z + dx * S(phi) + dz * C(phi),
            rock && j >= 2 && rand() < 0.37 ? moss : col,
            (rock ? 0.33 + u * 0.88 : 0.9) + rand() * 0.14,
          );
          if (j > 0) {
            const p = b + j * fn + k,
              q = b + j * fn + ((k + 1) % fn);
            gravel.ix.push(p - fn, p, q, p - fn, q, q - fn);
          }
        }
      }
      const p = v(gravel, x, y + h, z, col, 1.15),
        s = p - fn;
      for (let i = 0; i < fn; i++) gravel.ix.push(p, s + ((i + 1) % fn), s + i);
      if (rock || r > 0.032) shadow(x, z, r * 1.62, rock ? 0.006 : y + 0.002);
    }
    // Match samples used to build the main path, tapering to the grass in two irregular strips.
    qr.normalScale.set(1.37, 1.37);
    const steps = Ey.length * 10;
    for (let sign of [-1, 1]) {
      let prev = null;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps,
          p = si.getPoint(t),
          d = si.getTangent(t),
          width = 0.068 + 0.17 * rand(),
          row = [];
        for (let [dist, height, value] of [
          [1.05, 0.048, 0.99],
          [1.05 + width * 0.46, 0.033, 0.69],
          [1.05 + width, -0.008, 0.33],
        ]) {
          row.push(
            v(
              gravel,
              p.x + d.z * dist * sign,
              height,
              p.z - d.x * dist * sign,
              [1, 1, 1],
              value,
            ),
          );
        }
        if (prev)
          for (let k = 0; k < 2; k++) {
            const [a, b] = sign > 0 ? [prev, row] : [row, prev];
            gravel.ix.push(a[k], b[k], a[k + 1], a[k + 1], b[k], b[k + 1]);
          }
        prev = row;
      }
    }
    const edge = (t, w) => {
      const p = si.getPoint(t),
        d = si.getTangent(t);
      return [p.x + d.z * w, p.z - d.x * w];
    };
    for (let i = 0; i < 1780; i++) {
      let t = i < 350 ? rand() * 0.095 : rand(),
        s = rand() < 0.5 ? 1 : -1,
        d = rand() < 0.74 ? 0.75 + rand() * 0.34 : rand() * 0.79,
        [x, z] = edge(t, d * s);
      if (inDeck(x, z) || Math.hypot(x, z) < 4.56) continue;
      pebble(
        x,
        0.048,
        z,
        (0.006 + 0.022 * rand() ** 2) * (d > 0.9 ? 1.55 : 1.12),
      );
    }
    // Small billowing clusters of seed heads and arching blades.
    const green = [0.18, 0.21, 0.036],
      base = [0.043, 0.061, 0.014],
      straw = [0.48, 0.357, 0.103],
      ivory = [0.96, 0.882, 0.638],
      violet = [0.413, 0.156, 0.52],
      gold = [0.92, 0.574, 0.075];
    function tuft(x, z, h) {
      const phase = rand() * turn,
        col = rand() < 0.28 ? straw : green;
      for (let i = 0; i < 6; i++) {
        const a = i * 2.39996 + phase,
          H = h * (0.41 + rand() * 0.63),
          R = h * (0.24 + rand() * 0.52),
          w = 0.005 + rand() * 0.008,
          px = x + xx() * 0.082,
          pz = z + xx() * 0.082,
          dx = C(a),
          dz = S(a),
          u = dx * R,
          vz = dz * R;
        const j = v(leaves, px - dz * w, 0.001, pz + dx * w, base);
        v(leaves, px + dz * w, 0.001, pz - dx * w, base);
        v(
          leaves,
          px + u * 0.34 - dz * w * 0.62,
          H * 0.68,
          pz + vz * 0.34 + dx * w * 0.62,
          col,
          0.52,
        );
        v(
          leaves,
          px + u * 0.34 + dz * w * 0.62,
          H * 0.68,
          pz + vz * 0.34 - dx * w * 0.62,
          col,
          0.74,
        );
        v(leaves, px + u + 0.032, H, pz + vz, col, 0.98 + rand() * 0.56);
        leaves.ix.push(
          j,
          j + 1,
          j + 2,
          j + 2,
          j + 1,
          j + 3,
          j + 2,
          j + 3,
          j + 4,
        );
      }
    }
    function flower(x, z, h, kind) {
      const a = rand() * turn,
        dx = xx() * 0.084,
        dz = xx() * 0.084,
        tx = x + dx,
        tz = z + dz,
        w = 0.0035;
      let j = v(leaves, x - w * C(a), 0, z - w * S(a), base);
      v(leaves, x + w * C(a), 0, z + w * S(a), base);
      v(leaves, tx - w * C(a), h, tz - w * S(a), green);
      v(leaves, tx + w * C(a), h, tz + w * S(a), green);
      leaves.ix.push(j, j + 1, j + 2, j + 1, j + 2, j + 3);
      const count = kind === violet ? 10 : kind === straw ? 7 : 6;
      for (let i = 0; i < count; i++) {
        const t = i / count,
          f = a + 2.4 * i,
          L = kind === violet || kind === straw,
          r = (L ? 0.024 * (1 - t * 0.54) : 0.043) * (0.9 + 0.2 * rand()),
          T = L ? h - t * 0.13 : h,
          px = L ? tx - (dx * t * 0.13) / h : tx,
          pz = L ? tz - (dz * t * 0.13) / h : tz,
          hy = T + (L ? 0.04 : rand() * 0.027),
          k = 0.63 + rand() * 0.55;
        const b = v(leaves, px, T, pz, kind, k * 0.72);
        v(
          leaves,
          px + C(f - 0.48) * r * 0.71,
          (T + hy) / 2,
          pz + S(f - 0.48) * r * 0.71,
          kind,
          k,
        );
        v(
          leaves,
          px + C(f + 0.48) * r * 0.71,
          (T + hy) / 2,
          pz + S(f + 0.48) * r * 0.71,
          kind,
          k,
        );
        v(leaves, px + C(f) * r, hy, pz + S(f) * r, kind, k * 1.28);
        leaves.ix.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
      }
    }
    const safe = (x, z) =>
      x < 58 &&
      Math.hypot(x, z) > 4.55 &&
      !inDeck(x, z) &&
      !onLink(x, z) &&
      !es.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < 1.18) &&
      !Kf.some(([a, b]) => (a - x) ** 2 + (b - z) ** 2 < 0.092);
    function patch(x, z, r) {
      if (!safe(x, z)) return;
      if (rand() < 0.2) pebble(x, 0.002, z, 0.13 + rand() * 0.24, true);
      const m = rand(),
        type = m < 0.28 ? violet : m < 0.53 ? ivory : m < 0.66 ? gold : straw;
      shadow(x, z, r * 1.19);
      for (let j = 0; j < 7; j++) {
        const a = x + r * xx(),
          b = z + r * xx();
        if (!safe(a, b)) continue;
        let H = 0.26 + 0.26 * rand();
        tuft(a, b, H * 0.79);
        if (j < 3) flower(a, b, H + (type === violet ? 0.16 : 0.09), type);
      }
    }
    for (let i = 0; i < 202; i++) {
      const t = i < 38 ? 0.013 + rand() * 0.075 : rand() * 0.81,
        [x, z] = edge(t, (rand() < 0.5 ? -1 : 1) * (1.23 + rand() ** 2 * 1.68));
      patch(x, z, 0.24 + rand() * 0.28);
    }
    for (const [x, z, a] of Qe)
      for (let s of [-1, 1]) {
        for (let j = 0; j < 12; j++) {
          const u = s * (j < 8 ? 2.82 + rand() * 0.6 : 1.55 + rand() * 0.88),
            w = j < 8 ? 2 + j * 0.59 : 6.25 + rand() * 0.78;
          patch(x + C(a) * u + S(a) * w, z - S(a) * u + C(a) * w, 0.41);
        }
      }
    function finish(data, mat, name) {
      const g = new Pe();
      g.setAttribute("position", new ie(data.p, 3));
      g.setAttribute("color", new ie(data.c, data === ao ? 4 : 3));
      if (data.t.length) g.setAttribute("uv", new ie(data.t, 2));
      g.setIndex(data.ix);
      if (data !== ao) g.computeVertexNormals();
      const m = new we(g, mat);
      m.name = name;
      m.receiveShadow = data !== ao;
      xn.add(m);
      return m;
    }
    finish(
      gravel,
      new jo({
        map: qr.map,
        normalMap: qr.normalMap,
        roughness: 0.93,
        vertexColors: true,
        side: Fe,
      }),
      "Aggregate and fieldstones",
    );
    const herbs = new jo({ side: Fe, vertexColors: true, roughness: 0.96 });
    plantShader(herbs, true);
    finish(leaves, herbs, "Meadow edges");
    finish(
      ao,
      new gi({
        vertexColors: true,
        side: Fe,
        transparent: true,
        depthWrite: false,
      }),
      "Ground contact",
    );
  }
  {
    // Resolve the closest grove into textured, tapering stems with independent branching crowns.
    const cards = Jf.find((item) => item.material.map === Ih);
    const coords = cards.geometry.attributes.position,
      uvs = cards.geometry.attributes.uv;
    const { PI, cos, sin, abs, pow, min, max, sqrt } = Math;
    let forestSeed = 1811;
    const rand = () =>
      (forestSeed = (forestSeed * 16807) % 2147483647) / 2147483647;
    function data() {
      return { p: [], uv: [], rgb: [], ix: [] };
    }
    const trunks = data(),
      canopy = data();
    const V = (x, y, z) => new I(x, y, z);
    function batch(d, m, name) {
      const g = new Pe();
      g.setAttribute("position", new ie(d.p, 3));
      g.setAttribute("uv", new ie(d.uv, 2));
      g.setAttribute("color", new ie(d.rgb, 3));
      g.setIndex(d.ix);
      g.computeVertexNormals();
      g.userData.useUV = true;
      const elem = Ue(ir, m, g);
      elem.name = name;
      return elem;
    }
    function limb(nodes, radii, facets, shade) {
      const start = trunks.p.length / 3,
        step = facets + 1;
      const offset = rand(),
        axis = nodes.at(-1).clone().sub(nodes[0]).normalize();
      const radX = V(0, 0, 1).cross(axis).normalize(),
        radY = axis.clone().cross(radX);
      let len = 0;
      for (let i = 0; i < nodes.length; i++) {
        const c = nodes[i],
          r = radii[i];
        if (i) len += c.distanceTo(nodes[i - 1]);
        for (let k = 0; k <= facets; k++) {
          const a = (k * 2 * PI) / facets,
            b = r * (1 + 0.051 * sin(a * 3 + offset * 9 + i));
          const p = c
            .clone()
            .addScaledVector(radX, b * cos(a))
            .addScaledVector(radY, b * sin(a));
          const level =
            shade *
            (0.31 + 0.69 * min(1, max(0, c.y / 1.82))) *
            (0.89 + 0.14 * rand());
          trunks.p.push(p.x, p.y, p.z);
          trunks.uv.push(offset + (0.51 * k) / facets, offset + len * 0.5);
          trunks.rgb.push(level, level * 0.958, level * 0.897);
          if (k && i) {
            const q = start + i * step + k;
            trunks.ix.push(q - step - 1, q - step, q - 1, q - 1, q - step, q);
          }
        }
      }
    }
    function sprig(center, angle, size, wide, droop, tint, tileNo) {
      const c = cos(angle),
        s = sin(angle),
        h = size / 2,
        w = (size * wide) / 2;
      const u0 = tileNo % 3,
        v0 = 2 - Math.floor(tileNo / 3),
        n = canopy.p.length / 3;
      const tilt = (rand() - 0.5) * 0.8;
      for (const [u, v] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ]) {
        const x = (u * 2 - 1) * w,
          y = (v * 2 - 1) * h;
        const degree = tint * (v ? 0.85 : 0.45);
        canopy.p.push(
          center.x + c * x + s * y * droop,
          center.y + y * sqrt(1 - droop * droop) + tilt * x,
          center.z + s * x - c * y * droop,
        );
        canopy.rgb.push(degree, degree * 0.958, degree * 0.809);
        canopy.uv.push(
          (u0 + 0.003 + 0.994 * u) / 3,
          (v0 + 0.003 + 0.994 * v) / 3,
        );
      }
      canopy.ix.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    }
    function tree(x, z, H, birch, frame = false) {
      const angle = rand() * 6.28,
        drift = rand() * 0.31,
        radius = H * (0.016 + rand() * 0.005);
      const stem = (t) =>
        V(
          x + drift * t * cos(angle) + 0.048 * sin(9 * t),
          H * t - 0.08,
          z + drift * t * sin(angle) + 0.037 * sin(17 * t),
        );
      const frac = [0, 0.035, 0.115, 0.284, 0.45, 0.62, 0.77, 0.94],
        shade = birch ? 1.39 : 0.45;
      limb(
        frac.map(stem),
        [1.49, 1.13, 1, 0.87, 0.71, 0.56, 0.39, 0.09].map((k) => k * radius),
        9,
        shade,
      );
      for (let i = 0; i < 5; i++) {
        const a = i * 2.4 + angle;
        limb(
          [
            stem(0.068),
            V(x + 0.24 * cos(a), 0.088, z + 0.24 * sin(a)),
            V(x + 0.531 * cos(a), -0.031, z + 0.531 * sin(a)),
          ],
          [radius * 0.58, 0.07, 0.011],
          4,
          shade * 0.7,
        );
      }
      const count = frame ? 18 : 13;
      for (let j = 0; j < count; j++) {
        const frac =
          (frame ? 0.382 : 0.283) +
          ((frame ? 0.46 : 0.552) * (j + 0.48 * rand())) / count;
        const t = 2.39996 * j + angle + rand() * 0.41;
        let l = (0.187 + rand() * 0.138) * H * min(1, (1.02 - frac) * 2.41);
        if (frame && j === 0) l = 2.37;
        const a = frame && j === 0 ? 0.73 : t;
        const base = stem(frac),
          rise = H * (0.092 + 0.125 * rand()) * min(1, 1.095 - frac * 0.58);
        const side = (v, delta = 0) =>
          base
            .clone()
            .add(
              V(
                l * v * cos(a + delta),
                rise * (0.42 * v + 0.58 * sqrt(v)),
                l * v * sin(a + delta),
              ),
            );
        const fork = side(0.49, 0.143),
          tip = side(1),
          mid = side(0.24, -0.11);
        limb(
          [base, mid, fork, tip],
          [0.051, 0.045, 0.026, 0.0046].map((k) => (k * H) / 7.6),
          5,
          shade * 0.68,
        );
        for (const sign of [-1, 0, 1]) {
          const end =
            sign === 0
              ? tip
              : side(0.77 + 0.24 * rand(), sign * (0.33 + 0.225 * rand()));
          if (sign !== 0) {
            end.y += H * (rand() - 0.4) * 0.122;
            const bend = fork.clone().lerp(end, 0.51);
            bend.y += 0.076;
            limb([fork, bend, end], [0.027, 0.017, 0.0034], 4, shade * 0.42);
          }
          const leaf = (w) =>
            birch
              ? w
                ? 6
                : rand() < 0.5
                  ? 0
                  : 1
              : [4, 5, 8][Math.floor(rand() * 3)];
          const s = (0.155 + 0.091 * rand()) * H * (frame ? 0.77 : 1);
          const tint = (0.59 + 0.31 * frac) * (0.78 + 0.46 * rand());
          const pivot = fork.clone().lerp(end, 0.72);
          for (let i = 0; i < 4; i++) {
            const cp = pivot
              .clone()
              .add(
                V(
                  (rand() - 0.5) * s * 0.62,
                  (rand() - 0.34) * s * 0.52,
                  (rand() - 0.5) * s * 0.62,
                ),
              );
            sprig(
              cp,
              a + i * 1.871,
              s * (0.79 + 0.41 * rand()),
              0.92 + 0.19 * rand(),
              (rand() - 0.5) * 1.78,
              tint,
              leaf(false),
            );
          }
          if (birch)
            sprig(
              end.clone().add(V(0.073, -0.293 * s, 0.087)),
              a - 1.6,
              s * 0.86,
              0.64,
              0.19,
              tint,
              6,
            );
        }
      }
      for (let j = 0; j < 14; j++) {
        const a = rand() * 6.28,
          pt = stem(0.87 + rand() * 0.033);
        pt.x += cos(a) * H * 0.081;
        pt.z += sin(a) * H * 0.081;
        sprig(
          pt,
          a,
          0.259 * H,
          0.95,
          0.891 * rand(),
          0.9 + rand() * 0.22,
          birch ? 1 : 4,
        );
      }
    }
    const near = 23;
    for (let i = 0; i < near; i++) {
      const [x, z] = Zf[i],
        height = coords.getY(i * 12 + 2) - coords.getY(i * 12);
      tree(x, z, height, uvs.getX(i * 12) < 0.5 || i === 0 || i === 1);
    }
    // Skip just the replaced cards in both the browser and the exported geometry.
    cards.geometry.setIndex(
      Array.from(cards.geometry.index.array.slice(near * 18)),
    );
    for (const [x, z, h] of [
      [-51.19, -4.76, 8.35],
      [-48.35, 4.245, 8.71],
    ]) {
      Zf.push([x, z]);
      tree(x, z, h, true, true);
    }
    const paper = Vt("#fff6ef", 0, 0.91);
    paper.map = tile("tree-paper");
    paper.bumpMap = paper.map;
    paper.bumpScale = 0.011;
    paper.vertexColors = true;
    const leaves = new jo({
      map: tile("tree-sprigs"),
      side: Fe,
      alphaTest: 0.39,
      vertexColors: true,
      roughness: 0.97,
    });
    plantShader(leaves, false);
    batch(trunks, paper, "Grove · trunks and branches");
    batch(canopy, leaves, "Grove · foliage");
  }

  var Fn = new da(Se, He.domElement);
  Fn.maxPolarAngle = Math.PI * 0.49;
  Fn.minDistance = 2;
  Fn.maxDistance = 390;
  Fn.screenSpacePanning = !1;
  He.shadowMap.autoUpdate = !1;
  He.shadowMap.needsUpdate = !0;
  var nd = new Uint8Array(256 * 256 * 4);
  for (let i = 0; i < 65536; i++) {
    let t = ((i % 256) * Math.PI) / 128,
      e = (Math.floor(i / 256) * Math.PI) / 128;
    nd.set(
      [
        128 + 7 * Math.sin(t * 11 + e * 2) + 5 * Math.sin(17 * t + 6 * e),
        128 +
          10 * Math.sin(18 * e + 3 * Math.sin(t * 3)) +
          6 * Math.sin(11 * t + 31 * e),
        253,
        255,
      ],
      i * 4,
    );
  }
  var Vr = new Xo(nd, 256, 256);
  Vr.wrapS = Vr.wrapT = Un;
  Vr.magFilter = Xe;
  Vr.needsUpdate = !0;
  var js = new _a(Rh.geometry.clone(), {
    textureWidth: 512,
    textureHeight: 512,
    waterNormals: Vr,
    waterColor: 2646885,
    sunColor: 16770758,
    sunDirection: Ii.position.clone().normalize(),
    distortionScale: 1.55,
    side: Fe,
  });
  js.geometry.scale(1, -1, 1);
  js.rotation.x = -Math.PI / 2;
  js.position.y = 0.068;
  xn.add(js);
  var id = [
      [0, -1.48, 4.624, 5.48],
      [0.34, 1.56, 2.31, 4.6],
      [0.55, -1.7, 2.06, 2.85],
      [-1.71, -1.6, 2.15, 2.1],
    ].map(([i, t, e, n]) => {
      let s = new ia(0xffefd7, 0, 3.65, 1.6);
      return xn.add(s), [s, i, t, e, n];
    }),
    xh = !1;
  function Qs() {
    !document.querySelector("article").hidden ||
      xh ||
      ((xh = !0), requestAnimationFrame(Iy));
  }
  function Iy() {
    xh = false;
    if (!document.querySelector("article").hidden) return;
    updateSun();
    Sa.position.copy(Se.position),
      (Sa.visible = !!Ra.image),
      (js.visible =
        !document.body.classList.contains("indoors") &&
        Se.position.x > 40 &&
        Se.position.y < 38),
      (js.material.uniforms.time.value = performance.now() * 33e-5);
    const upright = !Ze && ri < 2 && innerWidth < innerHeight;
    const before = Se.quaternion.clone();
    if (upright) Se.rotateZ(Math.PI * 0.5);
    composite();
    events.frame(Se, ri, ns, Ze, ba, He.info.render);
    if (upright) {
      Se.quaternion.copy(before);
      Se.updateMatrixWorld();
    }
  }
  Fn.addEventListener("change", Qs);
  var Ze = !1,
    ri = 0,
    sd = [];
  function rd() {
    (Se.aspect = innerWidth / innerHeight),
      Se.updateProjectionMatrix(),
      He.setSize(innerWidth, innerHeight),
      Qs();
  }
  function Jr(i) {
    if (Ze) {
      ad(i);
      return;
    }
    (Se.near = i < 2 ? 2.45 : 0.19),
      (ri = i),
      sd.forEach((l, c) => l.classList.toggle("on", i === c));
    let [t, e, n, s, r, o, a] = [
      [7, 113, 104, 7, 0, -6, 48],
      [6, 170, -5.99, 6, 0, -6, 43],
      [-59, 12, 16, -42, 1, -6, 51],
      [-16, 3, -4, -4, 2, -10, 62],
      [2, 14, 24, 7, 0, -5, 57],
      [91, 12, 12, 66, 0, -6, 55],
      ...Qe.map(([l, c, h]) => [
        l + 12 * Math.sin(h) - 3 * Math.cos(h),
        2.1,
        c + 12 * Math.cos(h) + 3 * Math.sin(h),
        l,
        2.7,
        c,
        62,
      ]),
      [-58, 6, 12, -64, 0, -8, 51],
      ...Ah,
    ][i];
    if (
      (i >= 2 &&
        innerWidth < innerHeight &&
        (a = i > 12 ? 68 : i === 12 ? 108 : 85),
      i < 2)
    ) {
      let l =
        innerWidth < innerHeight
          ? 1.52
          : Math.max(1, (1.5 * innerHeight) / innerWidth);
      (e *= l), (n = o + (n - o) * l);
    }
    (xn.fog.density = i < 2 ? 0 : 0.009),
      (Se.far = Math.max(600, e * 3)),
      (Se.fov = a),
      (Fn.maxDistance = Math.max(390, e * 2)),
      Fn.target.set(s, r, o),
      Se.position.set(t, e, n),
      Fn.update(),
      rd();
  }
  sd.forEach((i, t) => (i.onclick = () => Jr(t)));
  onresize = () => (Ze ? rd() : Jr(ri));
  Jr(0);
  document.querySelector("#save").onclick = async () => {
    events.exporting(true);
    try {
      let i = await new Hs().parseAsync(ir, {
          binary: true,
          maxTextureSize: 1024,
          onlyVisible: false,
        }),
        t = document.createElement("a");
      (t.href = URL.createObjectURL(new Blob([i]))),
        (t.download = "Jucu-Retreat.glb"),
        t.click(),
        setTimeout(() => URL.revokeObjectURL(t.href), 5000);
    } catch (err) {
      console.error(err);
      events.error("The model couldn’t be exported. Please try again.");
    } finally {
      events.exporting(false);
    }
  };
  document.querySelector("#reset").onclick = () => Jr(ri);
  He.domElement.addEventListener("webglcontextrestored", () => {
    (He.shadowMap.needsUpdate = !0), requestAnimationFrame(Qs);
  });
  var Le = document.querySelector("nav select"),
    $r = document.querySelector("article"),
    Ti = [0, 1, 2, 6, 7, 8, 4, 9, 10, 11, 5, 3, 12, 13, 14, 15, 16, 17];
  function Rn(i) {
    (Le.selectedIndex = (i + Ti.length) % Ti.length), Jr(Ti[Le.selectedIndex]);
  }
  Le.onchange = () => Rn(Le.selectedIndex);
  document.querySelector("#prev").onclick = () => Rn(Le.selectedIndex - 1);
  document.querySelector("#next").onclick = () => Rn(Le.selectedIndex + 1);
  addEventListener("keydown", (i) => {
    Ze ||
      !$r.hidden ||
      i.target === Le ||
      document.querySelector("dialog[open]") ||
      (i.key === "ArrowRight" && Rn(Le.selectedIndex + 1),
      i.key === "ArrowLeft" && Rn(Le.selectedIndex - 1));
  });
  var tn = (i) => document.querySelector(i),
    ii = tn("#stick"),
    Py = tn("#map"),
    Jt = Py.getContext("2d"),
    od = tn("#guide"),
    Oh = tn("footer"),
    Ly = Oh.textContent,
    un = 0,
    tr = 0,
    Zs = new Set(),
    wi = null,
    Hr = null,
    Gr = 0,
    Wr = 0,
    yh = 0,
    ba = !1,
    Ws = 0,
    wa = 0,
    Xs = !1;
  var Bf = si.getLength(),
    le = Se.position;
  function vh(i, t, e, n, s) {
    let r = Math.cos(s),
      o = Math.sin(s);
    return [(i - e) * r - (t - n) * o, (i - e) * o + (t - n) * r];
  }
  var deckLevel = "ground";
  function Ks(i, t) {
    if (i < -82 || i > 100 || t < -19 || t > 15) return -1;
    if (
      (i > 57.99 && i < 61.84 && t > -9.35 && t < 1.35) ||
      (i >= 61.84 &&
        i < 63.85 &&
        (Math.abs(t + 8) < 1.32 || Math.abs(t) < 0.86)) ||
      ([70, 78, 86].some((e) => Math.abs(e - i) < 1.33) &&
        t >= -14 &&
        t < -10.16)
    )
      return 0.32;
    if (i > 59.85 && i < 97.2 && t > -13.2 && t < 5.15) return -1;
    for (let [e, n, s] of Qe) {
      let [r, o] = vh(i, t, e, n, s);
      if (Math.abs(r) < 2.78 && o > -4.43 && o < 4.4) {
        if (deckLevel === "loft")
          return Math.abs(r) > 1.24 ||
            o < -2.84 ||
            (o > -0.47 && (r < -1.206 || r > -0.75 || o > 0.314)) ||
            (r > 0.779 && o < -0.654) ||
            (r < -0.978 && o < -1.75) ||
            (r < -1.205 && o < -1.165) ||
            o < -2.369 ||
            Math.hypot(r + 0.09, o + 2.397) < 0.367
            ? -1
            : 0.34 + mezzHeight;
        if (deckLevel === "stairs" || deckLevel === "landing")
          return o < -0.141 || o > 0.284 || r < -1.21 || r > 2.17
            ? -1
            : 0.34 +
                mezzHeight *
                  vi.clamp(
                    (stairFoot + 0.085 - r) / (flightLength + 0.17),
                    0,
                    1,
                  );
        if (
          Math.abs(r) > 2.17 ||
          o < -2.91 ||
          (o > 2.93 && o < 3.45 && (r < -1.155 || r > -0.643)) ||
          (o > 3.18 && o < 4.25 && Math.abs(r + 1.33) < 0.21) ||
          (o > -0.72 &&
            o < -0.23 &&
            !((r > -2.04 && r < -1.56) || (r > -0.79 && r < -0.31)))
        )
          return -1;
        if (o < -0.54) {
          if (Math.abs(r + 1.175) < 0.226) return -1;
          if (r < -1.175) {
            if (
              (o > -1.46 && r < -1.912) ||
              (o <= -1.46 && o > -2.215 && r > -1.836)
            )
              return -1;
            if (o < -2.26) return 0.43;
          } else if ((r > -0.22 && o < -0.84) || (r > -0.78 && o < -2.325))
            return -1;
        } else if (
          (r < -1.571 && o > -0.088 && o < 2.93) ||
          (r > -0.51 && o > 2.066) ||
          (r > 1.49 && o > 0.665 && o < 2.1) ||
          Math.hypot(r - 0.326, o - 1.568) < 0.51 ||
          (o < 0.643 && r > -0.196 && r < stairFoot) ||
          (r >= stairFoot && r < 1.702 && o > 0.284 && o < 0.643)
        )
          return -1;
        return 0.34;
      }
      if (Math.abs(r) < 2.52 && o >= 4.4 && o < 6)
        return r > -0.6 && r < 2 && o < 5.68 ? -1 : 0.29;
      if (Math.abs(r) < 1.3 && o >= 6 && o < 6.45) return 0.16;
    }
    for (let e = 0; e < 5; e++) {
      let [n, s] = vh(i, t, -75 + 5.4 * e, -6.1 - 1.35 * e, 0.25);
      if (
        Math.abs(n) < gh[e][2] / 2 + 0.37 &&
        Math.abs(s) < gh[e][3] / 2 + 0.39
      )
        return -1;
    }
    return (Math.abs(i) < 2.35 && Math.abs(t) < 1.3) ||
      Zf.some(([e, n]) => (e - i) ** 2 + (n - t) ** 2 < 0.23) ||
      Kf.some(([e, n]) => (e - i) ** 2 + (n - t) ** 2 < 0.11)
      ? -1
      : 0.045;
  }
  function stepCabin(i, t) {
    let e = le.x + i,
      n = le.z + t,
      s = deckLevel;
    if (ns >= 0) {
      let [o, a, l] = Qe[ns],
        [c, h] = vh(e, n, o, a, l),
        [u, d] = vh(le.x, le.z, o, a, l);
      if (
        (deckLevel === "ground" &&
          u >= stairFoot &&
          c < stairFoot &&
          h > -0.14 &&
          h < 0.284 &&
          (s = "stairs"),
        deckLevel === "stairs" && c >= stairFoot && (s = "ground"),
        deckLevel === "stairs" &&
          c <= stairTop &&
          u > stairTop &&
          (s = "landing"),
        deckLevel === "landing")
      ) {
        if (h < -0.141 || h > 0.284 || c < -1.21) return;
        c > stairTop && (s = "stairs"), c <= -0.75 && (s = "loft");
      }
      deckLevel === "loft" &&
        c > -0.75 &&
        u <= -0.75 &&
        h > -0.14 &&
        h < 0.284 &&
        (s = "landing");
    }
    let r = deckLevel;
    (deckLevel = s), Ks(e, n) < 0 ? (deckLevel = r) : ((le.x = e), (le.z = n));
  }
  function Dy() {
    Jt.clearRect(0, 0, 400, 104),
      Jt.save(),
      Jt.translate(180, 59),
      Jt.scale(2, 2),
      (Jt.fillStyle = "#73b2b5"),
      Jt.fillRect(60, -13, 37, 18),
      (Jt.fillStyle = "#7d8580"),
      Jt.fillRect(-78, -10, 25, 9),
      (Jt.strokeStyle = "#e2d7b4"),
      (Jt.lineWidth = 1.6),
      Jt.beginPath(),
      es.forEach((i) => Jt.lineTo(i.x, i.z)),
      Jt.stroke(),
      (Jt.fillStyle = "#f0c98e");
    for (let [i, t, e] of Qe)
      Jt.save(),
        Jt.translate(i, t),
        Jt.rotate(-e),
        Jt.fillRect(-2.7, -4, 5.4, 8),
        Jt.restore();
    Jt.translate(le.x, le.z),
      Jt.rotate(un),
      Jt.beginPath(),
      Jt.moveTo(0, -6),
      Jt.lineTo(4, 4),
      Jt.lineTo(0, 2),
      Jt.lineTo(-4, 4),
      Jt.closePath(),
      (Jt.strokeStyle = "#27362a"),
      Jt.stroke(),
      (Jt.fillStyle = "white"),
      Jt.fill(),
      Jt.restore();
  }
  function Fh() {
    Ny(), Se.rotation.set(tr, -un, 0, "YXZ"), Dy(), Qs(), (Xs = !1);
  }
  function Ai(i) {
    (ba = i), (od.textContent = i ? "Pause" : "Follow path");
  }
  function ad(i) {
    deckLevel = "ground";
    if (ns >= 0 && i >= 6 && i <= 11) {
      rr(i - 6, "living");
      return;
    }
    Ai(!1), (ri = i);
    let t = -53.45,
      e = 0.97,
      n = -42,
      s = -3.55;
    if (
      (i === 3 && ((t = -16), (e = -7), (n = -5), (s = -10)),
      i === 4 && ((t = -5), (e = -4), (n = 0), (s = 0)),
      i === 5 && ((t = 59), (e = -4), (n = 75), (s = -9)),
      i >= 6 && i <= 11)
    ) {
      let [r, o, a] = Qe[i - 6];
      (n = r - 0.9 * Math.cos(a)),
        (s = o + 0.9 * Math.sin(a)),
        (t = n + 8.15 * Math.sin(a)),
        (e = s + 8.15 * Math.cos(a));
    }
    if ((i === 12 && ((t = -61), (e = 0), (n = -65), (s = -9)), i >= 13)) {
      let r = Ah[i - 13];
      (t = r[0]), (e = r[2]), (n = r[3]), (s = r[5]);
    }
    if (Ks(t, e) < 0) {
      let r = es.reduce((o, a) =>
        Math.hypot(a.x - t, a.z - e) < Math.hypot(o.x - t, o.z - e) ? a : o,
      );
      (t = r.x), (e = r.z);
    }
    le.set(t, 1.63 + Ks(t, e), e),
      (un = Math.atan2(n - t, e - s)),
      (tr = i >= 13 ? -0.14 : i === 5 ? -0.08 : 0.025),
      Fh();
  }
  function Ia(i) {
    if (Ze) {
      Bh();
      Ai(false);
      ns = -1;
      document.body.classList.remove("indoors");
    }
    ($r.hidden = !0),
      (Ze = !0),
      (Fn.enabled = !1),
      document.body.classList.add("walking"),
      (tn("#toggle").textContent = "Orbit"),
      (Oh.textContent = matchMedia("(pointer:coarse)").matches
        ? "Use the stick to move \xB7 Drag to look"
        : "WASD to move \xB7 Drag to look \xB7 Shift to run"),
      (Se.near = 0.055),
      (Se.fov = innerWidth < innerHeight ? 83 : 69),
      (Se.far = 540),
      Se.updateProjectionMatrix(),
      (xn.fog.density = 0.006),
      (Le.selectedIndex = Ti.indexOf(i)),
      ad(i),
      (yh = performance.now()),
      cancelAnimationFrame(wa),
      (wa = requestAnimationFrame(va));
  }
  function Pa() {
    deckLevel = "ground";
    (Ze = !1),
      (ns = -1),
      document.body.classList.remove("indoors"),
      id.forEach(([i]) => (i.intensity = 0)),
      cancelAnimationFrame(wa),
      Bh(),
      Ai(!1),
      (Fn.enabled = !0),
      document.body.classList.remove("walking"),
      (Oh.textContent = Ly),
      (tn("#toggle").textContent = "Walk"),
      Rn(0);
  }
  function va(i) {
    if (!Ze) return;
    wa = requestAnimationFrame(va);
    let t = Math.min(0.12, (i - yh) / 1e3);
    yh = i;
    let e = (a) => (Zs.has(a) ? 1 : 0),
      n = e("KeyW") + e("ArrowUp") - e("KeyS") - e("ArrowDown") - Wr,
      s = e("KeyD") - e("KeyA") + Gr,
      r = e("ArrowRight") - e("ArrowLeft");
    if (((n || s || r) && Ai(!1), ba)) {
      Ws = Math.min(1, Ws + (t * 2.35) / Bf);
      let a = si.getPointAt(Ws),
        l = si.getPointAt(Math.min(1, Ws + 4 / Bf));
      if (((le.x = a.x), (le.z = a.z), (le.y = 1.675), Ws < 1)) {
        let c = Math.atan2(l.x - a.x, a.z - l.z) - un;
        (un += Math.atan2(Math.sin(c), Math.cos(c)) * Math.min(1, t * 3)),
          (tr *= 1 - t * 3);
      } else Ai(!1);
      Xs = !0;
    } else if (n || s || r) {
      un += r * t * 1.65;
      let a =
          (t *
            (ns >= 0 ? 0.47 : 1) *
            (Zs.has("ShiftLeft") || Zs.has("ShiftRight") ? 5 : 2.45)) /
          Math.max(1, Math.hypot(n, s)),
        l = a * (Math.sin(un) * n + Math.cos(un) * s),
        c = a * (-Math.cos(un) * n + Math.sin(un) * s);
      for (let h = 0; h < 4; h++) stepCabin(l / 4, 0), stepCabin(0, c / 4);
      Xs = !0;
    }
    let o = 1.63 + Ks(le.x, le.z);
    if ((deckLevel === "stairs" || deckLevel === "landing") && Xs) le.y = o;
    !ba &&
      Math.abs(o - le.y) > 0.002 &&
      ((le.y += (o - le.y) * Math.min(1, t * 11)), (Xs = !0)),
      (Xs || (le.x > 40 && i - (va.water || 0) > 60)) && ((va.water = i), Fh());
  }
  od.onclick = () => {
    if (ba) {
      Ai(!1);
      return;
    }
    let i = es.reduce(
      (t, e, n) =>
        le.distanceToSquared(e) < le.distanceToSquared(es[t]) ? n : t,
      0,
    );
    (Ws = i >= 248 ? 0 : i / 250), Ai(!0);
  };
  tn("#toggle").onclick = () =>
    Ze ? orbit(Ti.indexOf(ri)) : Ia(ri < 2 ? 2 : ri);
  Le.onchange = () => {
    if (Ze && Le.selectedIndex < 2) {
      let i = Le.selectedIndex;
      Pa(), Rn(i);
    } else Rn(Le.selectedIndex);
    Le.blur();
  };
  for (let i of ["prev", "next"])
    tn("#" + i).onclick = () => {
      let t = Le.selectedIndex + (i === "prev" ? -1 : 1);
      Ze && (t = t < 2 ? Ti.length - 1 : t >= Ti.length ? 2 : t), Rn(t);
    };
  addEventListener("keydown", (i) => {
    if (
      !(
        !Ze ||
        document.querySelector("dialog[open]") ||
        i.target.tagName === "SELECT" ||
        i.ctrlKey ||
        i.metaKey ||
        i.altKey
      )
    ) {
      if (i.code === "Escape" && !i.defaultPrevented) {
        Pa();
        return;
      }
      i.code.startsWith("Arrow") && i.preventDefault(), Zs.add(i.code);
    }
  });
  addEventListener("keyup", (i) => Zs.delete(i.code));
  function Bh() {
    Zs.clear(),
      (wi = Hr = null),
      (Gr = Wr = 0),
      (ii.firstElementChild.style.transform = "");
  }
  addEventListener("blur", Bh);
  He.domElement.addEventListener("pointerdown", (i) => {
    !Ze ||
      wi ||
      (Ai(!1),
      He.domElement.setPointerCapture(i.pointerId),
      (wi = [i.pointerId, i.clientX, i.clientY]));
  });
  He.domElement.addEventListener("pointermove", (i) => {
    !Ze ||
      wi?.[0] !== i.pointerId ||
      ((un -= (i.clientX - wi[1]) * 0.004),
      (tr = vi.clamp(tr + (i.clientY - wi[2]) * 0.004, -1.23, 1.25)),
      (wi = [i.pointerId, i.clientX, i.clientY]),
      (Xs = !0));
  });
  He.domElement.onlostpointercapture = () => (wi = null);
  ii.onpointerdown = (i) => {
    (Hr = i.pointerId), ii.setPointerCapture(Hr), ii.onpointermove(i);
  };
  ii.onpointermove = (i) => {
    if (Hr !== i.pointerId) return;
    let t = ii.getBoundingClientRect(),
      e = i.clientX - t.left - t.width / 2,
      n = i.clientY - t.top - t.height / 2,
      s = Math.max(t.width * 0.32, Math.hypot(e, n));
    (Gr = e / s),
      (Wr = n / s),
      (ii.firstElementChild.style.transform =
        "translate(" + Gr * 30 + "px," + Wr * 30 + "px)");
  };
  ii.onlostpointercapture = () => {
    (Hr = null), (Gr = Wr = 0), (ii.firstElementChild.style.transform = "");
  };
  var Ma = tn("#room"),
    ns = -1;
  function Uy() {
    for (let i = 0; i < Qe.length; i++) {
      let [t, e, n] = Qe[i],
        [s, r] = vh(le.x, le.z, t, e, n);
      if (Math.abs(s) < 2.53 && r > -3.2 && r < 4.2) return [i, s, r];
    }
    return [-1, 0, 0];
  }
  function ld() {
    let i = 0,
      t = 1 / 0;
    return (
      Qe.forEach(([e, n], s) => {
        let r = (e - le.x) ** 2 + (n - le.z) ** 2;
        r < t && ((t = r), (i = s));
      }),
      i
    );
  }
  function Ny() {
    let [i, t, e] = Uy(),
      n = i < 0 ? ld() : i;
    i !== ns &&
      (i >= 0
        ? (Se.fov = innerWidth < innerHeight ? 91 : 76)
        : (Se.fov = innerWidth < innerHeight ? 83 : 69),
      Se.updateProjectionMatrix(),
      (ns = i),
      document.body.classList.toggle("indoors", i >= 0)),
      (tn("#inside").textContent = "Enter P" + (n + 1)),
      i >= 0 &&
        ((Le.selectedIndex = Ti.indexOf(i + 6)),
        (ri = i + 6),
        (Ma.value =
          deckLevel === "loft"
            ? e > -0.28
              ? "down"
              : Math.cos(un + Qe[i][2]) < -0.5
                ? "overlook"
                : "loft"
            : deckLevel !== "ground" || (t >= stairFoot && e < 0.4)
              ? "stairs"
              : e > 3.18
                ? "porch"
                : e > -0.45
                  ? t > -0.98 && Math.sin(un + Qe[i][2]) < -0.69
                    ? "kitchen"
                    : "living"
                  : t < -1.18
                    ? "bath"
                    : "bed"));
    let [s, r, o] = Qe[n];
    for (let [a, l, c, h, f] of id)
      a.position.set(
        s + l * Math.cos(o) + c * Math.sin(o),
        h + 0.34,
        r - l * Math.sin(o) + c * Math.cos(o),
      ),
        (a.intensity = Ze && Math.hypot(s - le.x, r - le.z) < 10 ? f : 0);
  }
  function rr(i, t) {
    Ze || Ia(i + 6),
      Bh(),
      Ai(!1),
      (ri = i + 6),
      (Le.selectedIndex = Ti.indexOf(ri));
    let [e, n, s] = Qe[i];
    deckLevel = ["loft", "down", "overlook"].includes(t) ? "loft" : "ground";
    let [r, o, a, l] = {
      stairs: [1.966, 0.07, -Math.PI / 2, 0.323],
      loft: [-0.929, -0.47, 0.513, -0.134],
      overlook: [0.389, -1.997, Math.PI, -0.244],
      down: [-1.025, 0.07, Math.PI / 2, -0.69],
      kitchen: [-0.77, 2.57, -1.035, -0.28],
      living: [-0.9, 2.77, 0.47, 0.044],
      bed: [-0.52, -0.72, 0.79, -0.35],
      bath: [-1.72, -0.544, -0.135, -0.39],
      porch: [-0.9, 3.98, 0, -0.08],
      out: [-0.91, 6.85, Math.PI, -0.09],
    }[t];
    le.set(
      e + r * Math.cos(s) + o * Math.sin(s),
      1.63 +
        Ks(
          e + r * Math.cos(s) + o * Math.sin(s),
          n - r * Math.sin(s) + o * Math.cos(s),
        ),
      n - r * Math.sin(s) + o * Math.cos(s),
    ),
      (un = a - s),
      (tr = l),
      Fh();
  }
  Ma.onchange = () => {
    rr(ns, Ma.value), Ma.blur();
  };
  tn("#inside").onclick = () => rr(ld(), "living");
  tn("#outside").onclick = () => rr(ns, "out");
  // Preserve highlights in a linear buffer, then add short-range screen-space contact shadows.
  const screenSize = new Q(),
    screenScene = new ti(),
    quadCamera = new Vo(-1, 1, 1, -1, 0, 1);
  const linearTarget =
    He.getContext().getExtension("EXT_color_buffer_float") &&
    He.getContext().getExtension("OES_texture_float_linear");
  const buffer = linearTarget
    ? new Tn(1, 1, { type: Or, depthTexture: new Go(1, 1) })
    : null;
  const focusParams = { value: new I() },
    pixel = { value: new Q() };
  if (buffer) {
    const film = new $e({
      depthTest: false,
      depthWrite: false,
      uniforms: {
        picture: { value: buffer.texture },
        depth: { value: buffer.depthTexture },
        lens: focusParams,
        pixel,
        interior: { value: 0 },
      },
      vertexShader: `varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `
    varying vec2 coord;
    uniform sampler2D picture,depth;
    uniform vec3 lens;
    uniform vec2 pixel;
    uniform float interior;
    vec3 positionAt(vec2 uv){
      float z=lens.x*lens.y/(lens.y+(lens.x-lens.y)*texture2D(depth,uv).r);
      return vec3((uv*2.-1.)*z*lens.z*vec2(pixel.y/pixel.x,1.),-z);
    }
    void main(){
      vec3 p=positionAt(coord),norm=normalize(cross(dFdx(p),dFdy(p)));
      vec3 color=texture2D(picture,coord).rgb;
      float farFade=1.-smoothstep(20.,44.,-p.z);
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float occ=0.;
      if(farFade>0. && -p.z>.05) {
        float rad=mix(.82,.43,interior);
        float px=clamp(rad/(-p.z*lens.z*2.*pixel.y),4.,52.);
        float ang=noise*2.39;
        vec2 d=vec2(cos(ang),sin(ang));
        for(int i=0;i<${compact ? 8 : 14};i++){
          float r=(float(i)+1.)/${compact ? "8." : "14."};
          vec3 ray=positionAt(coord+pixel*d*(1.6+px*r*r))-p;
          float len=length(ray)+.0001;
          occ+=max(0.,dot(norm,ray)/len-.095-.0025/len)*(1.-smoothstep(.0,rad,len));
          d=mat2(-.73737,.67549,-.67549,-.73737)*d;
        }
        occ=clamp(occ*(2.45/${compact ? "8." : "14."}),0.,.55)*farFade;
      }
      vec3 blur=vec3(0.);
      for(int i=0;i<6;i++){
        float a=float(i)*1.047;
        vec3 nearColor=texture2D(picture,coord+pixel*vec2(cos(a),sin(a))*6.).rgb;
        blur+=max(vec3(0.),min(nearColor,vec3(4.))-.88);
      }
      color=color*(1.-occ)+.013*blur;
      float v=length(coord-.5);
      color*=vec3(1.055,1.016,.972)*(1.08-.32*v*v);
      color=color*(1.34*color+.53)/(color*(1.24*color+.76)+.52);
      color=pow(max(color,vec3(0.)),vec3(1.049));
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(noise-.5)*.009;
    }`,
    });
    const plane = new we(new _i(2, 2), film);
    plane.frustumCulled = false;
    screenScene.add(plane);
  }
  function composite() {
    if (!buffer) {
      He.render(xn, Se);
      return;
    }
    He.getDrawingBufferSize(screenSize);
    if (buffer.width !== screenSize.x || buffer.height !== screenSize.y)
      buffer.setSize(screenSize.x, screenSize.y);
    pixel.value.set(1 / screenSize.x, 1 / screenSize.y);
    focusParams.value.set(Se.near, Se.far, 1 / Se.projectionMatrix.elements[5]);
    screenScene.children[0].material.uniforms.interior.value = ns >= 0 ? 1 : 0;
    He.setRenderTarget(buffer);
    He.render(xn, Se);
    He.setRenderTarget(null);
    He.render(screenScene, quadCamera);
  }

  function orbit(index = 0) {
    if (Ze) Pa();
    Rn(index);
  }
  function close() {
    if (Ze) Pa();
    Bh();
    $r.hidden = false;
    Fn.enabled = false;
  }
  function show(index = 2, mode = "walk", room = "living") {
    $r.hidden = true;
    Fn.enabled = true;
    if (mode === "orbit") {
      orbit(index);
      return;
    }
    if (mode === "cabin") {
      const cabin = Math.min(5, Math.max(0, Ti[index] - 6));
      rr(cabin, room);
    } else {
      Ia(Ti[index]);
      if (mode === "guide") od.click();
    }
  }
  const gl = He.getContext(),
    rendererInfo = gl.getExtension("WEBGL_debug_renderer_info");
  const cpuFallback =
    rendererInfo &&
    /SwiftShader|llvmpipe/i.test(
      gl.getParameter(rendererInfo.UNMASKED_RENDERER_WEBGL),
    );
  if (cpuFallback) {
    He.setPixelRatio(Math.min(1, 1100 / innerWidth));
    Ii.shadow.mapSize.setScalar(1024);
  }
  const tick = setInterval(
    () => {
      if (
        !cpuFallback &&
        !document.hidden &&
        $r.hidden &&
        !reduce.matches &&
        ns < 0 &&
        Se.position.y < 10 &&
        !ba &&
        !Zs.size &&
        Hr == null &&
        wi == null &&
        !document.querySelector("dialog[open]")
      )
        Qs();
    },
    compact ? 105 : 67,
  );
  He.domElement.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    events.lost();
  });
  const ready = Promise.all(loads);
  return {
    ready,
    show,
    close,
    stop: () => {
      Ai(false);
      Bh();
    },
    state: () => ({
      index: Le.selectedIndex,
      room: Ma.value,
      indoors: ns >= 0,
      walking: Ze,
      cabin: ld(),
      guide: ba,
      x: le.x,
      z: le.z,
    }),
    project: (x, y, z) => new I(x, y, z).project(Se),
    cabins: Qe,
  };
}
