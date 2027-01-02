import path from "node:path"

export const shutdownsPages = {
  k: "https://www.dtek-kem.com.ua/ua/shutdowns",
  kr: "https://www.dtek-krem.com.ua/ua/shutdowns",
  dn: "https://www.dtek-dnem.com.ua/ua/shutdowns",
  o: "https://www.dtek-oem.com.ua/ua/shutdowns",
  d: "https://www.dtek-dem.com.ua/ua/shutdowns",
}
export const SHUTDOWNS_PAGE =
  shutdownsPages[String(process.env.REGION).toLocaleLowerCase()] ??
  shutdownsPages["kr"]
export const SHUTDOWNS_PROXY = process.env.SHUTDOWNS_PROXY

const GROUP_PREFIX = "GPV"
export const GROUP = `${GROUP_PREFIX}${process.env.GROUP}`

export const PowerState = Object.freeze({
  ON: "yes",
  OFF: "no",
  HALF_ON: "second",
  HALF_OFF: "first",
})

export const PowerIcon = Object.freeze({
  true: "🔋",
  false: "🪫",
  null: "⚠️",
})

export const Day = Object.freeze({
  TODAY: "today",
  TOMORROW: "tomorrow",
})

export const DayTitle = Object.freeze({
  [Day.TODAY]: "⚡️ Графік відключень на сьогодні",
  [Day.TOMORROW]: "🔮 Графік відключень на завтра",
})

export const hours = Array.from({ length: 24 }).map((_, i) => i)

export const unknownSchedule = Object.freeze([
  {
    day: Day.TODAY,
    intervals: [{ begin: "??:??", end: "??:??", power: null }],
  },
])

export const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
export const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID
export const TELEGRAM_PIN_MESSAGE = process.env.TELEGRAM_PIN_MESSAGE !== "false"

const ARTIFACTS_DIR = path.resolve("artifacts", process.env.TARGET ?? "")

export const LAST_MESSAGE_FILE = path.join(ARTIFACTS_DIR, "last-message.json")

export const PINNED_MESSAGE_FILE = path.join(
  ARTIFACTS_DIR,
  "pinned-message.json",
)

export const SERVICE_MESSAGES_LOOKUP_COUNT = 10

export const RETRIES_MAX_COUNT = 5
export const RETRIES_TIMEOUT = 5000
