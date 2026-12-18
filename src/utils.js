import fs from "node:fs"
import path from "node:path"

export function padZero(value) {
  if (typeof value !== "string" && typeof value !== "number") return
  return String(value).padStart(2, "0")
}

export function equals(value, otherValue) {
  return JSON.stringify(value) === JSON.stringify(otherValue)
}

export function subtract(items, otherItems) {
  return items.filter(
    (item) => !otherItems.some((otherItem) => equals(item, otherItem))
  )
}

export function strike(text) {
  return [...text].map((char) => `${char}\u0336`).join("")
}

export function loadJson(file) {
  if (!fs.existsSync(file)) return null

  return JSON.parse(fs.readFileSync(file, "utf8").trim())
}

export function saveJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify(value))
}
