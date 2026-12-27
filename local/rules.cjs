'use strict'
const text = value => typeof value === 'string' && !!value.trim()
const email = value => text(value) && /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(value)

function inspectRow(r, warn, accepted) {
  if (!text(r.name) || r.name.trim().length<2) warn("nome")
  if (!email(r.email)) warn("email")
  if (Object.keys(r).some(k=>!["name","email"].includes(k))) warn("campo_extra")
  if (typeof r.name==="string" && r.name.trim()!==r.name) warn("espacos")
  return String(r.email).trim().toLowerCase()
}

function aggregate(rows) {
  return {domains:new Set(rows.map(r=>r.email.split("@")[1].toLowerCase())).size}
}

const example = {
  "name": "Nome Exemplo",
  "email": "exemplo@example.org"
}
module.exports = {inspectRow, aggregate, example}
