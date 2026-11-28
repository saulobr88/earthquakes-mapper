import React from "react";
import { type EarthquakeUsgsGovResponse } from "@/types/earthquake";

export const BASE_URL = "https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson";

export const currentDay = new Date();
export const previousMonth = new Date(currentDay.getFullYear(), currentDay.getMonth() - 1, currentDay.getDate());
export const minMagnitude = "5";

export async function fetchQuakes(): Promise<EarthquakeUsgsGovResponse> {
    return fetch(`${BASE_URL}&starttime=${previousMonth.toDateString()}&endtime=${currentDay.toDateString()}&minmagnitude=${minMagnitude}`)
      .then((res) => res.json())
}

export function getDateToInputCalendar(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function getStartDateToInputCalendar(): string {
    return getDateToInputCalendar(previousMonth);
}

export function getEndDateToInputCalendar(): string {
    return getDateToInputCalendar(currentDay);
}

export async function searchQuakes(event: React.SubmitEvent): Promise<EarthquakeUsgsGovResponse> {
    const magnitude = event.target.magnitude.value
    const minDate = event.target.min.value
    const maxDate = event.target.max.value
    return fetch(`${BASE_URL}&starttime=${minDate}&endtime=${maxDate}&minmagnitude=${magnitude}`)
        .then((res) => res.json())
}