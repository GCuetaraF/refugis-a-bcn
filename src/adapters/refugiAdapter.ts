import { Refugi, RefugiRawData, TimetablePeriod } from "@/types/refugi";

import { parse } from "node-html-parser";

export default function refugiAdapter(rawData: RefugiRawData[]): Refugi[] {
  return rawData.map((refugi) => ({
    id: refugi.register_id ?? randomId(),
    name: refugi.name,
    accessibility: refugi.accessibility?.text ?? null,
    ownership: refugi.ownership?.text ?? null,
    location: getLocation(refugi.addresses),
    timetable: getTimetable(refugi.timetable?.html),
    features: getFeatures(refugi.classifications_data),
    image: refugi.image_data?.image ?? null,
    description: refugi.body,
    website: getWebsite(refugi.addresses),
    phone_number: getPhoneNumber(refugi.values),
    coords: refugi.geo_epgs_4326_latlon
  }))
}

function getLocation(locations: RefugiRawData["addresses"]): Refugi["location"] | null {
  const firstFoundLocation = locations.find((l) => !!l);

  if (!firstFoundLocation) return null;

  return {
    address_name: firstFoundLocation.address_name,
    street_number_1: firstFoundLocation.street_number_1,
    street_number_2: firstFoundLocation.street_number_2,
    neighborhood_name: firstFoundLocation.neighborhood_id
  }
}

function getFeatures(features: RefugiRawData["classifications_data"]): Refugi["features"] | null {
  return features.filter((feature) => feature.full_path.startsWith("Serveis")).map((feature) => feature.name);
}

function getWebsite(locations: RefugiRawData["addresses"]): string | null {
  const firstFoundLocation = locations.find(l => !!l);

  if (!firstFoundLocation) return null;


  return firstFoundLocation?.web;
}

function randomId(length = 6): number {
  return parseInt(Math.random().toString(36).substring(2, length + 2));

}

function getTimetable(html?: RefugiRawData["timetable"]["html"]): TimetablePeriod[] | null {
  if (!html) return null;

  const root = parse(html);

  const rows = root.querySelectorAll("tr").slice(1); // Skip header

  const periods: TimetablePeriod[] = [];
  let current: TimetablePeriod | null = null;
  let remainingRows = 0;

  for (const row of rows) {
    const cells = row.querySelectorAll("td");

    if (cells.length === 3) {
      const periodCell = cells[0];
      const rowspan = Number(periodCell.getAttribute("rowspan") ?? 1);

      current = {
        period: periodCell.text.trim(),
        entries: [],
      };

      periods.push(current);
      remainingRows = rowspan;

      current.entries.push({
        days: cells[1].text.trim(),
        hours: cells[2].text.replace(/\s+/g, " ").trim(),
      });

      remainingRows--;
    } else if (cells.length === 2 && current) {
      current.entries.push({
        days: cells[0].text.trim(),
        hours: cells[1].text.replace(/\s+/g, " ").trim(),
      });

      remainingRows--;
    }
  }

  return periods;
}

function getPhoneNumber(values: RefugiRawData["values"]): Refugi["phone_number"] | null {
  if (!values) return null;

  const phoneNumber = values.find((value) => !!value.phone_value);

  if (!phoneNumber) return null;

  return phoneNumber.phone_value;
}