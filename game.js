async function start() {
  const canvas = document.getElementById('canvas')
  const ctx = canvas.getContext('2d')
  const song = new Audio('sounds/one_by_one.mp3')
  const crowd = new Audio('sounds/crowd.mp3')
  const images = [
    'abbath_guitar.png', 'abbath_guitar_walk.png', 'abbath_guitar_horn.png',
    'abbath_guitar_slam.png', 'drummer_1.png', 'drummer_2.png', 'Immortal.gif'
  ].map(name => {
    const image = new Image()
    image.src = 'images/' + name
    return image
  })

  const response = await fetch('crab.wasm')
  const { instance } = await WebAssembly.instantiate(await response.arrayBuffer())
  await Promise.all(images.map(image => image.decode()))
  const wasm = instance.exports
  wasm.__wasm_call_ctors()
  const state = wasm.blood_alloc(4 * 4, 4)
  const buffer = wasm.blood_alloc(60 * 4, 4)
  const commands = new Int32Array(wasm.memory.buffer, buffer, 60)
  const send = code => wasm.crab_event(state, 4, code)
  send(0)
  song.onplaying = () => send(2)
  song.onended = () => {
    song.currentTime = 0
    song.pause()
    send(1)
  }
  window.addEventListener('keydown', event => {
    const keys = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }
    const audio = send(keys[event.key] || -1)
    if (audio & 1) song.play()
    if (audio & 2) crowd.play()
  }, true)

  ctx.strokeStyle = 'white'
  ctx.lineWidth = 3
  function render() {
    const length = wasm.crab_frame(state, 4, buffer, 60, Math.random() * 1000000)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < length; i += 5) {
      const [op, x, y, w, h] = commands.subarray(i, i + 5)
      if (op >= 0) ctx.drawImage(images[op], x, y)
      if (op === -1) ctx.fillRect(x, y, w, h)
      if (op === -2) {
        ctx.beginPath()
        ctx.arc(x, y, w, 0, Math.PI * 2, true)
        ctx.stroke()
      }
      if (op === -3) {
        const pixels = ctx.getImageData(x, y, w, h)
        const data = pixels.data
        for (let j = 0; j < data.length; j += 4) {
          data[j] = 255 - data[j]
          data[j + 1] = 255 - data[j + 1]
          data[j + 2] = 255 - data[j + 2]
        }
        ctx.putImageData(pixels, x, y)
      }
    }
    requestAnimationFrame(render)
  }
  requestAnimationFrame(render)
}

start().catch(error => {
  document.querySelector('.wrapper p').textContent = 'Could not load the game. Serve this folder over HTTP and check crab.wasm.'
  console.error(error)
})
