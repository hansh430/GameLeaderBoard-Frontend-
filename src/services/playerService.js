import api from "../api/api";

const playerService ={
    getAllPlayers: async()=>{
        const response = await api.get("/Players");
        return response.data;
    },

    getLeaderboard: async () =>{
        const response = await api.get("/Players/leaderboard");
        return response.data;
    },
    createPlayer: async (player) =>{
        const response = await api.post("/Players/createPlayer",player)
         return response.data;
    },
    updatePlayer: async (id,player) =>{
        const response = await api.put(`/Players/${id}`,player);
        return response.data;
    },
    deletePlayer: async (id)=>{
        const response = await api.delete(`/Players/${id}`);
        return response.data;
    },
};

export default playerService;