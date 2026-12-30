import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
const campos = [...html.matchAll(/<input .*?value="([\d.]+)"/g)]
  .map(([, valor]) => ({ valueAsNumber: Number(valor) }))
const eventos = {}
const formulario = {
  querySelectorAll: () => campos,
  addEventListener: (tipo, fn) => { eventos[tipo] = fn }
}
const salida = {}
const document = { querySelector: selector => ({ '#datos': formulario, '#resultado': salida })[selector] }
const autonomia = runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1] + '\nautonomia',
  { document, queueMicrotask })

test('ejemplo, actualización y restablecimiento', async () => {
  assert.equal(salida.value, '7,2 h')
  campos[1].valueAsNumber = 0
  eventos.input()
  assert.match(salida.value, /0 W/)
  eventos.reset()
  campos[1].valueAsNumber = 75
  await Promise.resolve()
  assert.equal(salida.value, '7,2 h')
})

test('eficiencia completa, parcial y capacidad cero', () => {
  assert.equal(autonomia(125, 12.5, 100), 10)
  assert.equal(autonomia(125, 12.5, 75), 7.5)
  assert.equal(autonomia(0, 5, 90), 0)
})

test('sin carga no se calcula una duración finita', () => {
  for (const wh of [0, 600]) assert.throws(() => autonomia(wh, 0, 90), /0 W/)
})

test('rechaza eficiencias inválidas', () => {
  for (const p of [0, -1, 100.01, NaN, Infinity, undefined])
    assert.throws(() => autonomia(600, 75, p), /eficiencia/)
})

test('rechaza capacidad y potencia negativas o no finitas', () => {
  for (const n of [-1, NaN, Infinity]) {
    assert.throws(() => autonomia(n, 5, 90), /capacidad/)
    assert.throws(() => autonomia(50, n, 90), /potencia/)
  }
})
