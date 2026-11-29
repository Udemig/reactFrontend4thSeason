import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";


export const getLanguages = createAsyncThunk("language/getLanguages", async () => {

    const res = await api.get("/languages")

    return res.data.languages
})


export const translateText = createAsyncThunk("translate/translateText", async (_ ,{getState}) =>{

    const state = getState().translateReducer;

    const res = await api.post("",{
        q: state.textToTranslate,
        source: state.sourceLang.value,
        target: state.targetLang.value,
    })

    return res.data.data.translations.translatedText[0]
})