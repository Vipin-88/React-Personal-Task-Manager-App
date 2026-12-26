import { createSlice } from "@reduxjs/toolkit"
import storage from "./../utils/storage";


const initialState: Record<string, unknown> = storage.get();


const masterDataSlice = createSlice({
    name: "masterData",
    initialState,
    reducers: {
        setMasterData: (state, action) => {
            Object.assign(state, action.payload);
        }
    }
})


export const { setMasterData } = masterDataSlice.actions;
export default masterDataSlice.reducer;