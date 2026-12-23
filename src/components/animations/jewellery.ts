import * as T from 'three'

// A lathed comfort-fit band with polished edges and a vaulted outer face.
function band(radius: number, width: number) {
  const points = [
    [-0.04, -0.7],
    [-0.02, -0.96],
    [0.015, -1],
    [0.04, -0.91],
    [0.06, -0.6],
    [0.073, 0],
    [0.06, 0.6],
    [0.04, 0.91],
    [0.015, 1],
    [-0.02, 0.96],
    [-0.04, 0.7],
    [-0.05, 0],
    [-0.04, -0.7],
  ]
  return new T.LatheGeometry(
    points.map(([x, y]) => new T.Vector2(radius + x, y * width)),
    128,
  )
}
function studio() {
  const w = 256,
    h = 128,
    bytes = new Uint8Array(w * h * 4)
  for (let i = 0; i < w * h; i++) {
    const x = (i % w) / w,
      y = Math.floor(i / w) / h
    const strip = (p: number, width: number) => Math.exp(-(((x - p) / width) ** 2))
    const light = Math.min(
      1,
      0.13 +
        0.17 * y +
        0.5 * Math.cos(7 * y) ** 24 +
        0.96 * strip(0.22, 0.045) +
        strip(0.62, 0.05) +
        0.7 * strip(0.89, 0.012),
    )
    bytes.set([255 * light, 235 * light, 210 * light, 255], 4 * i)
  }
  const map = new T.DataTexture(bytes, w, h)
  map.mapping = T.EquirectangularReflectionMapping
  map.needsUpdate = true
  return map
}
export function createRings(box: HTMLElement) {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(34, 4 / 3, 0.1, 25)
  camera.position.z = 6.75
  const env = studio()
  scene.environment = env
  const gold = new T.MeshStandardMaterial({
    color: 0xffc366,
    metalness: 0.94,
    roughness: 0.17,
    envMapIntensity: 2.3,
  })
  const bright = new T.MeshStandardMaterial({
    color: 0xffe4ae,
    metalness: 0.88,
    roughness: 0.1,
    envMapIntensity: 2.7,
  })
  const gem = new T.MeshStandardMaterial({
    color: 0xf1f8ff,
    metalness: 0.54,
    roughness: 0.07,
    flatShading: true,
    envMapIntensity: 1.65,
  })
  const group = new T.Group()
  scene.add(group)
  function mesh(
    parent: T.Object3D,
    geometry: T.BufferGeometry,
    material: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const m = new T.Mesh(geometry, material)
    m.position.set(x, y, z)
    parent.add(m)
    return m
  }
  const first = mesh(group, band(1, 0.17), gold, -0.64, 0, 0)
  first.rotation.x = 1.14
  for (const y of [-0.116, 0.116])
    mesh(first, new T.TorusGeometry(1.055, 0.012, 8, 112), bright, 0, y, 0).rotation.x = Math.PI / 2
  const second = mesh(group, band(0.9, 0.085), bright, 0.64, 0, 0)
  second.rotation.x = -0.73
  const jewel = new T.Group()
  second.add(jewel)
  jewel.rotation.x = -Math.PI / 2
  jewel.position.z = -0.94
  mesh(jewel, new T.CylinderGeometry(0.257, 0.105, 0.17, 12), gold, 0, 0.075, 0)
  mesh(jewel, new T.CylinderGeometry(0.16, 0.29, 0.155, 12), gem, 0, 0.235, 0)
  const stones = new T.OctahedronGeometry(0.048, 0)
  for (let i = -9; i <= 9; i++) {
    if (Math.abs(i) < 3) continue
    const a = i * 0.122
    mesh(second, stones, gem, 0.968 * Math.sin(a), 0, -0.968 * Math.cos(a))
  }
  const lamp = new T.DirectionalLight(0xffefd6, 3.5)
  lamp.position.set(2, 4, 3)
  scene.add(lamp)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let x = 0,
    y = 0,
    frame = 0,
    active = false,
    scroll = 0
  function draw(now: number) {
    const t = motion.matches ? 0 : now * 0.0006
    const tilt = motion.matches ? 0 : scroll * 0.3 + x * 0.35
    group.rotation.set(0.08 + Math.sin(t) * 0.09 + y * 0.3, 0.23 + tilt, -0.25 + 0.09 * Math.cos(t))
    renderer.render(scene, camera)
  }
  function loop(now: number) {
    draw(now)
    if (active && !motion.matches) frame = requestAnimationFrame(loop)
  }
  function update() {
    cancelAnimationFrame(frame)
    if (active) loop(performance.now())
  }
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7))
    renderer.setSize(box.clientWidth, box.clientHeight, false)
    update()
  }
  function move(e: PointerEvent) {
    if (motion.matches) return
    const b = box.getBoundingClientRect()
    x = (e.clientX - b.left) / b.width - 0.5
    y = (e.clientY - b.top) / b.height - 0.5
  }
  function reset() {
    x = y = 0
  }
  function measure() {
    if (active && !motion.matches) scroll = box.getBoundingClientRect().top / innerHeight - 0.5
  }
  const size = new ResizeObserver(resize)
  size.observe(box)
  box.addEventListener('pointermove', move)
  box.addEventListener('pointerleave', reset)
  window.addEventListener('scroll', measure, { passive: true })
  motion.addEventListener('change', update)
  box.append(renderer.domElement)
  box.classList.add('rendered')
  resize()
  return {
    visible(on: boolean) {
      active = on
      measure()
      update()
    },
    destroy() {
      active = false
      cancelAnimationFrame(frame)
      size.disconnect()
      window.removeEventListener('scroll', measure)
      box.removeEventListener('pointermove', move)
      box.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', update)
      scene.traverse((m) => {
        if (m instanceof T.Mesh) m.geometry.dispose()
      })
      for (const material of [gold, bright, gem, env]) material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      box.classList.remove('rendered')
    },
  }
}
