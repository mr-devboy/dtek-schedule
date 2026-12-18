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

export function sortIntervals(intervals) {
  return intervals.toSorted((a, b) => a.begin.localeCompare(b.begin))
}

export function useIntervals(intervals) {
  const setIntervals = (interval) => {
    const last = intervals.at(-1)
    if (last?.power === interval.power) {
      last.end = interval.end
    } else {
      intervals.push(interval)
    }
  }

  return [intervals, setIntervals]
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

export function getNextDay({ day, days }) {
  return Object.keys(days).find((key) => Number(key) > day)
}

export function checkIsNight() {
  const hours = new Date().toLocaleString("en-US", {
    timeZone: "Europe/Kyiv",
    hour: "numeric",
    hour12: false,
  })
  return hours >= 22 || hours < 8
}
