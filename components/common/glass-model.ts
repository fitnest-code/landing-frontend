import {
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Timer,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { LOGO_MARK } from "@/lib/constants/logo-mark";

/** The canvas is this much larger than the drawing, so the turning glass is not cut at its edges. */
const MODEL_MARGIN = 1.3;
/** The drawing of GlassNumber (1080 × 540) in scene units. */
const WIDTH = 10.8;
const HEIGHT = 5.4;
const CAMERA_DISTANCE = 14;
const TEXTURE_SCALE = 2;
const MARK_SCALE = 0.128;

/** Solid glass made from the logo's own outline, centred on its middle. */
function glassMark() {
  const outline = LOGO_MARK.map((d) => `<path d="${d}"/>`).join("");
  const { paths } = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg">${outline}</svg>`);
  const material = new MeshPhysicalMaterial({
    transmission: 1,
    roughness: 0,
    ior: 1.45,
    thickness: 1.6,
    dispersion: 0.4,
    clearcoat: 1,
    envMapIntensity: 2.2,
  });
  const mark = new Group();
  for (const shape of paths.flatMap((path) => SVGLoader.createShapes(path))) {
    const geometry = new ExtrudeGeometry(shape, {
      depth: 3.4,
      bevelThickness: 0.9,
      bevelSize: 0.55,
      bevelOffset: -0.55,
      bevelSegments: 8,
      curveSegments: 20,
    });
    geometry.translate(-19, -19, -1.7);
    // SVG counts down from the top. A half turn keeps the outside of the shape outside; a mirror would not.
    geometry.rotateX(Math.PI);
    mark.add(new Mesh(geometry, material));
  }
  return { mark, material };
}

/** Draws "404" with the FitNest figure as turning glass in front of it. Returns how to stop it. Throws without WebGL. */
export function startGlassModel(canvas: HTMLCanvasElement, still: boolean) {
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  const camera = new PerspectiveCamera(
    (2 * Math.atan((HEIGHT * MODEL_MARGIN) / 2 / CAMERA_DISTANCE) * 180) / Math.PI,
    WIDTH / HEIGHT,
    0.1,
    50,
  );
  camera.position.z = CAMERA_DISTANCE;

  const scene = new Scene();
  const background = new Color();
  scene.background = background;
  const room = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.03);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();

  const drawing = document.createElement("canvas");
  drawing.width = WIDTH * 100 * TEXTURE_SCALE;
  drawing.height = HEIGHT * 100 * TEXTURE_SCALE;
  const texture = new CanvasTexture(drawing);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  const digits = new Mesh(new PlaneGeometry(WIDTH, HEIGHT), new MeshBasicMaterial({ map: texture }));
  scene.add(digits);

  /** The same digits and colours as the drawing under the canvas. */
  const paint = () => {
    const style = getComputedStyle(canvas);
    const behind = style.getPropertyValue("--behind").trim();
    const context = drawing.getContext("2d");
    if (!context) return;
    background.set(behind);
    context.setTransform(TEXTURE_SCALE, 0, 0, TEXTURE_SCALE, 40 * TEXTURE_SCALE, 20 * TEXTURE_SCALE);
    context.fillStyle = behind;
    context.fillRect(-40, -20, 1080, 540);
    context.fillStyle = style.getPropertyValue("--digits").trim();
    context.font = `600 600px ${style.fontFamily}`;
    context.letterSpacing = "-14px";
    context.textAlign = "center";
    context.fillText("404", 500, 452);
    texture.needsUpdate = true;
  };
  paint();

  // Bright glints on the rounded edges.
  for (const [x, y, z] of [
    [-5, 6, 5],
    [6, 3, 4],
  ]) {
    const light = new DirectionalLight(0xffffff, 5);
    light.position.set(x, y, z);
    scene.add(light);
  }

  const { mark, material } = glassMark();
  mark.position.z = 1.3;
  scene.add(mark);

  const timer = new Timer();
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  const draw = () => {
    timer.update();
    const time = timer.getElapsed();
    const ease = 1 - Math.exp(-4 * timer.getDelta());
    eased.x += (pointer.x - eased.x) * ease;
    eased.y += (pointer.y - eased.y) * ease;
    // It arrives with one full turn, then keeps swaying.
    const arrive = still ? 1 : 1 - (1 - Math.min(time / 1.8, 1)) ** 3;
    mark.scale.setScalar(MARK_SCALE * (0.3 + 0.7 * arrive));
    mark.rotation.y = (still ? -0.45 : Math.sin(time * 0.7) * 0.4) + eased.x * 0.35 - (1 - arrive) * Math.PI * 2;
    mark.rotation.x = (still ? 0.12 : Math.sin(time * 0.5) * 0.12) + eased.y * 0.25;
    mark.position.x = eased.x * 1.6;
    renderer.render(scene, camera);
  };

  const resize = () => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    if (still) draw();
  };
  const follow = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  // Off screen it does not draw, to spare the battery.
  const sight = new IntersectionObserver(([entry]) => {
    if (!still) renderer.setAnimationLoop(entry.isIntersecting ? draw : null);
  });
  sight.observe(canvas);
  const theme = new MutationObserver(() => {
    paint();
    if (still) draw();
  });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  if (!still) window.addEventListener("pointermove", follow);

  return () => {
    renderer.setAnimationLoop(null);
    sizes.disconnect();
    sight.disconnect();
    theme.disconnect();
    window.removeEventListener("pointermove", follow);
    for (const part of mark.children) (part as Mesh).geometry.dispose();
    material.dispose();
    digits.geometry.dispose();
    digits.material.dispose();
    texture.dispose();
    environment.dispose();
    timer.dispose();
    renderer.dispose();
  };
}
