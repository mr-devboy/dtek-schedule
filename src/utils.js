export function padZero(value) {
  if (typeof value !== "string" && typeof value !== "number") return
  return String(value).padStart(2, "0")
}
