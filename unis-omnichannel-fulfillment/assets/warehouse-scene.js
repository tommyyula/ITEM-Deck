/* The two-building cutaway uses the twin warehouse's measured plan and lane positions. */
window.WarehouseScene = (() => {
  'use strict';

  const ground = -1.25;
  // Optional radial fade: geometry dissolves into the white page away from a focus point.
  const vanishGLSL = `uniform vec4 uFocus; uniform vec2 uStretch;
    float vanish(vec3 p) { return uFocus.w > 0. ? smoothstep(uFocus.z, uFocus.w, length((p.xz - uFocus.xy) * uStretch)) : 0.; }`;
  const focusUniforms = (T, focus) => ({
    uFocus: { value: focus ? new T.Vector4(...focus.center, ...focus.radius) : new T.Vector4(0, 0, 0, 0) }, // Vector4() defaults w to 1, which would fade everything
    uStretch: { value: new T.Vector2(...(focus ? focus.stretch : [1, 1])) }
  });
  const boxVertex = `
    attribute vec3 aPosition, aSize, aFinish;
    varying vec3 vBox, vNormal, vSize, vWorld, vFinish;
    void main() {
      vec3 world = aPosition + position * aSize;
      vBox = position;
      vNormal = normal;
      vSize = aSize;
      vWorld = world;
      vFinish = aFinish;
      gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
    }`;
  const boxFragment = `
    ${vanishGLSL}
    varying vec3 vBox, vNormal, vSize, vWorld, vFinish;
    void main() {
      vec3 q = (vBox + vec3(.5, 0., .5)) * vSize;
      vec3 side = min(q, vSize - q);
      float edge = abs(vNormal.y) > .5 ? min(side.x, side.z) :
        (abs(vNormal.x) > .5 ? min(side.y, side.z) : min(side.x, side.y));
      float pixel = fwidth(edge) + .00001;
      float retain = clamp(min(vSize.x, vSize.z) / pixel - 1., 0., 1.);
      float line = (1. - smoothstep(.12, 1.18, edge / pixel)) * vFinish.y * retain;
      float face = max(0., dot(vNormal, normalize(vec3(-.38, .82, .57))));
      float tone = vFinish.x - vFinish.z * (1. - face);
      float fade = smoothstep(620., 1450., length(vWorld - cameraPosition)) * .55;
      gl_FragColor = vec4(vec3(mix(mix(tone, .53, line), 1., max(fade, vanish(vWorld)))), 1.);
    }`;

  function boxLayer(T, scene, boxes, focus) {
    const primitive = new T.BoxGeometry(1, 1, 1).translate(0, .5, 0);
    const geometry = new T.InstancedBufferGeometry();
    geometry.index = primitive.index;
    geometry.setAttribute('position', primitive.attributes.position);
    geometry.setAttribute('normal', primitive.attributes.normal);
    ['aPosition', 'aSize', 'aFinish'].forEach((key, index) => {
      const start = index * 3;
      const data = new Float32Array(boxes.length * 3);
      boxes.forEach((box, i) => data.set(box.slice(start, start + 3), i * 3));
      geometry.setAttribute(key, new T.InstancedBufferAttribute(data, 3));
    });
    geometry.instanceCount = boxes.length;
    const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
      uniforms: focusUniforms(T, focus), vertexShader: boxVertex, fragmentShader: boxFragment
    }));
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  function buildParcel(T) {
    const scene = new T.Scene();
    scene.background = new T.Color(0xffffff);
    const fill = new T.HemisphereLight(0xffffff, 0xe5e5e5, 2.2);
    const key = new T.DirectionalLight(0xffffff, 2.35);
    key.position.set(-3.5, 7, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -4.8, right: 4.8, top: 4, bottom: -4, near: .5, far: 15 });
    key.shadow.camera.updateProjectionMatrix();
    key.shadow.normalBias = .025;
    key.shadow.bias = -.00015;
    scene.add(fill, key);

    const paint = (color, roughness = .78, metalness = 0) =>
      new T.MeshStandardMaterial({ color, roughness, metalness });
    const steel = paint(0x777777, .50, .23);
    const zinc = paint(0xb4b4b4, .36, .30);
    const rubber = paint(0x535353);
    const mill = paint(0xc5c5c5);
    const plywood = paint(0xdfdfdf);
    const woodEdge = paint(0xa6a6a6);
    const kraft = paint(0xc5c5c5);
    const kraftLight = paint(0xd5d5d5);
    const fold = paint(0x999999);
    const tape = paint(0xe1e1e1, .33);
    const paper = paint(0xf7f7f7);
    const productCarton = paint(0x9d9d9d);
    const safety = paint(0xb8b8b8);
    const cube = new T.BoxGeometry(1, 1, 1);
    const roller = new T.CylinderGeometry(1, 1, 1, 14);
    const sphere = new T.SphereGeometry(1, 20, 14);

    function mesh(geometry, material, x, y, z, w, h, d, parent, shadow) {
      const part = new T.Mesh(geometry, material);
      part.position.set(x, y, z);
      part.scale.set(w, h, d);
      part.castShadow = shadow;
      part.receiveShadow = true;
      parent.add(part);
      return part;
    }
    const box = (material, x, y, z, w, h, d, parent = scene, shadow = true) =>
      mesh(cube, material, x, y + h / 2, z, w, h, d, parent, shadow);

    const floor = new T.Mesh(new T.PlaneGeometry(12, 8), new T.ShaderMaterial({
      transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 vUv;
        void main(){float feather=1.-smoothstep(.24,.66,length((vUv-.5)*1.35));
        gl_FragColor=vec4(vec3(.87),feather*.32);}`
    }));
    const shadow = new T.Mesh(new T.PlaneGeometry(12, 8), new T.ShadowMaterial({ opacity: .16, depthWrite: false }));
    for (const ground of [floor, shadow]) ground.rotation.x = -Math.PI / 2;
    floor.position.y = -.009;
    floor.renderOrder = -2;
    shadow.position.y = -.005;
    shadow.receiveShadow = true;
    shadow.renderOrder = -1;
    scene.add(floor, shadow);

    function graphic(width, height, draw) {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      draw(canvas.getContext('2d'));
      const map = new T.CanvasTexture(canvas);
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 4;
      return new T.MeshBasicMaterial({ map });
    }
    const barcode = (context, x, y, width, height) => {
      context.fillStyle = '#454545';
      for (let i = 0; i < 24; i++) context.fillRect(x + i * width / 24, y, (i % 3 + 1) * width / 84, height);
    };
    const label = graphic(160, 104, context => {
      context.fillStyle = '#fafafa';
      context.fillRect(0, 0, 160, 104);
      context.fillStyle = '#454545';
      context.font = 'bold 14px sans-serif';
      context.fillText('PARCEL', 10, 23);
      barcode(context, 10, 48, 139, 35);
    });
    const orderCard = graphic(256, 144, context => {
      context.fillStyle = '#fafafa';
      context.fillRect(0, 0, 256, 144);
      context.fillStyle = '#dedede';
      context.fillRect(0, 0, 256, 44);
      context.fillStyle = '#454545';
      context.font = 'bold 23px sans-serif';
      context.fillText('SERVICE LEVEL', 15, 31);
      context.font = 'bold 35px sans-serif';
      context.fillText('2-DAY', 15, 100);
    });
    const display = graphic(400, 240, context => {
      context.fillStyle = '#f5f5f5';
      context.fillRect(0, 0, 400, 240);
      context.fillStyle = '#5f5f5f';
      context.fillRect(0, 0, 400, 36);
      context.fillStyle = '#fff';
      context.font = 'bold 16px sans-serif';
      context.fillText('PARCEL ORDER', 19, 24);
      for (const [i, title] of ['SERVICE LEVEL', '2-DAYS STANDARD', 'CARRIER ASSIGNED'].entries()) {
        const y = 53 + i * 52;
        context.fillStyle = i === 2 ? '#e6e6e6' : '#fff';
        context.fillRect(16, y, 368, 43);
        context.fillStyle = '#424242';
        context.font = '600 15px sans-serif';
        context.fillText(title, 31, y + 26);
        context.fillRect(245, y + 17, 105 - i * 17, 4);
      }
    });
    const sheet = (material, x, y, z, w, h, parent = scene) => {
      const decal = new T.Mesh(new T.PlaneGeometry(w, h), material);
      decal.position.set(x, y, z);
      parent.add(decal);
      return decal;
    };

    function carton(x, y, z, w, h, d, material = kraft, parent = scene) {
      box(material, x, y, z, w, h, d, parent);
      box(material === productCarton ? paper : tape, x, y + h, z, material === productCarton ? w : .052, .003, d, parent, false);
      if (material === productCarton) {
        box(paper, x - w * .24, y + h * .22, z + d / 2, w * .24, h * .18, .002, parent, false);
      }
    }

    // The main bench follows the reference: a wood top, under-bench stock and a slotted supply rail.
    const worktop = .96;
    box(woodEdge, 0, .89, 0, 3.58, .045, 1.19);
    box(plywood, 0, .935, 0, 3.62, .025, 1.21);
    box(steel, 0, .19, -.055, 3.48, .045, .99);
    for (const x of [-1.72, -.49, .62, 1.72]) {
      for (const z of [-.51, .52]) box(steel, x, .027, z, .048, .863, .047);
    }
    for (const z of [-.52, .53]) box(steel, 0, .81, z, 3.49, .065, .045);
    for (const [x, material, w] of [[-1.23,paper,.61],[-.57,mill,.58],[.29,steel,.44],[.85,paper,.49]]) {
      box(material, x, .234, .08, w, .33, .67);
      box(rubber, x, .49, .418, w * .23, .025, .012);
    }

    for (const x of [-1.73, 1.72]) box(steel, x, .94, -.51, .053, 1.02, .053);
    box(steel, 0, 1.82, -.49, 3.48, .060, .065);
    box(steel, 0, 1.52, -.51, 3.31, .038, .36);
    box(zinc, 0, 1.795, -.428, 3.40, .022, .034);
    for (const x of [-1.63, -1.06, -.51, .07, .64, 1.19, 1.62]) {
      box(steel, x, 1.56, -.52, .026, .29, .33);
    }
    for (const x of [-1.39, -.82, .34, 1.405]) {
      box(x === .34 ? productCarton : steel, x, 1.57, -.53, .40, .10, .27);
      box(paper, x, 1.673, -.49, .23, .025, .18, scene, false);
    }
    const orderSlip = sheet(orderCard, -1.43, 1.69, -.321, .29, .163);
    orderSlip.rotation.z = -.08;
    box(steel, -.92, 1.87, -.38, .05, .28, .05);
    box(rubber, -.92, 2.13, -.37, .16, .10, .13);
    box(zinc, -.92, 2.14, -.298, .065, .061, .018);

    // The monitor and keyboard face the operator. The scale and label printer sit beside them.
    box(steel, 1.26, worktop, -.19, .24, .035, .21);
    box(steel, 1.26, .989, -.22, .060, .18, .074);
    const monitor = new T.Group();
    monitor.position.set(1.24, 1.33, -.19);
    monitor.rotation.set(-.12, -.16, 0);
    scene.add(monitor);
    box(rubber, 0, -.205, 0, .66, .41, .055, monitor);
    sheet(display, 0, .006, .029, .608, .357, monitor);
    box(rubber, 1.22, worktop, .20, .44, .024, .17);
    for (let i = 0; i < 4; i++) box(zinc, 1.22, .985, .146 + i * .028, .35, .003, .005, scene, false);
    mesh(sphere, rubber, 1.55, .975, .25, .037, .022, .053, scene, true);

    box(steel, .47, worktop, -.29, .32, .19, .31);
    box(rubber, .47, 1.15, -.295, .325, .027, .30);
    box(rubber, .47, 1.046, -.131, .245, .021, .012);
    const printedLabel = sheet(label, .47, 1.046, -.073, .137, .087);
    printedLabel.rotation.x = -1.36;
    box(steel, .49, worktop, .27, .39, .035, .37);
    box(zinc, .49, .996, .25, .35, .012, .31);
    box(rubber, .27, worktop, .49, .15, .034, .052);
    box(steel, .94, worktop, .41, .16, .035, .046).rotation.y = -.41;
    carton(-.30, worktop, -.17, .40, .21, .29, productCarton);
    carton(-.319, 1.173, -.15, .38, .20, .28, productCarton);
    carton(.08, worktop, -.15, .35, .16, .29, productCarton);
    carton(-1.44, worktop, -.28, .44, .23, .40, kraftLight);

    // Wire shelving, flattened cartons and the adjoining short roller conveyor.
    for (const x of [-3.01, -2.04]) {
      for (const z of [-.77, .28]) {
        mesh(roller, zinc, x, .91, z, .016, 1.80, .016, scene, true);
        box(rubber, x, .015, z, .066, .068, .07);
      }
    }
    for (const y of [.21, .74, 1.25, 1.76]) {
      for (const x of [-3, -2.05]) box(zinc, x, y, -.245, .024, .03, 1.08);
      for (const z of [-.76, .26]) box(zinc, -2.525, y, z, 1, .032, .025);
      for (let n = 0; n < 17; n++) box(zinc, -3 + .059 * n, y + .026, -.245, .007, .007, 1.02, scene, false);
    }
    carton(-2.73, .774, -.45, .38, .20, .39, productCarton);
    carton(-2.52, 1.284, -.19, .55, .26, .43, kraftLight);
    carton(-2.69, 1.794, -.27, .37, .16, .31, productCarton);
    for (const [x, z, levels] of [[-2.58,-1.31,2],[-1.86,-1.29,1]]) {
      box(woodEdge, x, .014, z, .65, .076, .64);
      for (let i = 0; i < levels; i++) carton(x, .09 + i * .47, z, .59, .47, .57);
    }
    for (const [x, z, count] of [[1.73,-1.08,10],[2.56,-.94,15]]) {
      box(mill, x, .02, z, .82, .09, .81);
      for (let i = 0; i < count; i++) {
        box(i % 2 ? kraftLight : kraft, x + .015 * Math.sin(i * 1.2), .11 + i * .034, z, .76, .026, .72);
      }
    }

    const conveyorZ = .23;
    for (const z of [conveyorZ - .41, conveyorZ + .41]) {
      box(steel, 2.48, .804, z, 1.26, .077, .035);
      for (const x of [1.97, 2.99]) box(steel, x, .035, z, .046, .79, .05);
      box(steel, 2.48, .25, z, 1.12, .037, .031);
    }
    for (let i = 0; i < 23; i++) {
      mesh(roller, zinc, 1.89 + i * .054, .852, conveyorZ, .019, .792, .019, scene, true).rotation.x = Math.PI / 2;
    }
    const sorting = new T.Group();
    sorting.position.set(-2.02, 0, 1.48);
    sorting.rotation.y = -.10;
    scene.add(sorting);
    box(steel, 0, .55, 0, 1.45, .045, .57, sorting);
    for (const x of [-.68, -.23, .22, .67]) box(steel, x, .595, 0, .024, .21, .52, sorting);
    for (const x of [-.68, .68]) box(steel, x, .015, .23, .033, .55, .035, sorting);
    box(safety, -2.53, .002, .57, 1.06, .005, .034, scene, false);
    box(safety, -3.078, .002, -.08, .034, .005, 1.34, scene, false);

    const parcel = new T.Group();
    parcel.position.set(-1.10, worktop, .17);
    scene.add(parcel);
    // Kept below shoulder height so the forearms clear the near edge while sealing.
    const parcelHeight = .28;
    box(kraft, 0, 0, 0, .58, parcelHeight, .49, parcel);
    box(fold, 0, parcelHeight + .001, 0, .007, .002, .481, parcel, false);
    const tapeStrip = box(tape, 0, parcelHeight + .005, 0, .059, .004, .476, parcel, false);
    const parcelLabel = sheet(label, .161, parcelHeight + .012, -.075, .188, .122, parcel);
    parcelLabel.rotation.x = -Math.PI / 2;

    const finishedParcel = new T.Group();
    scene.add(finishedParcel);
    carton(0, 0, 0, .38, .235, .34, kraftLight, finishedParcel);
    sheet(label, .086, .242, -.012, .124, .081, finishedParcel).rotation.x = -Math.PI / 2;

    const uniform = paint(0x808080);
    const vest = paint(0xbdbdbd);
    const reflector = paint(0xe4e4e4, .60);
    const skin = paint(0xb5b5b5);
    const hair = paint(0x626262);
    const shirt = paint(0x989898);
    const worker = new T.Group();
    worker.position.set(-1.15, 0, .81);
    scene.add(worker);

    // Elliptical cross sections follow the shoulders, waist, head and relaxed stance.
    function profile(material, sections, parent = worker) {
      const sides = 24, vertices = [], indices = [];
      for (const [y, rx, rz, x, z] of sections) {
        for (let i = 0; i < sides; i++) {
          const angle = i * Math.PI * 2 / sides;
          vertices.push(x + rx * Math.cos(angle), y, z + rz * Math.sin(angle));
        }
      }
      for (let row = 0; row < sections.length - 1; row++) {
        for (let i = 0; i < sides; i++) {
          const a = row * sides + i, b = row * sides + (i + 1) % sides;
          indices.push(a, a + sides, b, b, a + sides, b + sides);
        }
      }
      const geometry = new T.BufferGeometry();
      geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      return mesh(geometry, material, 0, 0, 0, 1, 1, 1, parent, true);
    }
    const oval = (material, x, y, z, w, h, d, parent = worker) =>
      mesh(sphere, material, x, y, z, w, h, d, parent, true);
    profile(vest, [
      [1.00,.142,.088,-.008,.027], [1.02,.164,.096,-.007,.022], [1.09,.160,.093,-.006,.011],
      [1.17,.153,.098,-.003,-.015], [1.26,.169,.117,.003,-.044],
      [1.35,.190,.112,.009,-.073], [1.41,.182,.096,.015,-.103],
      [1.447,.129,.083,.018,-.127], [1.459,.059,.054,.020,-.144]
    ]);
    profile(reflector, [[1.074,.163,.098,-.007,.014],[1.101,.161,.097,-.006,.008]]);
    profile(reflector, [[1.165,.156,.102,-.003,-.013],[1.192,.160,.108,-.002,-.022]]);
    for (const x of [-.079, .097]) {
      const seam = new T.CatmullRomCurve3([new T.Vector3(x,1.192,.061), new T.Vector3(x,1.32,.036),
        new T.Vector3(x,1.413,-.026), new T.Vector3(x,1.443,-.090)]);
      mesh(new T.TubeGeometry(seam,10,.011,6,false),reflector,0,0,0,1,1,.99,worker,false);
    }
    oval(uniform, -.007, .976, .029, .151, .112, .100);
    for (const [x, z, knee] of [[-.088,.095,.020],[.087,-.045,-.086]]) {
      profile(uniform, [
        [.083,.044,.044,x,z], [.18,.045,.044,x,z-.012], [.38,.056,.061,x,z-.017],
        [.53,.060,.062,x,knee], [.63,.065,.068,x,knee+.012],
        [.83,.075,.077,x*.93,.018], [.987,.081,.085,x*.83,.030]
      ]);
      oval(rubber, x, .056, z - .050, .056, .050, .105);
    }

    const head = new T.Group();
    head.position.set(.021, 1.489, -.153);
    head.rotation.x = -.21;
    worker.add(head);
    oval(skin, 0, -.025, .01, .045, .093, .047, head);
    profile(skin, [
      [.013,.034,.044,0,-.018],[.029,.053,.060,0,-.012],[.059,.073,.076,0,-.005],
      [.111,.079,.087,0,0],[.155,.075,.082,0,.004],
      [.189,.056,.061,0,.008],[.207,.006,.008,0,.014]
    ],head);
    for (const side of [-1, 1]) oval(skin, side*.073, .088, .006, .015, .027, .017,head);
    oval(skin, 0, .093, -.079, .018, .023, .018,head);
    profile(hair, [
      [.084,.058,.043,0,.043],[.113,.075,.065,0,.030],[.147,.082,.082,0,.014],
      [.178,.074,.076,0,.005],[.204,.055,.058,0,.004],[.220,.003,.004,0,.002]
    ],head);

    const taperedArm = new T.CylinderGeometry(.042,.031,1,18);
    const taperedForearm = new T.CylinderGeometry(.034,.022,1,18);
    const sleeve = new T.CylinderGeometry(.051,.043,1,18);
    const arms = [-1, 1].map(side => ({
      side,
      shoulder: new T.Vector3(.014 + side * .178, 1.395, -.102),
      rest: new T.Vector3(.05 + side * .175, 1.096, -.269),
      elbow: new T.Vector3(),
      wrist: new T.Vector3(),
      shirt: mesh(sleeve,shirt,0,0,0,1,1,1,worker,true),
      upper: mesh(taperedArm,skin,0,0,0,1,1,1,worker,true),
      joint: oval(skin,0,0,0,.033,.035,.033),
      lower: mesh(taperedForearm,skin,0,0,0,1,1,1,worker,true),
      hand: oval(skin,0,0,0,.031,.018,.055)
    }));
    const up = new T.Vector3(0, 1, 0);
    const axis = new T.Vector3(), bend = new T.Vector3(), span = new T.Vector3(), cuff = new T.Vector3();
    function segment(part, start, end) {
      span.subVectors(start, end);
      part.position.copy(end).addScaledVector(span, .5);
      part.scale.y = span.length();
      part.quaternion.setFromUnitVectors(up, span.normalize());
    }
    function poseArm(arm, x, y, z, reach) {
      const { shoulder, elbow, wrist, rest, side } = arm;
      wrist.set(x,y,z).lerp(rest,1-reach);
      wrist.y += .2 * Math.sin(Math.PI * reach); // lift over the carton edge instead of cutting through it
      axis.subVectors(wrist,shoulder);
      const upperLength=.272, lowerLength=.239;
      const distance=Math.min(axis.length(),upperLength+lowerLength-.003);
      axis.normalize();
      wrist.copy(shoulder).addScaledVector(axis,distance);
      bend.set(side*.9,-1,.10);
      bend.addScaledVector(axis,-bend.dot(axis)).normalize();
      const along=(upperLength**2-lowerLength**2+distance**2)/(2*distance);
      elbow.copy(shoulder).addScaledVector(axis,along)
        .addScaledVector(bend,Math.sqrt(upperLength**2-along**2));
      cuff.copy(shoulder).lerp(elbow,.39);
      segment(arm.shirt,shoulder,cuff);
      segment(arm.upper,cuff,elbow);
      segment(arm.lower,elbow,wrist);
      arm.joint.position.copy(elbow);
      arm.hand.position.set(wrist.x + side*.003,wrist.y,wrist.z - .027);
      arm.hand.rotation.y=side*.10;
    }

    const smooth = (a, b, time) => T.MathUtils.smoothstep(time, a, b);
    function animate(seconds) {
      const cycle = (seconds + 1) % 12;
      const sealing = smooth(4.7, 6.9, cycle);
      const reach = smooth(.7, 2.6, cycle) * (1 - smooth(7.2, 8.8, cycle));
      const taping = smooth(4.5,5.1,cycle) * (1-smooth(7,7.4,cycle));
      parcelLabel.visible = cycle > 3.2;
      tapeStrip.scale.z = .476 * Math.max(.005, sealing);
      tapeStrip.position.z = .238 * (1 - sealing);
      printedLabel.visible = cycle < 3.6;
      head.rotation.x = -.19 - .13 * reach;
      head.rotation.y = -.10 + .13 * sealing;
      const parcelTop = worktop + parcelHeight;
      poseArm(arms[0],-.151,parcelTop+.015,-.609,reach);
      poseArm(arms[1],.221-.156*taping,parcelTop+.015,-.60-.22*sealing,reach);
      const transit = (seconds / 11 + .27) % 1;
      finishedParcel.position.set(1.96 + transit * 1.26, .873, conveyorZ);
      finishedParcel.scale.setScalar(Math.min(1, transit * 11, (1 - transit) * 11));
    }
    animate(0);
    const anchors = [[-1.43, 1.69, -.321], [-1.10, worktop + parcelHeight, .17], [1.24, 1.235, -.153], [.47, 1.174, -.29]]
      .map(point => new T.Vector3(...point));
    return { scene, animate, anchors };
  }

  function rectangle(array, x0, z0, x1, z1, y) {
    array.push(x0,y,z0, x1,y,z0, x1,y,z0, x1,y,z1, x1,y,z1, x0,y,z1, x0,y,z1, x0,y,z0);
  }

  const worldVertex = `varying vec3 vWorld;
    void main() { vec4 world = modelMatrix * vec4(position, 1.); vWorld = world.xyz; gl_Position = projectionMatrix * viewMatrix * world; }`;

  function markings(T, scene, array, color, opacity, renderOrder = 0, focus) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(array, 3));
    const material = focus ? new T.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { ...focusUniforms(T, focus), uColor: { value: new T.Color(color) }, uOpacity: { value: opacity } },
      vertexShader: worldVertex,
      fragmentShader: `${vanishGLSL} uniform vec3 uColor; uniform float uOpacity; varying vec3 vWorld;
        void main() { gl_FragColor = vec4(uColor, uOpacity * (1. - vanish(vWorld)));
        #include <colorspace_fragment>
        }`
    }) : new T.LineBasicMaterial({ color, opacity, transparent: true, depthWrite: false });
    const lines = new T.LineSegments(geometry, material);
    lines.renderOrder = renderOrder;
    scene.add(lines);
  }

  function trace(T, scene, points, thickness, accent = 0x878787) {
    const path = new T.CatmullRomCurve3(points.map(point => new T.Vector3(...point)), false, 'centripetal');
    const tube = new T.TubeGeometry(path, 104, thickness, 5, false);
    const line = new T.Mesh(tube, new T.MeshBasicMaterial({ color: accent, opacity: .56, transparent: true, depthWrite: false }));
    scene.add(line);
    const dot = new T.Mesh(new T.SphereGeometry(thickness*3.6, 12, 8), new T.MeshBasicMaterial({ color: 0x616161, transparent: true }));
    if (accent !== 0x878787) {
      line.renderOrder = 3;
      dot.renderOrder = 4;
      dot.material.color.setHex(accent);
      dot.scale.setScalar(.73);
    }
    scene.add(dot);
    return { path, dot };
  }

  function animateRoutes(routes, seconds) {
    routes.forEach(({ path, dot }, i) => {
      const progress = (seconds / (i ? 11.4 : 14.3) + (i ? .22 : .31)) % 1;
      path.getPointAt(progress, dot.position);
      dot.material.opacity = Math.min(1, progress * 13, (1-progress) * 13);
    });
  }

  function buildCrossDock(T) {
    const scene = new T.Scene();
    scene.background = new T.Color(0xffffff);
    const boxes = [], grid = [], lanes = [];
    const put = (x, y, z, w, h, d, tone = .965, ink = .38, shade = .072) =>
      boxes.push([x, y, z, w, h, d, tone, ink, shade]);
    const color = hex => new T.MeshBasicMaterial({ color: hex });
    const brand = 0x753bbd;
    const dockZ = 2.25;
    const deckEnd = 12;
    const back = -25.4, front = 6.2;
    const focus = { center: [0, 1], radius: [7.2, 26.4], stretch: [.59, 1.03] };
    put(0, -.75, (back + front) / 2, 2 * deckEnd, .75, front - back);
    put(0, 0, back + .12, 2 * deckEnd, 3.65, .17, .986, .20, .024);
    put(0, 2.93, back + .24, 23.65, .16, .15, .902, .20, .045);
    for (let x = -11.8; x <= 11.8; x += 3.9) put(x, 0, back + .29, .12, 3.06, .17, .924, .23, .055);
    for (let x = -10; x <= 10; x += 2) grid.push(x, .018, back + .24, x, .018, front - .1);
    for (let z = -24; z <= 6; z += 2) grid.push(-11.92, .018, z, 11.92, .018, z);

    const tire = new T.CylinderGeometry(.45, .45, .23, 22).rotateX(Math.PI / 2);
    const hub = new T.CylinderGeometry(.21, .21, .248, 18).rotateX(Math.PI / 2);
    const rubber = color(0x69696f), alloy = color(0xc5c5ca);
    function trailer(side) {
      const base = -.93, roof = 2.75;
      const edge = deckEnd + .38, length = 6.6;
      const mid = (edge + length / 2) * side;
      put((deckEnd + .19) * side, -.09, dockZ, .58, .12, 2.45, .92);
      put(mid, -.09, dockZ, length, .12, 2.56, .91);
      put(mid, roof, dockZ, length, .11, 2.60, .963);
      for (const z of [dockZ - 1.25, dockZ + 1.25]) {
        put(mid, .03, z, length, roof - .03, .12, .963);
        put(mid, .30, z + Math.sign(z - dockZ) * .068, length - .3, .055, .022, .81);
      }
      put((edge + length - .05) * side, .03, dockZ, .12, roof - .03, 2.45, .90);
      put((deckEnd - .12) * side, 2.99, dockZ, .30, .21, 3.25, .85);
      for (const z of [dockZ - 1.52, dockZ + 1.52]) put((deckEnd - .12) * side, 0, z, .30, 3.05, .16, .87);

      const cabX = edge + length + .89;
      put(cabX * side, base + .27, dockZ, 1.67, 2.18, 2.28, .94);
      put((cabX + 1.05) * side, base + .25, dockZ, .81, 1.03, 2.17, .918);
      put((cabX + .85) * side, base + 1.43, dockZ, .025, .64, 1.94, .54, .37, .064);
      for (const z of [dockZ - 1.27, dockZ + 1.27]) {
        for (const axle of [edge + 1.6, edge + 2.48, cabX + .85]) {
          for (const [geometry, material] of [[tire, rubber], [hub, alloy]]) {
            const wheel = new T.Mesh(geometry, material);
            wheel.position.set(axle * side, base + .08, z);
            scene.add(wheel);
          }
        }
      }
    }
    trailer(-1);
    trailer(1);

    const firstRackZ = -3.55;
    const bayWidth = 2.25, bays = 9, rackWidth = bays * bayWidth;
    const shelfHeights = [1.19, 2.35];
    const tiers = [0, ...shelfHeights];
    for (let row = 0; row < 5; row++) {
      const z = firstRackZ - row * 4.65;
      for (let frame = 0; frame <= bays; frame++) {
        const x = frame * bayWidth - rackWidth / 2;
        for (const side of [-1, 1]) put(x, 0, z + side * .72, .11, 3.29, .11, .80);
        for (const y of shelfHeights) put(x, y - .10, z, .11, .10, 1.48, .82);
      }
      for (const y of shelfHeights) {
        for (const side of [-1, 1]) put(0, y - .10, z + side * .69, rackWidth, .10, .09, .82);
      }
      for (let bay = 0; bay < bays; bay++) {
        tiers.forEach((y, level) => {
          for (const side of [-1, 1]) {
            const seed = (row * 13 + bay * 7 + level * 5 + side * 3 + 19) % 19;
            if (seed < 3 + level * 2) continue;
            const x = (bay + .5) * bayWidth - rackWidth / 2 + side * .52;
            put(x, y, z, .99, .12, 1.30, .83);
            put(x, y + .12, z, .92, .58 + (seed % 5) * .075, 1.21, .89 + (seed % 4) * .013);
          }
        });
      }
    }

    for (const [x0, z0, x1, z1] of [[-10.1, .6, -6.0, 4.95], [4.45, .6, 9.6, 4.95]]) {
      const surface = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), color(0xf6f1fb));
      surface.rotation.x = -Math.PI / 2;
      surface.position.set((x0 + x1) / 2, .024, (z0 + z1) / 2);
      scene.add(surface);
      rectangle(lanes, x0, z0, x1, z1, .030);
    }

    const purpleFaces = [0xa78bc6, 0xc1a8da, 0xdac8eb, 0xa78bc6, 0xb598d0, 0xbc9fd6].map(color);
    const parcel = new T.BoxGeometry(1.18, .91, 1.08);
    const parcelLines = new T.EdgesGeometry(parcel);
    const purpleEdge = new T.LineBasicMaterial({ color: 0x9071b0 });
    const paper = color(0xfcfcff);
    for (const [x, z] of [[-8.45, 2.24], [5.4, 3.85], [6.86, 3.85], [8.32, 3.85]]) {
      put(x, .032, z, 1.29, .11, 1.18, .865);
      const item = new T.Mesh(parcel, purpleFaces);
      item.position.set(x, .597, z);
      item.add(new T.LineSegments(parcelLines, purpleEdge));
      const label = new T.Mesh(new T.PlaneGeometry(.25, .17), paper);
      label.position.set(.28, -.16, .543);
      item.add(label);
      scene.add(item);
    }
    put(-7.9, .031, 3.84, 1.29, .11, 1.18, .845);
    put(-7.9, .141, 3.84, 1.18, .91, 1.08, .93);
    boxLayer(T, scene, boxes, focus);
    markings(T, scene, grid, 0xd5d5dc, .55, 0, focus);
    markings(T, scene, lanes, 0xae93c7, .75);

    const outbound = trace(T, scene, [[-8.04, .065, dockZ], [-4.48, .065, dockZ],
      [4.4, .065, dockZ], [9.85, .065, dockZ], [13.78, .065, dockZ]], .062, brand);
    const storage = new T.CatmullRomCurve3([[-7.35, .069, 3.85], [-5.9, .069, 3.15],
      [-4.52, .069, 1.4], [-3.84, .069, -.58], [-2.45, .069, -2.74]].map(point => new T.Vector3(...point)));
    const dashes = [];
    const segments = 19;
    for (let segment = 0; segment < segments; segment++) {
      const from = storage.getPointAt(segment / segments);
      const to = storage.getPointAt((segment + .57) / segments);
      dashes.push(from.x, from.y, from.z, to.x, to.y, to.z);
    }
    markings(T, scene, dashes, 0x77757f, 1, 2);

    const anchors = [[-12.0, 2.78, dockZ], [-8.45, 1.07, dockZ],
      [7.25, 1.08, 3.85], [-2.40, 3.19, firstRackZ]].map(point => new T.Vector3(...point));
    const animate = seconds => animateRoutes([outbound], seconds);
    animate(0);
    return { scene, animate, anchors };
  }

  function buildWorkArea(T, layout, view) {
    const scene = new T.Scene();
    scene.background = new T.Color(0xffffff);
    const slotting = view === 'slotting';
    const boxes = [], laneLines = [], processLines = [];
    const put = (x,y,z,w,h,d,tone=.94,ink=.35,shade=.07) =>
      boxes.push([x,y,z,w,h,d,tone,ink,shade]);
    const closest = (items, score) => items.reduce((best,item) => score(item)<score(best) ? item : best);
    const dockX = layout.buildings[1][1];
    const insideX = dockX - (slotting ? 38 : 64);
    const eastLanes = layout.lanes.filter(lane => lane[0] === 1 && lane[1] >= insideX);
    const rows = [...new Set(eastLanes.map(lane => lane[2]))];
    const north = closest(rows,z => Math.abs(z+41));
    const south = closest(rows,z => Math.abs(z+23));
    const aisle = (north+south)/2;
    const laneDepth = layout.laneDepth;
    const servicedDocks = layout.docks.filter(dock => dock[1] === 1 && Math.abs(dock[0]-aisle)<16);
    const dockZ = closest(servicedDocks,dock => Math.abs(dock[0]-aisle))[0];
    const floorDepth = (south-north)+laneDepth+6;
    // Returns shows the neighbouring rows and docks too, fading out around the work area.
    const focus = slotting ? null : { center:[dockX-10,aisle+6], radius:[15,35], stretch:[.6,.82] };

    function surface(x,z,width,length,y,color,opacity,feather) {
      const material = feather ?
        new T.ShaderMaterial({
          transparent:true, depthWrite:false,
          uniforms:{ uTone:{value:new T.Color(color)}, uOpacity:{value:opacity} },
          vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader:`varying vec2 vUv; uniform vec3 uTone; uniform float uOpacity;
            void main(){ vec2 e=min(vUv,1.-vUv); float fade=smoothstep(0.,.17,min(e.x,e.y));
            gl_FragColor=vec4(uTone, uOpacity*fade);
            #include <colorspace_fragment>
            }`
        }) : new T.MeshBasicMaterial({ color, opacity, transparent:true, depthWrite:false });
      const mesh = new T.Mesh(new T.PlaneGeometry(width,length),material);
      mesh.rotation.x = -Math.PI/2;
      mesh.position.set(x,y,z);
      mesh.renderOrder = feather ? -2 : 1;
      scene.add(mesh);
    }
    function fadedSurface(x,z,width,length,y,color,opacity) {
      const mesh = new T.Mesh(new T.PlaneGeometry(width,length),new T.ShaderMaterial({
        transparent:true, depthWrite:false,
        uniforms:{ ...focusUniforms(T,focus), uTone:{value:new T.Color(color)}, uOpacity:{value:opacity} },
        vertexShader:worldVertex,
        fragmentShader:`${vanishGLSL} varying vec3 vWorld; uniform vec3 uTone; uniform float uOpacity;
          void main(){ gl_FragColor=vec4(uTone, uOpacity*(1.-vanish(vWorld)));
          #include <colorspace_fragment>
          }`
      }));
      mesh.rotation.x = -Math.PI/2;
      mesh.position.set(x,y,z);
      mesh.renderOrder = -2;
      scene.add(mesh);
    }
    if (slotting) {
      surface((insideX+dockX)/2-1,aisle,dockX-insideX+10,floorDepth,.002,0xececef,.83,true);
      surface(dockX+11,aisle,25,floorDepth+4,ground+.018,0xe9eaed,.71,true);
    } else {
      fadedSurface((insideX+dockX)/2,aisle,dockX-insideX+4,120,.002,0xececef,.83);
      fadedSurface(dockX+14,aisle,28,120,ground+.018,0xe9eaed,.71);
    }
    put(dockX-.2,ground,aisle,.4,-ground,slotting ? floorDepth-5 : 110,.955,.22,.06);

    const storage = eastLanes.filter(([,,z]) => slotting ? z === north || z === south : Math.abs(z-aisle) < 45);
    const centralX = dockX-21;
    const zoneWidth = 21;
    if (slotting) {
      for (const [z,tone] of [[north,0xcebbe5],[south,0xe6dfeb]]) {
        surface(centralX,z,zoneWidth,laneDepth,.035,tone,.48,false);
        rectangle(processLines,centralX-zoneWidth/2,z-laneDepth/2,centralX+zoneWidth/2,z+laneDepth/2,.042);
      }
    }

    function pallet(x,z,w,d,height,tone) {
      put(x,.044,z,w,.095,d,.75,.30,.069);
      const levels = Math.max(1, Math.ceil(height/1.80));
      const each = Math.max(.3,height/levels);
      for (let i=0;i<levels;i++) {
        const y = .139+i*each;
        put(x,y,z,w-.07,each-.04,d-.065,tone,.43,.08);
        put(x+.12,y+each*.42,z+d/2-.024,.24,.19,.026,.986,.12,.03);
      }
    }
    for (const [i,lane] of storage.entries()) {
      const [,x,z,length,height,direction] = lane;
      const halfPitch=layout.lanePitch/2;
      rectangle(laneLines,x-halfPitch,z-laneDepth/2,x+halfPitch,z+laneDepth/2,.049);
      if(!length || !slotting) continue;
      const slices=Math.max(1,Math.round(length/1.34));
      const span=length/slices;
      const start=z-direction*laneDepth/2;
      for(let k=0;k<slices;k++) pallet(x,start+direction*(k+.5)*span,
        layout.lanePitch*.85,span-.085,height,.837+((i+k*5)%17)/480);
    }

    // Returns: the storage rows are pallet racking on the lane grid; the south row stays open at the work area.
    const rackBeams = [1.56], rackTop = 3.08, rackSlots = 10;
    const racks = slotting ? [] : storage.filter(([,x,z]) => z !== south || x < dockX-27);
    const rackSpan = z => [z-laneDepth/2+.3, z+laneDepth/2-.3];
    const hash = n => { const s = Math.sin(n*12.9898+78.233)*43758.5453; return s-Math.floor(s); };
    const restock = slotting ? null : closest(racks.filter(lane => lane[2]===north),lane => Math.abs(lane[1]-(dockX-28)));
    const restockZ = slotting ? 0 : rackSpan(north)[1]-(laneDepth-.6)/rackSlots/2;
    for (const z of new Set(racks.map(lane => lane[2]))) {
      const row = racks.filter(lane => lane[2]===z);
      const [z0,z1] = rackSpan(z), half = layout.lanePitch/2;
      const frames = [...new Set(row.flatMap(([,x]) => [x-half,x+half].map(v => Math.round(v*100)/100)))];
      for (const fx of frames) {
        for (let f=0;f<=2;f++) put(fx,0,z0+f*(z1-z0)/2,.09,rackTop+.1,.09,.74,.36,.07);
        for (const y of [...rackBeams,rackTop]) put(fx,y-.13,(z0+z1)/2,.075,.13,z1-z0,.80,.36,.06);
      }
      const slot = (z1-z0)/rackSlots;
      for (const lane of row) {
        const [,x,,length,,direction] = lane, i = layout.lanes.indexOf(lane);
        // Each lane fills from the back wall toward the aisle, like the measured stock runs.
        const ratio = length ? .6+.4*length/laneDepth : .3+.4*hash(i);
        [0,...rackBeams].forEach((base,level) => {
          const run = Math.round(rackSlots*ratio*(level ? .55+.45*hash(i+.3) : 1));
          for (let k=0;k<rackSlots;k++) {
            const depth = direction > 0 ? k : rackSlots-1-k;
            const sz = z0+(k+.5)*slot;
            const focus = lane===restock && level===0 && Math.abs(sz-restockZ)<.01;
            const seed = i*131+level*17+k;
            if (!focus && (depth >= run || hash(seed) < .07)) continue;
            const y = base+.04, load = focus ? 1.16 : 1.02+hash(seed+.5)*.24;
            put(x,y,sz,1.1,.11,slot-.1,.74,.30,.069);
            put(x,y+.11,sz,1.04,load,slot-.16,focus ? .76 : .83+hash(seed+.7)*.08,.43,.08);
          }
        });
      }
    }

    const shownDocks = slotting ? servicedDocks.filter(([z]) => Math.abs(z-dockZ)<13) :
      layout.docks.filter(([z,b]) => b === 1 && Math.abs(z-aisle)<55);
    for(const [z] of shownDocks) {
      for(const side of [-1,1]) put(dockX+.12,0,z+side*1.39,.28,3.2,.17,.79,.38,.071);
      put(dockX+.12,3.04,z,.29,.18,2.94,.77,.38,.071);
      put(dockX+.61,ground+.14,z,1.24,.05,2.24,.92,.26,.047);
      if (!slotting && Math.abs(z-dockZ)>4 && hash(z) < .26) {
        put(dockX+8.35,ground+1,z,15.6,2.76,2.55,.91,.44,.1);
        put(dockX+17.16,ground+.45,z,2.25,2.52,2.37,.85,.39,.095);
      }
    }
    put(dockX+7.6,ground+.75,dockZ,13.3,2.87,2.52,.86,.40,.090);
    put(dockX+15.47,ground+.34,dockZ,2.25,2.6,2.4,.80,.42,.086);
    put(dockX+16.25,ground+2.11,dockZ,.42,.37,2.18,.69,.27,.092);
    for(const x of [dockX+3.5,dockX+11.8,dockX+15.4]) {
      for(const side of [-1,1]) put(x,ground+.03,dockZ+side*1.07,.87,.74,.32,.64,.31,.085);
    }

    const clear=(x,z) => closest(storage.filter(lane => lane[2]===z&&!lane[3]),lane => Math.abs(lane[1]-x));
    const stocked=(x,z) => closest(storage.filter(lane => lane[2]===z&&lane[3]),lane => Math.abs(lane[1]-x));
    const fromDock=[
      [dockX+2,.20,dockZ],[dockX,.22,dockZ],[dockX-3,.24,aisle]
    ];
    const accent = 0x80639b;
    let anchors, routes;
    if (slotting) {
      const item=stocked(dockX-26,north), shared=clear(dockX-14,south), putAway=clear(dockX-23,south);
      const itemZ=item[2]-item[5]*(laneDepth-item[3])/2;
      const sharedZ=south-laneDepth/2+1.65, restZ=south-laneDepth/2+4.25;
      pallet(shared[1],sharedZ,1.02,1.19,1.33,.96);
      pallet(putAway[1],restZ,1.01,1.21,1.63,.76);
      routes=[
        trace(T,scene,[...fromDock,[shared[1],.24,aisle],[shared[1],.26,sharedZ-1]],.105,accent),
        trace(T,scene,[[shared[1]-1,.22,aisle],[putAway[1],.23,aisle],[putAway[1],.25,restZ-.84]],.105,accent)
      ];
      anchors=[
        [item[1],item[4]+.14,itemZ],[shared[1],1.48,sharedZ],[dockX+.12,3.22,dockZ],
        [putAway[1],1.77,restZ],[centralX-4,.12,north+laneDepth/2],[centralX-4,.12,south+laneDepth/2]
      ];
    } else {
      const receive=clear(dockX-5,south);
      const inspect=clear(dockX-10,south);
      const bins=[dockX-24,dockX-20,dockX-16].map(x=>clear(x,south));
      const workZ=south-laneDepth/2+3.13;
      const workX=(receive[1]+bins[0][1])/2;
      const workWidth=receive[1]-bins[0][1]+4;
      surface(workX,workZ+.7,workWidth,5.3,.050,0xdcd4e6,.50,false);
      rectangle(processLines,workX-workWidth/2,workZ-1.95,workX+workWidth/2,workZ+3.35,.060);
      pallet(receive[1],workZ,1.08,1.13,1.24,.746);
      pallet(receive[1],workZ+1.38,1.08,1.13,.85,.85);
      for (const dx of [-1.23,1.23]) {
        put(inspect[1]+dx,.045,workZ, .16,1.16,1.48,.77,.39,.08);
      }
      put(inspect[1],1.18,workZ,2.78,.15,1.66,.888,.37,.078);
      put(inspect[1]-.62,1.33,workZ-.37,.66,.12,.51,.75,.37,.08);
      put(inspect[1]-.62,1.45,workZ-.45,1.08,.68,.14,.72,.40,.07);
      put(inspect[1]-.62,1.52,workZ-.37,.93,.55,.025,.94,.33,.05);
      put(inspect[1]+.60,1.33,workZ+.19,.66,.52,.66,.825,.42,.08);
      bins.forEach(([,x],i)=>{
        surface(x,workZ+1.42,1.16,3.5,.051,[0xbea2d5,0xefeff2,0xc6c5cd][i],.64,false);
        rectangle(processLines,x-.58,workZ-.32,x+.58,workZ+3.18,.061);
        pallet(x,workZ+1.84,1.02,1.02,1.01,.79);
      });
      routes=[
        trace(T,scene,[...fromDock,[receive[1],.22,aisle],[receive[1],.24,workZ-.81]],.105,accent),
        trace(T,scene,[[inspect[1],.23,workZ-1.23],[inspect[1]-.23,.23,aisle],[bins[0][1],.24,aisle],[bins[0][1],.25,workZ-.46]],.105,accent),
        trace(T,scene,[[bins[0][1],.22,aisle],[restock[1],.24,aisle],[restock[1],.26,north+laneDepth/2+.17]],.092,accent)
      ];
      anchors=[
        [receive[1],1.38,workZ],[inspect[1]-.62,2.13,workZ-.45],[bins[1][1],1.15,workZ+1.84],
        [restock[1],1.47,restockZ]
      ];
    }

    boxLayer(T,scene,boxes,focus);
    markings(T,scene,laneLines,0xb7b4bd,slotting ? .55 : .34,2,focus);
    markings(T,scene,processLines,0xa79cb2,.66,2);
    const animate = seconds => animateRoutes(routes,seconds);
    animate(0);
    return { scene, animate, anchors: anchors.map(point=>new T.Vector3(...point)) };
  }

  function build(T, layout, view = "cover") {
    if (view === 'parcel') return buildParcel(T);
    if (view === 'cross-dock') return buildCrossDock(T);
    if (view === 'slotting' || view === 'returns') return buildWorkArea(T, layout, view);
    const scene = new T.Scene();
    scene.background = new T.Color(0xffffff);
    const inboundView = view === 'inbound';
    const outboundView = view === 'outbound';
    const yardView = view === 'yard';

    const boxes = [];
    const put = (x, y, z, w, h, d, tone = .967, ink = .32, shading = .04) =>
      boxes.push([x, y, z, w, h, d, tone, ink, shading]);

    function tintFloor(x, z, width, length, y, color, opacity) {
      const mesh = new T.Mesh(
        new T.PlaneGeometry(width, length),
        new T.MeshBasicMaterial({ color, opacity, transparent: true, depthWrite: false })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y, z);
      scene.add(mesh);
    }

    function contactShadow({ cx, cz, width, length }) {
      const spread = 16;
      const mesh = new T.Mesh(new T.PlaneGeometry(width + 2 * spread, length + 2 * spread), new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uSize: { value: new T.Vector2(width, length) } },
        vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `uniform vec2 uSize; varying vec2 vUv;
          void main(){
            vec2 p=abs((vUv-.5)*(uSize+32.))-uSize*.5;
            float d=length(max(p,0.))+min(max(p.x,p.y),0.);
            gl_FragColor=vec4(vec3(.31), (1.-smoothstep(-3.,16.,d))*.14);
          }`
      }));
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(cx + 4, ground - .16, cz + 2);
      scene.add(mesh);
    }

    const buildings = layout.buildings.map(([x0, x1, z0, z1]) => ({
      x0, x1, z0, z1, cx: (x0+x1) / 2, cz: (z0+z1) / 2, width: x1-x0, length: z1-z0
    }));
    const yardLines = [], laneLines = [], structural = [];
    for (const building of buildings) {
      const { x0, x1, z0, z1, cx, cz, width, length } = building;
      contactShadow(building);
      put(x1 + 32, ground - .02, cz + 15, 64, .16, length + 62, .984, .13, .023);
      put(cx, ground, cz, width, -ground, length, .976, .45, .072);
      put(x0 + .38, 0, cz, .76, 7.85, length, .952, .44, .073);
      put(x0 + .68, 7.8, cz, 1.36, .32, length, .907, .47, .051);
      put(cx, 0, z0 + .38, width, 4.7, .76, .956, .29, .046);
      put(cx, 0, z1 - .28, width, 1.25, .55, .96, .37, .07);
      // Deep-bay building cuts with thin façade supports leave the real rows in view.
      for (let z = z0 + 6; z < z1 - 3; z += 11.4) {
        put(x0 + 1.1, 0, z, .45, 7.8, .44, .89, .34, .038);
        structural.push(x0+.7,7.7,z, x0+8,7.7,z);
      }
      const outerX = x1 + 39;
      for (let z = z0 - 13; z < z1 + 12; z += 8.4) {
        yardLines.push(outerX,ground+.17,z, outerX,ground+.17,z+3.7);
      }
      yardLines.push(x1+26,ground+.17,z0-14, x1+26,ground+.17,z1+16);
    }

    const [west, east] = buildings;
    const laneHalf = layout.lanePitch / 2, depthHalf = layout.laneDepth / 2;
    const nearest = (items, cost) => items.reduce((best, item) => cost(item) < cost(best) ? item : best);
    const byBuilding = buildings.map((_, b) => layout.docks.filter(dock => dock[1] === b));
    function crossAisle(b, target) {
      const rows = [...new Set(layout.lanes.filter(lane => lane[0] === b).map(lane => lane[2]))].sort((a, b) => a - b);
      const gaps = rows.slice(1).map((end, i) => [rows[i], end]).filter(([start, end]) => end - start > layout.laneDepth + 2);
      const midpoint = ([a, z]) => (a + z) / 2;
      return midpoint(nearest(gaps, gap => Math.abs(midpoint(gap) - target)));
    }
    const inAisle = crossAisle(0, 33);
    const outAisle = crossAisle(1, -34);
    const inbound = nearest(byBuilding[0], dock => Math.abs(dock[0] - inAisle))[0];
    const outbound = nearest(byBuilding[1], dock => Math.abs(dock[0] - outAisle))[0];
    const slot = nearest(layout.lanes.filter(lane => lane[0] === 0 && lane[3]), lane => Math.hypot(lane[1] + 65, lane[2] - 23));
    const staging = nearest(layout.lanes.filter(lane => lane[0] === 1 && !lane[3]), lane => Math.hypot(lane[1] - 120, lane[2] + 21));

    const stockCenter = ([, , z, length, , direction]) => z - direction * (layout.laneDepth - length) / 2;
    const receivingPin = [west.x1 + .12, 3.24, inbound];
    const slotPin = [slot[1], .042 + slot[4], stockCenter(slot)];
    layout.lanes.forEach((lane, i) => {
      const [, x, z, length, height] = lane;
      rectangle(laneLines, x-laneHalf, z-depthHalf, x+laneHalf, z+depthHalf, .032);
      if (!length) return;
      const tone = lane === slot ? .695 : .833 + ((i * 37) % 31) / 720;
      put(x, .042, stockCenter(lane), layout.lanePitch * .90, height, length, tone, .47, .115);
    });

    // Show the illustrative staging operation in the clear lane footprints next to the cross-aisle.
    const stagingZ = staging[2] + Math.sign(outAisle - staging[2]) * (depthHalf - 2.05);
    const stageLanes = layout.lanes.filter(lane => lane[0] === 1 && !lane[3] &&
      lane[2] === staging[2] && Math.abs(lane[1] - staging[1]) < layout.lanePitch * 2.1);
    const processLines = [];
    for (const [, x] of stageLanes) {
      rectangle(processLines, x-.55, stagingZ-1.55, x+.55, stagingZ+1.55, .059);
      for (const z of [stagingZ-.73, stagingZ+.65]) {
        put(x, .062, z, 1.08, 1.12, 1.08, .74, .49, .076);
      }
    }
    const stagingPin = [staging[1], 1.182, stagingZ-.73];

    const liftX = east.x1 - 4.35;
    const liftMastX = liftX + .93;
    put(liftX, .06, outAisle, 2.6, .83, 1.55, .66, .55, .10);
    put(liftMastX, .4, outAisle, .18, 1.74, 1.3, .59, .48, .075);
    for (const z of [outAisle-.42, outAisle+.42]) {
      put(liftX + 1.64, .125, z, 1.27, .13, .19, .62, .43, .10);
    }
    const loadingPin = [liftMastX, 2.14, outAisle];
    const trailerOffset = 8.35, trailerBase = ground + 1, trailerHeight = 2.76;
    const handoffPin = [east.x1 + trailerOffset, trailerBase + trailerHeight, outbound];
    const gateZ = west.z1 + 34;
    const driveX = west.x1 + 22;
    const receivingX = west.x1 - 2.35;
    const receivingZ = inAisle + 3.3;
    if (inboundView || yardView) {
      // The gate and pallet handling are a workflow demonstration over the measured plan.
      put(driveX, ground - .04, gateZ + 7, 18.5, .14, 27, .982, .17, .02);
      put(driveX + 7, ground, gateZ, 3.9, 3.05, 3.5, .82, .42, .072);
      put(driveX, ground + 4.06, gateZ, 16.8, .36, 5.6, .90, .36, .062);
      put(driveX-7.4, ground, gateZ, .32, 4.08, .33, .71, .39, .072);
      put(driveX - 2.1, trailerBase, gateZ + 14, 2.55, trailerHeight, 12.8, .82, .43, .076);
      put(driveX - 2.1, ground + .38, gateZ+6.67, 2.38, 2.49, 1.91, .74, .35, .074);
      for (const dz of [-1.46, 0, 1.46]) {
        put(receivingX, .056, receivingZ+dz, 1.29, 1.25, 1.18, .71, .46, .09);
      }
      rectangle(processLines, receivingX-.87, receivingZ-2.3, receivingX+.87, receivingZ+2.3, .052);
    }

    const pickLane = outboundView && nearest(
      layout.lanes.filter(lane => lane[0] === 1 && lane[3]),
      lane => Math.hypot(lane[1]-82, lane[2]+41)
    );
    const packLane = outboundView && nearest(
      layout.lanes.filter(lane => lane[0] === 1 && !lane[3]),
      lane => Math.hypot(lane[1]-101, lane[2]-(outAisle+8.8))
    );
    const packZ = outboundView && packLane[2] + Math.sign(outAisle - packLane[2]) * (depthHalf - 2.05);
    if (outboundView) {
      const x = packLane[1];
      put(x, .08, packZ, 1.08, 1.08, 2.65, .72, .43, .086);
      for (const z of [packZ-.68, packZ+.65]) {
        put(x, 1.16, z, .7, .8, .88, .75, .41, .070);
      }
      rectangle(processLines, x-.59, packZ-1.66, x+.59, packZ+1.66, .058);
    }


    const westParking = yardView && layout.trailers.filter(space => space[0] < east.x0);
    const yardSpots = yardView && [67, 55, 43, 31].map(z =>
      nearest(westParking, space => Math.abs(space[1]-z)));
    const yardTractor = [driveX + 8.5, ground + 1.66, inbound + 12.4];
    if (yardView) {
      put(yardTractor[0], ground+.25, yardTractor[2], 4.2, 1.41, 2.1, .70, .44, .084);
      put(yardTractor[0]-.85, ground+1.66, yardTractor[2], 1.63, 1.08, 1.9, .76, .43, .08);
      yardSpots.forEach(([x,z,w,d], i) => {
        tintFloor(x,z,w,d,ground+.157,[0xffffff,0xb6b6bb,0xae8ad7,0xd6d6dc][i], .55);
        rectangle(processLines, x-w/2, z-d/2, x+w/2, z+d/2, ground+.18);
      });
    }

    for (const [z, b] of layout.docks) {
      const x = buildings[b].x1;
      for (const side of [-1, 1]) put(x+.12, 0, z+side*1.38, .31, 3.18, .19, .775, .38, .071);
      put(x+.12, 3.05, z, .34, .19, 2.89, .77, .38, .071);
      put(x+.9, ground+.17, z, 1.8, .06, 2.23, .922, .27, .035);
      const active = b === 0 ? z === inbound : z === outbound;
      if (active || Math.abs(Math.round(z*2)+b*7) % 13 < 2) {
        const focused = active && (view === 'cover' || (inboundView ? b === 0 : b === 1));
        put(x+trailerOffset, trailerBase, z, 15.6, trailerHeight, 2.55, focused ? .80 : .91, .44, .1);
        put(x+17.16, ground+.45, z, 2.25, 2.52, 2.37, .805, .39, .095);
        put(x+3.16, ground+.13, z, 3, 1.04, 2.17, .69, .31, .07);
      }
    }

    for (const spaces of [layout.trailers, layout.parking]) {
      for (const [x, z, width, length] of spaces) rectangle(yardLines, x-width/2, z-length/2, x+width/2, z+length/2, ground+.17);
    }
    layout.trailers.forEach((space, i) => {
      const [x, z, width, length] = space;
      const shownSpot = yardView ? yardSpots.indexOf(space) : -1;
      if (shownSpot === 1 || (shownSpot < 0 && (i * 19) % 23 < 12)) {
        put(x, ground+.37, z, width*.934, 3.45, length*.78, shownSpot === 1 ? .78 : .911, .35, .096);
      }
    });
    boxLayer(T, scene, boxes);
    markings(T, scene, laneLines, 0xa1a1a1, .51);
    markings(T, scene, yardLines, 0x9d9d9d, .48);
    markings(T, scene, structural, 0x9c9c9c, .37);
    markings(T, scene, processLines, 0x696969, .74);

    const vector = point => new T.Vector3(...point);
    // The callouts and traces explain operations over the measured floor and dock coordinates.
    const inboundPoints = [
      [driveX, ground+.25, inbound+29], [driveX, ground+.25, inbound+6],
      [driveX-5, ground+.22, inbound], [west.x1, .22, inbound],
      [west.x1-5, .22, inAisle], [slot[1], .26, inAisle]
    ];
    const outboundPoints = [
      [staging[1], .22, stagingZ-.84], [staging[1], .22, outAisle],
      [liftX, .22, outAisle], [east.x1-.8, .22, outbound], [east.x1+.8, .25, outbound]
    ];
    let anchors, routes;
    if (inboundView) {
      inboundPoints.unshift(
        [driveX-2.1, ground+.25, gateZ+14],
        [driveX-2.1, ground+.25, gateZ],
        [driveX, ground+.25, gateZ-9]
      );
      routes = [trace(T, scene, inboundPoints, .24)];
      anchors = [
        [driveX-2.1, trailerBase+trailerHeight, gateZ+14], [driveX+7, ground+3.05, gateZ],
        receivingPin, [receivingX, 1.306, receivingZ], slotPin
      ];
    } else if (outboundView) {
      routes = [
        trace(T, scene, [
          [pickLane[1], .24, outAisle], [packLane[1]-1.6, .24, outAisle],
          [packLane[1], .24, outAisle+.5], [packLane[1], .24, packZ-1.46]
        ], .20),
        trace(T, scene, [
          [packLane[1]+.6, .24, outAisle], [staging[1]-2, .24, outAisle],
          ...outboundPoints
        ], .24)
      ];
      anchors = [
        [pickLane[1], .042+pickLane[4], stockCenter(pickLane)], [packLane[1], 1.96, packZ-.68],
        stagingPin, handoffPin
      ];
    } else if (yardView) {
      const [reservedX,reservedZ] = yardSpots[2], [occupiedX,occupiedZ] = yardSpots[1];
      routes = [trace(T, scene, [
        [driveX-2.1,ground+.24,gateZ+14],[driveX,ground+.24,gateZ],
        [driveX,ground+.24,gateZ-12],[driveX,ground+.24,reservedZ+5],
        [driveX+6,ground+.24,reservedZ],[reservedX,ground+.25,reservedZ]
      ], .25), trace(T, scene, [
        [driveX+8.5,ground+.25,yardTractor[2]],[driveX,ground+.25,inbound+7],
        [driveX-5,ground+.25,inbound],[west.x1+.4,ground+.26,inbound]
      ], .20)];
      anchors = [
        [driveX-2.1,trailerBase+trailerHeight,gateZ+14], [driveX+7,ground+3.05,gateZ],
        [reservedX,ground+.18,reservedZ], [occupiedX,ground+3.82,occupiedZ], yardTractor
      ];
    } else {
      routes = [trace(T, scene, inboundPoints, .13), trace(T, scene, outboundPoints, .145)];
      anchors = [receivingPin, slotPin, stagingPin, loadingPin, handoffPin];
    }
    const animate = seconds => animateRoutes(routes, seconds);
    animate(0);
    return { scene, animate, anchors: anchors.map(vector) };
  }

  return { build };
})();
