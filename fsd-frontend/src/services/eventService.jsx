import axios from 'axios'

const EVENT_API_URL = "http://localhost:8082/events";

class Event {
    async getAllEventsByCollege(clgId){
        const response = await axios.get(`${EVENT_API_URL}/college/${clgId}`);
        return response.data;
    }

    async getAllUpcomingEventsByCollege(clgId){
        const response = await axios.get(`${EVENT_API_URL}/upcoming/college/${clgId}`);
        return response.data;
    }

    async getAllCompletedEventsByCollege(clgId){
        const response = await axios.get(`${EVENT_API_URL}/completed/college/${clgId}`);
        return response.data;
    }

    async getEventById(id){
        const response = await axios.get(`${EVENT_API_URL}/${id}`);
        return response.data;
    }

    async getAllUpcomingEvents(){
        const response = await axios.get(`${EVENT_API_URL}/upcoming`);
        return response.data;
    }

    addEvent(eventData, collegeId) {
    return axios.post(`http://localhost:8082/events?collegeId=${collegeId}`, eventData);
    }


    async updateEvent(id,details){
        const response = await axios.put(`${EVENT_API_URL}/${id}`,details);
        return response.data;
    }

    
    async deleteEvent(id){
        const response = await axios.delete(`${EVENT_API_URL}/${id}`);
        return response.data;
    }
}

const EventService = new Event();
export default EventService;