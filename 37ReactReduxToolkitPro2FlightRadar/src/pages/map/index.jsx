import React from 'react'
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet'
import { useDispatch, useSelector } from 'react-redux'
import { getIcon } from '../../utils/helpers'
import AirportMarker from './airport-marker'
import "leaflet/dist/leaflet.css";
import { open } from "../../redux/slices/detail-slice";

const Map = () => {
    const dispatch = useDispatch()
    const { flights, searchTerm } = useSelector((store) => store.flightReducer)
    const { isLoading, info, route, flightId } = useSelector((store) => store.detailReducer)

    const filteredFlights = searchTerm
        ? flights.filter((f) => f.callsign?.toLowerCase().includes(searchTerm.toLowerCase().trim()))
        : flights
    return (

        <MapContainer className='h-[calc(100vh-63px)]' center={[59.4175128, 17.82825]} zoom={6} scrollWheelZoom={true}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
            {filteredFlights.map((flight) => (
                <Marker key={flight.flightid} position={[flight.lat, flight.lon]} icon={getIcon(flight, flightId)}> 
                    <Popup>
                        <div className="flex flex-col gap-2">
                            <span className="font-semibold">Code: {flight.callsign}</span>
                            <button
                                onClick={()=> dispatch(open(flight.flightid))}
                                className='px-4 py-1 border rounded-sm hover:bg-black/10'
                            >
                                Detail
                            </button>
                        </div>
                    </Popup>
                </Marker>
            ))}

            {!isLoading && info && info?.airport?.origin && <AirportMarker info={info.airport.origin} title="Take off" />}

            {!isLoading && info && info?.airport?.destination && (
                <AirportMarker info={info.airport.destination} title="Landing" />
            )}

            {!isLoading && route && <Polyline positions={route} pathOptions={{color: "red"}} />}

    </MapContainer>
    )
}

export default Map