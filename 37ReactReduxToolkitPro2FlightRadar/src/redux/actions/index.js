import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";

const params = {
    bl_lat: "55.0",
    bl_lng: "10.5",
    tr_lat: "69.5",
    tr_lng: "24.5",
    limit: "300",
}

export const getFlights = createAsyncThunk("flight/getFlights", async () => {

    const res = await api.get("/list-in-boundary",{params})

    const formatted = res.data.aircraft.map((i) => ({
        flightid: i[0],
        callsign: i[1],
        lat: i[2],
        lon: i[3],
        track: i[4],
        alt: i[5],
        speed: i[6]
    }))

    return formatted
})

export const getDetail = createAsyncThunk("detail/getDetail", async (flight) => {
    const res = await api.get("/detail", {params: {flight}})

    return res.data
})