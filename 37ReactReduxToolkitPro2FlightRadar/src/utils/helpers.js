import { divIcon } from "leaflet";

export const getIcon = (flight, activeFlightId) =>
    divIcon({
        html: `
            <img src="/plane.svg" style="width:30px; transform: rotate(${flight.track - 45}deg)"/>
        `,
        iconSize: [30, 30],
        className: `marker ${activeFlightId && "passive-marker"} ${activeFlightId === flight.flightId && "activer-marker"}`
    })


export const formatDate = (unixTime) => {
    if (!unixTime || unixTime === 0) return null

    const formatted = new Date(unixTime * 1000)

    return formatted.toLocaleString("en", {
        hour: "2-digit",
        minute: "2-digit"
    })
}