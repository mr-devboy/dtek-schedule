import { padZero } from "../utils.js"

export function createInterval({ hour, startMin = 0, endMin = 0, power }) {
  const begin = `${padZero(hour)}:${padZero(startMin)}`
  const end =
    endMin === 0
      ? `${padZero(hour + 1)}:00`
      : `${padZero(hour)}:${padZero(endMin)}`

  return {
    begin,
    end,
    power,
  }
}

export function useSchedule(schedule) {
  const setSchedule = (interval) => {
    const last = schedule.at(-1)
    if (last?.power === interval.power) {
      last.end = interval.end
    } else {
      schedule.push(interval)
    }
  }

  return [schedule, setSchedule]
}

export function getCurrentTime() {
  const now = new Date()

  const date = now.toLocaleDateString("uk-UA", {
    timeZone: "Europe/Kyiv",
  })

  const time = now.toLocaleTimeString("uk-UA", {
    timeZone: "Europe/Kyiv",
    hour: "2-digit",
    minute: "2-digit",
  })

  return `${date} ${time}`
}

export function getNextDay({ data, day }) {
  return Object.keys(data.data ?? {}).find((key) => Number(key) > day)
}

export function checkIsNight() {
  const hours = new Date().toLocaleString("en-US", {
    timeZone: "Europe/Kyiv",
    hour: "numeric",
    hour12: false,
  })
  return hours >= 22 || hours < 8
}
