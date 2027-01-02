import { setTimeout as wait } from "node:timers/promises"

import { chromium } from "playwright"

import {
  checkIsNight,
  createInterval,
  deleteLastMessage,
  getCurrentTime,
  getNextDay,
  loadLastMessage,
  loadPinnedMessage,
  requestMessenger,
  saveLastMessage,
  savePinnedMessage,
  sortIntervals,
  useIntervals,
} from "./helpers/index.js"
import {
  Day,
  DayTitle,
  GROUP,
  hours,
  PowerIcon,
  PowerState,
  SHUTDOWNS_PAGE,
  SHUTDOWNS_PROXY,
  TELEGRAM_BOT_TOKEN,
  TELEGRAM_CHAT_ID,
  TELEGRAM_PIN_MESSAGE,
  RETRIES_TIMEOUT,
  RETRIES_MAX_COUNT,
  SERVICE_MESSAGES_LOOKUP_COUNT,
  unknownSchedule,
} from "./constants.js"
import { equals, strike, subtract } from "./utils.js"

async function loadShutdownsData({ attempt = 0 } = {}) {
  console.log("🌀 Loading shutdowns data...")

  const isProxyNeeded = attempt > 0 && Boolean(SHUTDOWNS_PROXY)
  const browser = await chromium.launch({
    headless: false,
    proxy: isProxyNeeded ? { server: SHUTDOWNS_PROXY } : undefined,
  })

  try {
    const browserPage = await browser.newPage()
    const response = await browserPage.goto(SHUTDOWNS_PAGE, {
      waitUntil: "load",
    })

    if (!response.ok()) {
      throw new Error(`status ${response.status()}`)
    }

    const data = await browserPage.evaluate(() =>
      typeof DisconSchedule === "undefined" ? null : DisconSchedule.fact
    )

    if (data) {
      console.log("✅ Loading shutdowns data finished.")
      return data
    }

    console.warn("⚠️ Shutdowns data not found.")
    if (attempt === RETRIES_MAX_COUNT) return null
  } catch (error) {
    console.error(`❌ Loading shutdowns data failed: ${error.message}.`)
  } finally {
    await browser.close()
  }

  if (attempt < RETRIES_MAX_COUNT) {
    console.log("🌀 Try loading shutdowns data again...")
    await wait(RETRIES_TIMEOUT)
    return await loadShutdownsData({ attempt: attempt + 1 })
  }

  throw Error(
    `❌ Loading shutdowns data failed after ${RETRIES_MAX_COUNT} retries.`
  )
}

function generateDaySchedule({ day, states }) {
  if (!states) return null

  console.log("🌀 Generating day schedule...")

  try {
    const [intervals, setIntervals] = useIntervals([])

    hours.forEach((hour) => {
      const state = states[hour + 1]

      switch (state) {
        case PowerState.ON:
          setIntervals(createInterval({ hour, power: true }))
          break

        case PowerState.OFF:
          setIntervals(createInterval({ hour, power: false }))
          break

        case PowerState.HALF_ON:
          setIntervals(createInterval({ hour, endMin: 30, power: true }))
          setIntervals(createInterval({ hour, startMin: 30, power: false }))
          break

        case PowerState.HALF_OFF:
          setIntervals(createInterval({ hour, endMin: 30, power: false }))
          setIntervals(createInterval({ hour, startMin: 30, power: true }))
          break
      }
    })

    console.log("✅ Generating day schedule finished.")

    const isShutdownsExists = intervals.some(({ power }) => !power)
    isShutdownsExists
      ? console.log(`🪫 Power shutdowns detected: ${day}.`)
      : console.log(`🔋 No power shutdowns: ${day}.`)

    return {
      day,
      intervals: isShutdownsExists
        ? intervals.filter(({ power }) => !power)
        : intervals,
    }
  } catch (error) {
    throw Error(`❌ Generating day schedule failed: ${error.message}.`)
  }
}

function generateSchedule(data) {
  console.log("🌀 Generating schedule...")

  if (!data) return unknownSchedule

  const { today, data: days = {} } = data

  return [
    generateDaySchedule({
      day: Day.TODAY,
      states: days[today]?.[GROUP],
    }),
    generateDaySchedule({
      day: Day.TOMORROW,
      states:
        days[
          getNextDay({
            day: today,
            days,
          })
        ]?.[GROUP],
    }),
  ].filter(Boolean)
}

