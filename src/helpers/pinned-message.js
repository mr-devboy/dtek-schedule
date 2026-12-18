import { PINNED_MESSAGE_FILE } from "../constants.js"
import { loadJson, saveJson } from "../utils.js"

export function loadPinnedMessage() {
  return loadJson(PINNED_MESSAGE_FILE)
}

export function savePinnedMessage({ message_id }) {
  saveJson(PINNED_MESSAGE_FILE, {
    message_id,
  })
}
