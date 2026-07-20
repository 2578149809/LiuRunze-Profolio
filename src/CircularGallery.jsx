import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl';
import { useEffect, useRef } from 'react';
import './CircularGallery.css';

const lerp = (a, b, t) => a + (b - a) * t;

class GalleryMedia {
  constructor({ gl, geometry, scene, image, index, length, screen, viewport, bend, borderRadius }) {
    this.gl = gl;
    this.geometry = geometry;
    this.scene = scene;
    this.image = image;
    this.index = index;
    this.length = length;
    this.screen = screen;
    this.viewport = viewport;
    this.bend = bend;
    this.borderRadius = borderRadius;
    this.extra = 0;
    this.createShader();
    this.createMesh();
    this.onResize({ screen, viewport });
  }

  createShader() {
    const texture = new Texture(this.gl, { generateMipmaps: true });
    this.program = new Program(this.gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        varying vec2 vUv;

        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }

        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 coverUv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
          vec4 color = texture2D(tMap, coverUv);
          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          float alpha = 1.0 - smoothstep(-0.002, 0.002, d);
          gl_FragColor = vec4(color.rgb, color.a * alpha);
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uImageSizes: { value: [1, 1] },
        uPlaneSizes: { value: [1, 1] },
        uBorderRadius: { value: this.borderRadius }
      },
      transparent: true
    });

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = this.image;
    img.onload = () => {
      texture.image = img;
      this.program.uniforms.uImageSizes.value = [img.naturalWidth, img.naturalHeight];
    };
  }

  createMesh() {
    this.plane = new Mesh(this.gl, { geometry: this.geometry, program: this.program });
    this.plane.setParent(this.scene);
  }

  onResize({ screen, viewport }) {
    this.screen = screen || this.screen;
    this.viewport = viewport || this.viewport;
    const scale = this.screen.height / 980;
    this.plane.scale.y = (this.viewport.height * (468 * scale)) / this.screen.height;
    this.plane.scale.x = (this.viewport.width * (684 * scale)) / this.screen.width;
    this.plane.program.uniforms.uPlaneSizes.value = [this.plane.scale.x, this.plane.scale.y];
    this.padding = 1.2;
    this.width = this.plane.scale.x + this.padding;
    this.widthTotal = this.width * this.length;
    this.x = this.width * this.index;
  }

  update(scroll, direction) {
    this.plane.position.x = this.x - scroll.current - this.extra;
    const x = this.plane.position.x;
    const half = this.viewport.width / 2;

    if (this.bend === 0) {
      this.plane.position.y = 0;
      this.plane.rotation.z = 0;
    } else {
      const bend = Math.abs(this.bend);
      const radius = (half * half + bend * bend) / (2 * bend);
      const effectiveX = Math.min(Math.abs(x), half);
      const arc = radius - Math.sqrt(radius * radius - effectiveX * effectiveX);
      this.plane.position.y = this.bend > 0 ? -arc : arc;
      this.plane.rotation.z = (this.bend > 0 ? -1 : 1) * Math.sign(x) * Math.asin(effectiveX / radius);
    }

    const planeOffset = this.plane.scale.x / 2;
    const viewportOffset = this.viewport.width / 2;
    const before = this.plane.position.x + planeOffset < -viewportOffset;
    const after = this.plane.position.x - planeOffset > viewportOffset;
    if (direction === 'right' && before) this.extra -= this.widthTotal;
    if (direction === 'left' && after) this.extra += this.widthTotal;
  }
}

class GalleryApp {
  constructor(container, { items, bend = 2.4, borderRadius = 0.045, scrollSpeed = 2, scrollEase = 0.05 }) {
    this.container = container;
    this.items = items.concat(items);
    this.bend = bend;
    this.borderRadius = borderRadius;
    this.scrollSpeed = scrollSpeed;
    this.scroll = { ease: scrollEase, current: 0, target: 0, last: 0 };
    this.createRenderer();
    this.createCamera();
    this.scene = new Transform();
    this.geometry = new Plane(this.gl, { heightSegments: 1, widthSegments: 1 });
    this.onResize();
    this.medias = this.items.map((item, index) => new GalleryMedia({
      gl: this.gl,
      geometry: this.geometry,
      scene: this.scene,
      image: item.image,
      index,
      length: this.items.length,
      screen: this.screen,
      viewport: this.viewport,
      bend: this.bend,
      borderRadius: this.borderRadius
    }));
    this.addEvents();
    this.update();
  }

  createRenderer() {
    this.renderer = new Renderer({ alpha: true, antialias: true, dpr: Math.min(window.devicePixelRatio || 1, 2) });
    this.gl = this.renderer.gl;
    this.gl.clearColor(0, 0, 0, 0);
    this.container.appendChild(this.gl.canvas);
  }

  createCamera() {
    this.camera = new Camera(this.gl);
    this.camera.fov = 45;
    this.camera.position.z = 20;
  }

  onResize = () => {
    this.screen = { width: this.container.clientWidth, height: this.container.clientHeight };
    this.renderer.setSize(this.screen.width, this.screen.height);
    this.camera.perspective({ aspect: this.screen.width / this.screen.height });
    const fov = (this.camera.fov * Math.PI) / 180;
    const height = 2 * Math.tan(fov / 2) * this.camera.position.z;
    this.viewport = { width: height * this.camera.aspect, height };
    this.medias?.forEach(media => media.onResize({ screen: this.screen, viewport: this.viewport }));
  };

  onWheel = event => {
    this.scroll.target += (event.deltaY > 0 ? this.scrollSpeed : -this.scrollSpeed) * 0.42;
  };

  onPointerDown = event => {
    this.isDown = true;
    this.startX = event.clientX ?? event.touches?.[0]?.clientX ?? 0;
    this.startScroll = this.scroll.target;
  };

  onPointerMove = event => {
    if (!this.isDown) return;
    const x = event.clientX ?? event.touches?.[0]?.clientX ?? 0;
    this.scroll.target = this.startScroll + (this.startX - x) * 0.018 * this.scrollSpeed;
  };

  onPointerUp = () => {
    this.isDown = false;
  };

  addEvents() {
    this.container.addEventListener('wheel', this.onWheel, { passive: true });
    this.container.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('resize', this.onResize);
  }

  update = () => {
    this.scroll.current = lerp(this.scroll.current, this.scroll.target, this.scroll.ease);
    const direction = this.scroll.current > this.scroll.last ? 'right' : 'left';
    this.medias?.forEach(media => media.update(this.scroll, direction));
    this.renderer.render({ scene: this.scene, camera: this.camera });
    this.scroll.last = this.scroll.current;
    this.raf = requestAnimationFrame(this.update);
  };

  destroy() {
    cancelAnimationFrame(this.raf);
    this.container.removeEventListener('wheel', this.onWheel);
    this.container.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('resize', this.onResize);
    this.renderer.gl.canvas.remove();
  }
}

export default function CircularGallery(props) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || !props.items?.length) return undefined;
    const app = new GalleryApp(ref.current, props);
    return () => app.destroy();
  }, [props.items, props.bend, props.borderRadius, props.scrollSpeed, props.scrollEase]);

  return <div className="circular-gallery" ref={ref} aria-label="横向滚动图片展示栏" />;
}
