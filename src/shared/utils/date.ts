import { differenceInMinutes, format, formatDistanceToNow, parseISO } from "date-fns"
import { es } from "date-fns/locale"

export const formatCreatedDate = (date: Date) => {
    return formatDistanceToNow(date, {
        addSuffix: true,
        locale: es
    })
}

export const formatEventDate = (date: string, time: string) => {
    const [year, month, day] = date.split("-").map(Number)
    const [hour, minutes, seconds = 0] = time.split(":").map(Number)

    return formatDistanceToNow(new Date(year, month - 1, day, hour, minutes, seconds), {
        addSuffix: true,
        locale: es
    })
}

export const displayDate = (date:string) => format(parseISO(date), "PPPP", {locale: es})

export const getMinutesDiffFromNow = (timestampMs: number) => {
    return differenceInMinutes(new Date(timestampMs), new Date())
}