export interface Geometry {
    type: string;
    coordinates: number[] // [longitude, latitude, depth]
}

export interface Coordinate {
    lat: number; // alias
    latitude: number;
    lng: number; // alias
    longitude: number;
    depth: number;
}

export const getSingleCoordinateFromFeature = (feature: Feature): Coordinate => {
    const [lng, lat, depth] = feature.geometry.coordinates;
    return { lat, latitude: lat, lng, longitude: lng, depth };
};

export interface Properties {
    mag: number;
    place: string;
    time: number;
    updated: number;
    tz: number;
    url: string;
    detail: string;
    felt: number | null;
    cdi: number | null;
    mmi: number | null;
    alert: string | null;
    status: string;
    tsunami: number;
    sig: number;
    net: string;
    code: string;
    ids: string;
    sources: string;
    types: string;
    nst: number | null;
    dmin: number | null;
    rms: number | null;
    gap: number | null;
    magType: string;
    type: string;
    title: string;
}

export interface Feature {
    id: string;
    type: string;
    properties: Properties;
    geometry: Geometry;
}

export interface EarthquakeUsgsGovResponse {
    type: string;
    metada: {
        generated: number;
        url: string;
        title: string;
        status: number;
        api: string;
        count: number;
    };
    features: Feature[];
    bbox: number[];
}