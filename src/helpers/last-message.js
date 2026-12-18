import fs from "node:fs"
import path from "node:path"

import { LAST_MESSAGE_FILE } from "../constants.js"

export function loadLastMessage() {
  if (!fs.existsSync(LAST_MESSAGE_FILE)) return null

  const lastMessage = JSON.parse(
    fs.readFileSync(LAST_MESSAGE_FILE, "utf8").trim()
  )

  if (lastMessage?.date) {
    const messageDay = new Date(lastMessage.date * 1000).toLocaleDateString(
      "en-CA",
      { timeZone: "Europe/Kyiv" }
    )
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Europe/Kyiv",
    })

    if (messageDay < today) {
      deleteLastMessage()
      return null
    }
  }

  return lastMessage
}

export function saveLastMessage({
  date,
  message_id,
  schedule,
  previousSchedule,
} = {}) {
  fs.mkdirSync(path.dirname(LAST_MESSAGE_FILE), { recursive: true })
  fs.writeFileSync(
    LAST_MESSAGE_FILE,
    JSON.stringify({
      message_id,
      date,
      schedule,
      previousSchedule,
    })
  )
}

export function deleteLastMessage() {
  fs.rmSync(LAST_MESSAGE_FILE, { force: true })
}
