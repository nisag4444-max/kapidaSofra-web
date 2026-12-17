import ActionTypes from "../actionTypes.js";

const initialState = {
  restaurants: [],
  isLoading: false,
  error: null,
};

const restaurantReducer = (state = initialState, action) => {
    console.log("action", action);
  switch (action.type) {
    case ActionTypes.REST_LOADING:
      return { 
        ...state, 
        isLoading: true 
    };

    case ActionTypes.REST_SUCCESS:
      return {
        ...state,
        isLoading: false,
        error: null,
        restaurants: action.payload,
      };

    case ActionTypes.REST_ERROR:
      return { ...state, isLoading: false, error: action.payload.message };

    default:
      return state;
  }
};
export default restaurantReducer;