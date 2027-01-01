import * as T from "three";
export function studio(canvas) {
  const render = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(29, 1, 0.1, 60);
  cam.position.z = 12;
  const group = new T.Group();
  scene.add(group);
  function texture(w, h, paint) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    paint(c.getContext("2d"));
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  }
  const env = texture(1024, 512, (c) => {
    c.fillStyle = "#1c2029";
    c.fillRect(0, 0, 1024, 512);
    for (const [x, w] of [
      [14, 85],
      [141, 16],
      [300, 180],
      [566, 44],
      [813, 151],
    ]) {
      c.fillStyle = "#fff";
      c.fillRect(x, 60, w, 315);
    }
    c.fillStyle = "#a3c2d8";
    c.fillRect(0, 430, 1024, 70);
  });
  env.mapping = T.EquirectangularReflectionMapping;
  scene.environment = env;
  const light = new T.DirectionalLight(0xe8f2ff, 2.3);
  light.position.set(-4, 5, 5);
  scene.add(light, new T.HemisphereLight(0xffffff, 0xe5dcff, 1.25));
  const metal = (color, m = 0.8, r = 0.24) =>
    new T.MeshStandardMaterial({ color, metalness: m, roughness: r });
  const titanium = metal(0x84a8b2),
    black = metal(0x101014, 0.45),
    silver = metal(0xededf2, 0.96, 0.13);
  const shell = metal(0x4e6877, 0.49, 0.39);
  function mesh(g, geo, mat, x, y, z) {
    const a = new T.Mesh(geo, mat);
    g.add(a);
    a.position.set(x, y, z);
    return a;
  }
  function box(g, w, h, d, r, mat, x, y, z, b = 0.018) {
    const s = new T.Shape(),
      a = w / 2 - b,
      v = h / 2 - b;
    s.moveTo(-a + r, -v);
    s.lineTo(a - r, -v);
    s.quadraticCurveTo(a, -v, a, -v + r);
    s.lineTo(a, v - r);
    s.quadraticCurveTo(a, v, a - r, v);
    s.lineTo(-a + r, v);
    s.quadraticCurveTo(-a, v, -a, v - r);
    s.lineTo(-a, -v + r);
    s.quadraticCurveTo(-a, -v, -a + r, -v);
    const geo = new T.ExtrudeGeometry(s, {
      depth: d,
      bevelSegments: 4,
      bevelThickness: b,
      bevelSize: b,
    });
    geo.center();
    return mesh(g, geo, mat, x, y, z);
  }
  function disc(g, x, y, z, r, h, m) {
    mesh(g, new T.CylinderGeometry(r, r, h, 64), m, x, y, z).rotation.x =
      Math.PI / 2;
  }
  const screen = texture(512, 1100, (c) => {
    c.fillStyle = "#150c10";
    c.fillRect(0, 0, 512, 1100);
    for (let i = 0; i < 6; i++) {
      c.save();
      c.translate(230, 170 + i * 195);
      c.rotate(-0.6);
      const fill = c.createLinearGradient(0, -170, 0, 150);
      ["#e8fffa", "#99dfcb", "#306680", "#111c33", "#04070c"].forEach((v, j) =>
        fill.addColorStop([0, 0.06, 0.22, 0.68, 1][j], v),
      );
      c.fillStyle = fill;
      c.beginPath();
      c.ellipse(0, 0, 550, 170, 0, 0, 7);
      c.fill();
      c.restore();
    }
    c.fillStyle = "black";
    c.beginPath();
    c.roundRect(186, 20, 140, 39, 22);
    c.fill();
  });
  const phone = new T.Group();
  box(phone, 2, 4.18, 0.25, 0.31, titanium, 0, 0, 0, 0.04);
  box(phone, 1.94, 4.12, 0.018, 0.29, shell, 0, 0, 0.16);
  box(phone, 1.94, 4.12, 0.016, 0.29, black, 0, 0, -0.16);
  const display = box(
    phone,
    1.85,
    4.03,
    0.003,
    0.26,
    new T.MeshBasicMaterial({ map: screen }),
    0,
    0,
    -0.19,
    0.001,
  );
  const uv = display.geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, 0.5 - uv.getX(i) / 1.85, 0.5 + uv.getY(i) / 4.03);
  box(phone, 1.88, 1.44, 0.095, 0.265, titanium, 0, 1.29, 0.215, 0.04);
  for (const [x, y] of [
    [-0.56, 1.61],
    [-0.56, 0.96],
    [0.01, 1.29],
  ]) {
    for (const [z, r, m] of [
      [0.31, 0.318, silver],
      [0.334, 0.305, titanium],
      [0.353, 0.28, black],
      [0.362, 0.239, metal(0x27252b)],
      [0.37, 0.192, black],
      [0.38, 0.128, metal(0x151632, 0.67, 0.1)],
      [0.39, 0.078, metal(0x040614)],
    ])
      disc(phone, x, y, z, r, 0.028, m);
    disc(phone, x - 0.045, y + 0.043, 0.408, 0.025, 0.005, metal(0x96b4fd));
  }
  disc(phone, 0.65, 1.69, 0.312, 0.112, 0.02, metal(0xffe6bc, 0.1));
  disc(phone, 0.65, 0.9, 0.31, 0.115, 0.02, black);
  disc(phone, 0.65, 1.27, 0.31, 0.027, 0.02, black);
  for (const y of [0.42, 1])
    box(phone, 0.045, 0.45, 0.1, 0.02, titanium, -1, y, 0, 0.01);
  box(phone, 0.045, 0.69, 0.1, 0.02, titanium, 1, 0.32, 0, 0.01);
  for (const x of [-0.08, 0.08])
    box(
      phone,
      0.105,
      0.44,
      0.008,
      0.012,
      titanium,
      x,
      -0.33,
      0.19,
      0.002,
    ).rotation.z = -0.45;
  const other = phone.clone();
  const phones = new T.Group();
  phones.add(phone, other);
  const graphite = metal(0x303840, 0.74, 0.28),
    rubber = metal(0x12161b, 0.12, 0.62),
    rim = metal(0x89999e, 0.91, 0.22);
  const mint = new T.MeshBasicMaterial({ color: 0xa4ddcc });
  function oval(g, m, x, y, z, w, h, d) {
    const obj = mesh(g, new T.SphereGeometry(1, 48, 32), m, x, y, z);
    obj.scale.set(w, h, d);
    return obj;
  }
  const cans = new T.Group();
  for (const [radius, tube, mat] of [
    [1.81, 0.15, graphite],
    [1.63, 0.11, rubber],
    [1.95, 0.022, rim],
  ]) {
    const band = mesh(
      cans,
      new T.TorusGeometry(radius, tube, 24, 96, Math.PI + 0.36),
      mat,
      0,
      0.44,
      0,
    );
    band.rotation.z = -0.18;
    band.scale.z = 2.3;
  }
  for (const side of [-1, 1]) {
    const cup = new T.Group();
    cup.position.set(1.52 * side, -0.94, 0);
    cup.rotation.y = (side * Math.PI) / 2;
    cup.rotation.x = 0.32 * side;
    cans.add(cup);
    const cushion = mesh(
      cup,
      new T.TorusGeometry(0.705, 0.255, 36, 80),
      rubber,
      0,
      0,
      -0.39,
    );
    cushion.scale.y = 1.23;
    oval(cup, rubber, 0, 0, -0.14, 0.96, 1.16, 0.19);
    oval(cup, graphite, 0, 0, 0.015, 1, 1.2, 0.32);
    oval(cup, rim, 0, 0, 0.14, 0.96, 1.15, 0.27);
    oval(cup, graphite, 0, 0, 0.18, 0.945, 1.13, 0.265);
    oval(cup, black, 0, 0, 0.32, 0.76, 0.91, 0.18);
    for (const x of [-0.065, 0.065])
      box(cup, 0.07, 0.3, 0.01, 0.015, rim, x, 0, 0.5, 0.004).rotation.z =
        -0.45;
    box(cup, 0.32, 0.64, 0.18, 0.08, rim, 0, 1.19, 0.02);
    box(cup, 0.405, 0.35, 0.23, 0.06, graphite, 0, 1.41, 0.02);
    disc(cup, 0.11, -0.75, 0.435, 0.028, 0.01, mint);
  }
  const laptop = new T.Group(),
    lid = new T.Group();
  laptop.add(lid);
  lid.position.set(0, -0.96, -1.45);
  const base = box(laptop, 4.6, 3, 0.12, 0.12, rim, 0, -1, 0);
  base.rotation.x = -Math.PI / 2;
  for (let j = 0; j < 6; j++)
    for (let k = 0; k < 15; k++)
      box(
        laptop,
        0.248,
        0.21,
        0.03,
        0.025,
        black,
        (k - 7) * 0.28,
        -0.91,
        -1.19 + j * 0.238,
        0.006,
      ).rotation.x = -Math.PI / 2;
  box(
    laptop,
    1.59,
    0.95,
    0.012,
    0.06,
    graphite,
    0,
    -0.91,
    0.8,
    0.005,
  ).rotation.x = -Math.PI / 2;
  box(lid, 4.6, 2.91, 0.095, 0.12, graphite, 0, 1.455, 0);
  const lcd = mesh(
    lid,
    new T.PlaneGeometry(4.4, 2.66),
    new T.MeshBasicMaterial({ map: screen }),
    0,
    1.49,
    0.075,
  );
  const pad = new T.Group();
  box(pad, 3.86, 1.75, 0.48, 0.78, graphite, 0, 0.19, 0, 0.2);
  for (const side of [-1, 1]) {
    oval(pad, graphite, side * 1.66, -0.31, 0, 0.68, 1.52, 0.56).rotation.z =
      side * 0.32;
    for (const [r, z, m] of [
      [0.42, 0.47, black],
      [0.32, 0.59, rim],
      [0.3, 0.66, rubber],
    ])
      disc(pad, 0.79 * side, -0.27, z, r, 0.11, m);
    box(pad, 0.86, 0.25, 0.35, 0.08, black, side * 1.34, 1.07, 0);
  }
  for (const a of [0, 1, 2, 3])
    disc(
      pad,
      1.43 + 0.32 * Math.cos((a * Math.PI) / 2),
      0.51 + 0.32 * Math.sin((a * Math.PI) / 2),
      0.515,
      0.13,
      0.15,
      a === 0 ? mint : black,
    );
  for (const a of [0, 1])
    box(pad, 0.21, 0.81, 0.18, 0.045, rubber, -1.36, 0.46, 0.51).rotation.z =
      (a * Math.PI) / 2;
  box(pad, 1.34, 0.66, 0.09, 0.13, black, 0, 0.67, 0.47);
  box(pad, 1.13, 0.028, 0.018, 0.008, mint, 0, 0.32, 0.52, 0.005);
  const buds = new T.Group(),
    cap = new T.Group(),
    white = metal(0xe6edf1, 0.27, 0.22);
  buds.add(cap);
  cap.position.set(0, -0.24, -0.65);
  box(buds, 3.12, 1.67, 0.98, 0.56, white, 0, -1.09, 0, 0.24);
  box(cap, 3.12, 0.91, 0.98, 0.37, white, 0, 0.63, 0.65, 0.24);
  disc(buds, 0, -0.81, 0.742, 0.046, 0.02, graphite);
  const pair = new T.Group();
  buds.add(pair);
  for (const side of [-1, 1]) {
    oval(pair, white, 0.82 * side, 0.34, 0, 0.575, 0.55, 0.55);
    oval(pair, rubber, 0.59 * side, 0.39, 0.47, 0.24, 0.13, 0.12);
    box(
      pair,
      0.38,
      1.38,
      0.18,
      0.17,
      white,
      side * 0.99,
      -0.25,
      0.16,
      0.09,
    ).rotation.z = side * 0.16;
  }
  const watch = new T.Group();
  box(watch, 1.56, 5, 0.12, 0.35, rubber, 0, 0, -0.15);
  box(watch, 2.53, 2.89, 0.42, 0.62, rim, 0, 0, 0, 0.11);
  box(watch, 2.48, 2.84, 0.09, 0.62, black, 0, 0, 0.32, 0.045);
  for (let i = 0; i < 3; i++)
    mesh(
      watch,
      new T.TorusGeometry(0.89 - i * 0.21, 0.084, 12, 64, 5.1 - i * 0.75),
      new T.MeshBasicMaterial({ color: [0x88eebb, 0x68adff, 0xffab76][i] }),
      0,
      0,
      0.44,
    ).rotation.z = 1.57;
  disc(watch, 1.31, 0.48, 0, 0.196, 0.31, rim);
  const models = [cans, phones, laptop, pad, buds, watch];
  group.add(...models);
  function draw(
    angle = 0,
    pitch = 0,
    t = 0,
    zoom = 1,
    index = 0,
    progress = 1,
  ) {
    models.forEach((m, i) => (m.visible = i === index));
    group.position.y = Math.sin(t) * 0.083;
    group.rotation.set(
      [0.09, 0, 0.32, 0.14, 0.18, 0.1][index] + pitch,
      [-0.73, 0, -0.38, -0.32, -0.28, -0.4][index] + angle,
      [-0.23, 0, -0.07, -0.16, -0.08, -0.2][index],
    );
    lid.rotation.x = 1.46 - progress * 1.76;
    cap.rotation.x = -progress * 1.89;
    pair.position.y = 1.13 * progress - 0.42;
    phone.position.set(-0.76, -0.14, 0.88);
    phone.rotation.set(0.14, -0.46, -0.21);
    other.position.set(1.04, 0.17 + 0.12 * Math.cos(t), -0.79);
    other.rotation.set(-0.12, Math.PI + 0.42, -0.21);
    cam.zoom = zoom;
    cam.updateProjectionMatrix();
    render.render(scene, cam);
  }
  function resize(w, h) {
    render.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }
  function dispose() {
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    screen.dispose();
    env.dispose();
    render.dispose();
  }
  return { draw, resize, dispose };
}
