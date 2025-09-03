import { AlertFeature } from "../types.js";

const USER_AGENT = "weather-api/1.0";

export const makeNWSRequest = async <T>(url: string): Promise<T | null> => {
  const headers = {
    "User-Agent": USER_AGENT,
    Accept: "application/geo+json",
  };
  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`http error ! status : ${response.status}`);
    }
    return (await response.json()) as T;
  } catch (error) {
    console.error(`Error making NWS request : ${error}`);
    return null;
  }
};

export const formatAlert = (feature: Partial<AlertFeature>) => {
  const props = feature.properties;
  return [
    `Event: ${props?.event || "Unknown"}`,
    `Area: ${props?.areaDesc || "Unknown"}`,
    `Severity: ${props?.severity || "Unknown"}`,
    `Status: ${props?.status || "Unknown"}`,
    `Headline: ${props?.headline || "No headline"}`,
    "---",
  ].join("\n");
};
