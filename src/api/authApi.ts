import axiosInstance from "./axiosInstance";

const loginUser = async (username: string, password: string) => {
    const response = await axiosInstance.post("/auth/login", { username, password });
    return response.data;
}

export default loginUser;