import { test } from 'node:test'
import assert from 'node:assert/strict'
import { example, validate } from './server/domain.mjs'

const copy = () => structuredClone(example)

test('Acepta un espacio válido', () => {
    assert.equal(validate(copy()), undefined)
})
test('Rechaza una sesión de un proyecto que no existe', () => {
    const d = copy(); d.sessions[0].projectId = 'otro'
    assert.match(validate(d), /sesión/)
})
test('Rechaza duraciones fuera de 1 a 1440 minutos', () => {
    for (const minutes of [0, 1441]) {
        const d = copy(); d.sessions[0].minutes = minutes
        assert.match(validate(d), /sesión/)
    }
})
test('Rechaza un presupuesto menor a 0,5 horas', () => {
    const d = copy(); d.projects[0].budget = 0.4
    assert.match(validate(d), /presupuesto/)
})
test('Rechaza fechas inexistentes', () => {
    const d = copy(); d.sessions[0].date = '2026-02-30'
    assert.match(validate(d), /sesión/)
})