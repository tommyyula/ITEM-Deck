/* One automatic Three.js presentation for the cover and warehouse modules. */
(() => {
  'use strict';

  const base = new URL('.', document.currentScript.src);
  const coverLabels = [
    ['入库', 'Inbound', 72, -43],
    ['智能上架', 'Smart Slotting', 12, -65],
    ['按约备货', 'Pre-staging', -45, 33],
    ['整托直装', 'Pick To Load', -101, -80, -46, -76],
    ['出库交接', 'Outbound Handoff', 31, -49, 31, 93]
  ];
  const shots = {
    cover: {
      target: [27, .8, 5], angle: .64, tilt: .93, distance: 446, shift: [.106, .052],
      labelBounds: [.41, .986, .105, .86], pins: coverLabels
    },
    inbound: {
      target: [-12, .8, 27], angle: .51, tilt: .91, distance: 470, shift: [.148, .012],
      labelBounds: [.36, .965, .27, .91],
      pins: [[null,null,5,39], [null,null,37,-18], [null,null,27,-36],
        [null,null,-26,-33], [null,null,0,-29]]
    },
    outbound: {
      target: [85, .8, -4], angle: 1.27, tilt: .96, distance: 402, shift: [-.125, .029],
      labelBounds: [.065, .655, .27, .766], first: 3,
      pins: [[null,null,-10,-34], [null,null,-22,-34], [null,null,25,-33], [null,null,18,34]]
    },
    'cross-dock': {
      target: [0, .25, -2.4], angle: .57, tilt: .90, distance: 69, shift: [-.184, -.018],
      labelBounds: [.06, .65, .28, .83],
      pins: [['收货区', 'Receiving', -34, -45], [null,null,10,-32],
        ['出库暂存','Outbound staging',24,-47], ['存储区','Storage',10,-32]]
    },
    parcel: {
      target: [.10, .86, .04], angle: .51, tilt: .88, distance: 18, shift: [-.172, .012],
      labelBounds: [.064, .6, .29, .66],
      pins: [[null,null,-38,-23], [null,null,22,-28], [null,null,51,-40], [null,null,2,-31]]
    },
    slotting: {
      target: [119, .65, -33], angle: .96, tilt: .77, distance: 112, shift: [-.155, -.038],
      labelBounds: [.055, .65, .282, .825], named: 4,
      pins: [[null,null,18,-32], [null,null,9,-39], [null,null,28,28], [null,null,-25,-35],
        ['库区 A','Zone A',-27,34], ['库区 B','Zone B',-24,34]]
    },
    yard: {
      target: [8, .8, 49], angle: .82, tilt: .91, distance: 395, shift: [-.083, .013],
      pins: []
    },
    returns: {
      target: [121, .72, -29.5], angle: 1.24, tilt: .96, distance: 124, shift: [-.155, -.043],
      labelBounds: [.07, .648, .275, .845],
      pins: [[null,null,31,27], [null,null,-23,-40], [null,null,37,-42], [null,null,-7,-36]]
    }
  };
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  function load(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL(path, base);
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  let engine;
  function mount(root) {
    const view = root.dataset.warehouseView || 'cover';
    const shot = shots[view];
    const labels = shot.pins;
    const still = new URLSearchParams(location.search).has('still');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const canvas = root.querySelector('canvas');
    const layer = root.querySelector('.warehouse-labels');
    const markers = labels.map(([name], i) => {
      const marker = document.createElement('div');
      marker.className = 'warehouse-marker';
      const caption = document.createElement('span');
      const named = shot.named !== undefined && i >= shot.named;
      caption.className = view === 'cover' || named || name ? 'warehouse-pin' : 'warehouse-pin warehouse-pin-number';
      const text = document.createTextNode('');
      if (!named) {
        const order = document.createElement('i');
        order.textContent = String(i + (shot.first || 1)).padStart(2, '0');
        caption.append(order);
      }
      caption.append(text);
      marker.append(caption);
      layer.append(marker);
      return { marker, caption, text };
    });

    let renderer, scene, camera, anchors, animate, projected, observer;
    let width = 0, height = 0, raf = 0, last = 0, seconds = 0, renderedAt = -1;
    let visible = false, failed = false, resizePending = true, preparing;
    const [tx, ty, tz] = shot.target;
    const lens = 30;

    function placeLabels() {
      if (!markers.length) return;
      const used = [];
      const compact = width < 680;
      const [l, r, t, b] = shot.labelBounds;
      const leftBound = compact ? 9 : width * l;
      const rightBound = compact ? width - 9 : width * r;
      const topBound = height * (compact ? .07 : t);
      const bottomBound = height * (compact ? .65 : b);
      for (const [i, { marker, caption }] of markers.entries()) {
        projected.copy(anchors[i]).project(camera);
        const x = (1 + projected.x) * width / 2;
        const y = (1 - projected.y) * height / 2;
        const [, , ox, oy, narrowX = ox, narrowY = oy] = labels[i];
        const w = caption.offsetWidth, h = caption.offsetHeight;
        const left = clamp(x + (compact ? narrowX * .65 : ox) - w / 2, leftBound, rightBound - w);
        let top = clamp(y + (compact ? narrowY * .74 : oy) - h / 2, topBound, bottomBound - h);
        for (const rect of used) {
          if (left + w + 7 > rect.left && left < rect.right + 7 && top + h + 6 > rect.top && top < rect.bottom + 6) {
            top = Math.max(topBound, rect.top - h - 7);
          }
        }
        used.push({ left, right: left + w, top, bottom: top + h });
        const endX = clamp(x, left + 4, left + w - 4);
        const endY = clamp(y, top, top + h);
        marker.style.transform = `translate(${x}px,${y}px)`;
        marker.style.setProperty('--px', `${left - x}px`);
        marker.style.setProperty('--py', `${top - y}px`);
        marker.style.setProperty('--wire', `${Math.hypot(endX - x, endY - y)}px`);
        marker.style.setProperty('--angle', `${Math.atan2(endY - y, endX - x)}rad`);
      }
    }

    function render(now) {
      raf = 0;
      if (!visible || document.hidden || failed || !width || !height) return;
      const motion = !still && !reduced.matches;
      if (motion && last) seconds += Math.min(.06, (now - last) / 1000);
      last = now;
      if (resizePending || (motion && seconds - renderedAt >= 1 / 30)) {
        const theta = shot.angle + .022 * Math.sin(seconds * .29);
        const distance = width < 680 ? 548 : shot.distance;
        const radius = distance * Math.sin(shot.tilt);
        camera.position.set(tx + radius * Math.sin(theta), ty + distance * Math.cos(shot.tilt), tz + radius * Math.cos(theta));
        camera.lookAt(tx, ty, tz);
        camera.updateMatrixWorld();
        animate(seconds);
        renderer.render(scene, camera);
        placeLabels();
        if (root.dataset.warehouse !== 'ready') root.dataset.warehouse = 'ready';
        resizePending = false;
        renderedAt = seconds;
      }
      if (motion) schedule();
    }

    function schedule() {
      if (!raf && visible && renderer && !document.hidden && !failed) raf = requestAnimationFrame(render);
    }

    function resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h || (w === width && h === height)) return;
      width = w;
      height = h;
      const compact = w < 680;
      const aspect = w / h;
      const fit = Math.max(1, (compact ? 1.46 : 1.38) / aspect);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.fov = 360 / Math.PI * Math.atan(Math.tan(lens * Math.PI / 360) * fit);
      camera.setViewOffset(w, h, compact ? 0 : -w * shot.shift[0], h * (compact ? .168 : shot.shift[1]), w, h);
      resizePending = true;
      schedule();
    }

    function unavailable() {
      failed = true;
      observer?.disconnect();
      root.dataset.warehouse = 'unavailable';
    }

    async function prepare() {
      try {
        engine ||= Promise.all([
          load('../tools/twin/three.min.js'), load('warehouse-layout.js'), load('warehouse-scene.js?v=cross-dock-racks')
        ]);
        await engine;
        const T = window.THREE;
        const context = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' });
        if (!context) {
          unavailable();
          return;
        }
        renderer = new T.WebGLRenderer({ canvas, context });
        if (view === 'parcel') {
          renderer.shadowMap.enabled = true;
          renderer.shadowMap.type = T.PCFSoftShadowMap;
        }
        ({ scene, animate, anchors } = window.WarehouseScene.build(T, window.WarehouseLayout, view));
        camera = new T.PerspectiveCamera(lens, 1, 6, 2400);
        projected = new T.Vector3();
        observer = new ResizeObserver(resize);
        observer.observe(canvas);
        canvas.addEventListener('webglcontextlost', unavailable);
        resize();
      } catch (error) {
        console.warn('Warehouse cover could not initialize', error);
        unavailable();
      }
    }

    function localize() {
      const column = /^en/i.test(document.documentElement.lang) ? 1 : 0;
      markers.forEach(({ text }, i) => { const source = labels[i][column] || ''; text.data = document.documentElement.lang === 'ja' ? window.deckJapanese[source] || source : source; });
      resizePending = true;
      schedule();
    }
    localize();
    // The slide can mount before the deck applies its saved language.
    new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    document.addEventListener('visibilitychange', () => { last = 0; schedule(); });
    reduced.addEventListener('change', () => { last = 0; schedule(); });
    return {
      show() {
        visible = true;
        resizePending = true;
        preparing ||= prepare();
        schedule();
      },
      hide() {
        visible = false;
        last = 0;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      }
    };
  }

  window.WarehouseCover = { mount };
})();
