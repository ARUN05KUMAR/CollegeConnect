import axios from 'axios'

const COLLEGE_API_URL = "http://localhost:8082/colleges";

class College {
    async getAllColleges(){
        const response = await axios.get(`${COLLEGE_API_URL}`);
        return response.data;
    }

    async getCollegeById(id){
        const response = await axios.get(`${COLLEGE_API_URL}/${id}`);
        return response.data;
    }

    async getCollegeByEmail(email){
        const response = await axios.get(`${COLLEGE_API_URL}/email/${email}`);
        return response.data;
    }

    async addCollege(details){
        const response = await axios.post(`${COLLEGE_API_URL}`,details);
        return response.data;
    }

    async updateCollege(id,details){
        const response = await axios.put(`${COLLEGE_API_URL}/${id}`,details);
        return response.data;
    }

    
    async deleteCollege(id){
        const response = await axios.delete(`${COLLEGE_API_URL}/${id}`);
        return response.data;
    }
}

const CollegeService = new College();
export default CollegeService;