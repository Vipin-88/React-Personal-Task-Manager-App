import axios from "axios";
import { urlObject, type EndpointName } from "./url";

interface RequestOptions {
    body?: Record<string, unknown>,
    pathVariable?: string | number,
    params?: Record<string, unknown>
}


const apiRequest = async (apiName: EndpointName, options: RequestOptions = {}) => {
    const apiConfig = urlObject[apiName]
    const apiUrl = apiConfig?.url + (options?.pathVariable ?? "")

    const response = await axiosInstance({
        method: apiConfig.method,
        url: apiUrl,
        data: options.body,
        params: options.params
    })

    return response.data
}

const axiosInstance = axios.create({
    timeout: 10000,
})

export default axiosInstance;

export { apiRequest };