import api from "../api/api"

const authService={
    register:async(data)=>{
        const response = await api.post("/Auth/register",data);
        return response.data;
    },

    login: async(data)=>{
        const response = await api.post("Auth/login",data);
        return response.data;
    },

    logout: async()=>{
        const response = await api.post("Auth/logout");
        return response.data;
    }
};

export default authService;