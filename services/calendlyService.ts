import axios from "axios";

const API_BASE_URL = "/api/calendly";

type EventType = {
    uri: string;
    name: string;
    duration: number;
};

type TimeSlot = {
    start_time: string;
};

export const getEventTypes = async (): Promise<EventType[]> => {
    try {
        const response = await axios.get<EventType[]>(`${API_BASE_URL}/event-types`);
        return response.data;
    } catch (error) {
        console.error("Error fetching event types:", error);
        throw error;
    }
};

export const getAvailability = async (
    date: string,
    eventTypeUri: string
): Promise<TimeSlot[]> => {
    try {
        const response = await axios.get<TimeSlot[]>(`${API_BASE_URL}/availability`, {
            params: {
                date,
                eventType: eventTypeUri,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching availability:", error);
        throw error;
    }
};
