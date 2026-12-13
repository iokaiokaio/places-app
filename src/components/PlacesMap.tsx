import { useEffect } from 'react';
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap,
    useMapEvents,
} from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import type { Place } from '../types';

type PlacesMapProps = {
    places: Place[];
    selectedId: number | null;
    onSelect: (id: number) => void;
    onMapClick: (lat: number, lng: number) => void;
};

// Marker icons made with CSS (see index.css). The selected one is red.
const normalIcon = L.divIcon({ className: 'pin', iconSize: [22, 22] });
const selectedIcon = L.divIcon({
    className: 'pin pin-selected',
    iconSize: [30, 30],
});

// Moves the map to the selected place
const FlyToPlace = ({ place }: { place?: Place }) => {
    const map = useMap();
    useEffect(() => {
        if (place) {
            map.flyTo(
                [place.Latitude, place.Longitude],
                Math.max(map.getZoom(), 15),
            );
        }
    }, [map, place]);
    return null;
};

// Tells the parent where the user clicked on the map
const ClickHandler = ({
    onMapClick,
}: {
    onMapClick: PlacesMapProps['onMapClick'];
}) => {
    useMapEvents({
        click: (e) => onMapClick(e.latlng.lat, e.latlng.lng),
    });
    return null;
};

const PlacesMap = ({
    places,
    selectedId,
    onSelect,
    onMapClick,
}: PlacesMapProps) => {
    const selectedPlace = places.find((p) => p.ID === selectedId);

    return (
        <MapContainer className="h-100" center={[62.6, 29.76]} zoom={14}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <FlyToPlace place={selectedPlace} />
            <ClickHandler onMapClick={onMapClick} />
            <MarkerClusterGroup>
                {places.map((p) => (
                    <Marker
                        key={p.ID}
                        position={[p.Latitude, p.Longitude]}
                        icon={p.ID === selectedId ? selectedIcon : normalIcon}
                        zIndexOffset={p.ID === selectedId ? 1000 : 0}
                        eventHandlers={{ click: () => onSelect(p.ID) }}
                    >
                        <Popup>{p.Name}</Popup>
                    </Marker>
                ))}
            </MarkerClusterGroup>
        </MapContainer>
    );
};

export default PlacesMap;