function generateDayScheduleText({ day, intervals, previousIntervals = [] }) {
  const outdatedIntervals = subtract(previousIntervals, intervals).map(
    (interval) => ({
      ...interval,
      outdated: true,
    })
  )

  return [
    `<b>${DayTitle[day]}:</b>`,
    ...sortIntervals([...outdatedIntervals, ...intervals]).map(
      ({ begin, end, power, outdated }) => {
        const icon = PowerIcon[power]
        const range = `${begin} — ${end}`

        return `${icon} <code>${outdated ? strike(range) : range}</code>`
      }
    ),
  ].join("\n")
}

function generateMessage({ schedule, previousSchedule = [], updatedAt }) {
  console.log("🌀 Generating message...")

  const body = schedule
    .map(({ day, intervals }) =>
      generateDayScheduleText({
        day,
        intervals,
        previousIntervals: previousSchedule.find(
          ({ day: previousDay }) => previousDay === day
        )?.intervals,
      })
    )
    .join("\n\n")

  const footer = [
    updatedAt ? `📢 <i>${updatedAt}</i>` : undefined,
    `🤖 <i>${getCurrentTime()}</i>`,
  ]
    .filter((line) => line !== undefined)
    .join("\n")

  return [body, footer].join("\n\n")
}

async function sendNotification({ schedule, updatedAt, attempt = 0 }) {
  if (!TELEGRAM_BOT_TOKEN) throw Error("❌ Missing telegram bot token.")
  if (!TELEGRAM_CHAT_ID) throw Error("❌ Missing telegram chat id.")

  console.log("🌀 Sending notification...")

  const lastMessage = loadLastMessage() || {}
  const isEdit =
    Boolean(lastMessage.message_id) && equals(lastMessage.schedule, schedule)

  const previousSchedule = isEdit
    ? lastMessage.previousSchedule
    : lastMessage.schedule
  const text = generateMessage({
    schedule,
    previousSchedule,
    updatedAt,
  })

  try {
    const data = await requestMessenger(
      isEdit ? "editMessageText" : "sendMessage",
      {
        text,
        parse_mode: "HTML",
        disable_notification: checkIsNight(),
        message_id: isEdit ? lastMessage.message_id : undefined,
      }
    )

    if (data.description?.includes("not modified")) {
      console.log("🟡 Notification not changed.")
      return
    }
    if (!data.ok) {
      deleteLastMessage()
      throw Error(data.description)
    }

    saveLastMessage({
      ...data.result,
      schedule,
      previousSchedule,
    })

    console.log("🟢 Notification sent.")

    if (!isEdit) await pinNotification(data.result)
  } catch (error) {
    console.error(`❌ Sending notification failed: ${error.message}.`)

    if (attempt < RETRIES_MAX_COUNT) {
      console.log("🌀 Try sending notification again...")
      await wait(RETRIES_TIMEOUT)
      return await sendNotification({
        schedule,
        updatedAt,
        attempt: attempt + 1,
      })
    }

    throw Error(
      `❌ Sending notification failed after ${RETRIES_MAX_COUNT} retries.`
    )
  }
}

async function pinNotification({ message_id }) {
  if (!TELEGRAM_PIN_MESSAGE) return

  console.log("🌀 Pinning notification...")

  const pinnedMessage = loadPinnedMessage()

  try {
    const pinData = await requestMessenger("pinChatMessage", {
      message_id,
      disable_notification: true,
    })
    if (!pinData.ok) throw Error(pinData.description)

    savePinnedMessage({ message_id })

    if (pinnedMessage) {
      const unpinData = await requestMessenger("unpinChatMessage", {
        message_id: pinnedMessage.message_id,
      })
      if (!unpinData.ok) throw Error(unpinData.description)
    }

    await deleteServiceMessages()

    console.log("📌 Notification pinned.")
  } catch (error) {
    console.warn(`⚠️ Pinning notification failed: ${error.message}.`)
  }
}

async function deleteServiceMessages() {
  const { result = [] } = await requestMessenger("getUpdates", {
    offset: -SERVICE_MESSAGES_LOOKUP_COUNT,
    allowed_updates: ["channel_post"],
  })
  for (const { channel_post: post } of result) {
    if (!post?.pinned_message && !post?.new_chat_title) continue
    await requestMessenger("deleteMessage", {
      chat_id: post.chat.id,
      message_id: post.message_id,
    })
  }
}

async function run() {
  const data = await loadShutdownsData()
  const schedule = generateSchedule(data)

  if (!schedule.length) {
    console.log("🔋 No schedule.")
    return
  }

  await sendNotification({
    schedule,
    updatedAt: data?.update,
  })
}

run().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
