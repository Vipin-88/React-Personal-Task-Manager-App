import { createSlice } from "@reduxjs/toolkit"
import storage from "./../utils/storage";


const initialState: Record<string, unknown> = storage.get();

// Remove credentials saved by earlier versions of the login form.
if (initialState.accessToken || initialState.refreshToken) {
    delete initialState.accessToken;
    delete initialState.refreshToken;
    storage.set(initialState);
}


const masterDataSlice = createSlice({
    name: "masterData",
    initialState,
    reducers: {
        setMasterData: (state, action) => {
            Object.assign(state, action.payload);
        },
        logout: () => ({})
    }
})


export const { setMasterData, logout } = masterDataSlice.actions;
export default masterDataSlice.reducer;