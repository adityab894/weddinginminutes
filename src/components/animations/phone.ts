import * as T from 'three'

// Dimensions are in handset widths. The front glass sits at z = 0, so the
// native video plane and camera share the same centre and perspective.
export function createPhone(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera((2 * Math.atan(1.25 / 5) * 180) / Math.PI, 2 / 2.5, 1, 10)
  camera.position.z = 5
  const body = new T.Group()
  scene.add(body)

  const titanium = new T.MeshPhongMaterial({ color: 0xd9b38f, specular: 0xffefdb, shininess: 28 })
  const polish = new T.MeshPhongMaterial({ color: 0xffdfac, specular: 0xffffff, shininess: 70 })
  const inset = new T.MeshPhongMaterial({ color: 0x44322c, shininess: 20 })
  function rounded(width: number, height: number, radius: number, depth: number, bevel: number) {
    const x = width / 2 - radius,
      y = height / 2 - radius,
      r = radius - bevel
    const shape = new T.Shape()
    shape.absarc(x, y, r, 0, Math.PI / 2, false)
    shape.absarc(-x, y, r, Math.PI / 2, Math.PI, false)
    shape.absarc(-x, -y, r, Math.PI, Math.PI * 1.5, false)
    shape.absarc(x, -y, r, Math.PI * 1.5, 2 * Math.PI, false)
    shape.closePath()
    return new T.ExtrudeGeometry(shape, {
      depth: depth - bevel * 2,
      bevelSegments: 3,
      bevelSize: bevel,
      bevelThickness: bevel,
      curveSegments: 10,
    }).translate(0, 0, -depth / 2 + bevel)
  }
  function add(geometry: T.BufferGeometry, material: T.Material, z: number) {
    const part = new T.Mesh(geometry, material)
    part.position.z = z
    body.add(part)
    return part
  }
  add(rounded(1, 2.07, 0.157, 0.114, 0.013), titanium, -0.061)
  add(rounded(0.989, 2.059, 0.152, 0.012, 0.004), polish, -0.008)
  for (const [side, y, length] of [
    [1, 0.23, 0.25],
    [-1, 0.53, 0.095],
    [-1, 0.32, 0.16],
    [-1, 0.11, 0.16],
  ]) {
    for (const border of [true, false]) {
      const size = border ? 0.054 : 0.043
      const key = add(
        rounded(size, length + (border ? 0.01 : 0), size / 2, 0.012, 0.004),
        border ? inset : polish,
        -0.061,
      )
      key.rotation.y = (side * Math.PI) / 2
      key.position.x = side * (border ? 0.497 : 0.505)
      key.position.y = y
    }
  }
  scene.add(new T.AmbientLight(0xffeee3, 0.84))
  for (const [x, y, z, power] of [
    [2, 3, 2, 2.1],
    [-3, 1, 1, 1.9],
    [1, -3, -2, 2.4],
  ]) {
    const light = new T.DirectionalLight(0xfff6e7, power)
    light.position.set(x, y, z)
    scene.add(light)
  }
  let width = 0
  return {
    draw(pitch: number, yaw: number, roll: number, phoneWidth: number) {
      const pixels = Math.round(phoneWidth * Math.min(window.devicePixelRatio, 1.6))
      if (width !== pixels) {
        width = pixels
        renderer.setSize(2 * pixels, Math.round(2.5 * pixels), false)
      }
      // CSS has a downward y axis, so pitch and roll have opposite signs.
      body.rotation.set(-pitch, yaw, -roll, 'YXZ')
      renderer.render(scene, camera)
    },
    dispose() {
      body.traverse((part) => {
        if (part instanceof T.Mesh) part.geometry.dispose()
      })
      for (const material of [titanium, polish, inset]) material.dispose()
      renderer.dispose()
    },
  }
}
