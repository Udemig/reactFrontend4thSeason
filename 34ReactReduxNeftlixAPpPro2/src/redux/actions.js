import AT from "./action-types"
import api from "./../utils/api";

export const getWatchList = () => (dispatch) => {
    dispatch({type: AT.LIST_LOADING})

    api
        .get("/account/19719088/watchlist/movies?sort_by=created_at.desc")
        .then((res) => {
            console.log("API-DATA: ",res.data)
            dispatch({type: AT.LIST_SUCCESS, payload: res.data.results})
        })
        .catch((err) => {
            console.log("API-ERROR: ",err)
            dispatch({type: AT.LIST_ERROR, payload: err.message})
        })
}


export const toggleWatchList = (movie, isAdd) => (dispatch) => {

    const body = {media_type: "movie", media_id: movie.id, watchlist: isAdd}

    api.post("/account/19719088/watchlist", body).then((res)=>{
        console.log("toggleWatchList: ", res.data)
        isAdd
            ? dispatch({type: AT.ADD_TO_LIST, payload:movie})
            : dispatch({type: AT.REMOVE_FROM_LIST, payload: movie.id})
    })
}
