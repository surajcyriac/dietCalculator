import commonAPI from "./commonAPI"
import { SERVER_URL } from "../services/serverUrl"

// register called by login component when user click register btn
export const dietFindAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVER_URL}/finddiet`, reqBody)
}

export const workoutFindAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVER_URL}/generateworkout`, reqBody)
}