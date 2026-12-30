import { configureStore } from "@reduxjs/toolkit";
import masterDataReducer from "./masterDataSlice";
import storage from "../utils/storage";

export const store = configureStore({
    reducer: {
        masterData: masterDataReducer
    }
});

let previousMasterData = store.getState().masterData;

store.subscribe(() => {
    const masterData = store.getState().masterData;

    if (previousMasterData !== masterData) {
        storage.set(masterData);
        previousMasterData = masterData;
        console.log("masterData =>", masterData);
    }
});

export type RootState = ReturnType<typeof store.getState>;