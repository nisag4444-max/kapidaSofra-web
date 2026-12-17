import ActionTypes from "../actionTypes.js";

const initialState = {
  cart: [],
  isLoading: false,
  error: null,
};

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case ActionTypes.CART_LOADING:
            return {
                ...state,
                isLoading: true,
                error: null
            };
        case ActionTypes.CART_SUCCESS:
            return {
                ...state,
                isLoading: false,
                cart: action.payload
            };
        case ActionTypes.CART_ERROR:
            return {
                ...state,
                isLoading: false,
                error: action.payload
            };
        case ActionTypes.CREATE_ITEM:
            return {
                ...state,
                cart: [...state.cart, action.payload]
            };
        case ActionTypes.UPDATE_ITEM:
            return {
                ...state,
                cart: state.cart.map((item) =>
                    item.id === action.payload.id ? action.payload : item
                )
            };
        case ActionTypes.DELETE_ITEM:
            return {
                ...state,
                cart: state.cart.filter((item) => item.id !== action.payload)
            };
        default:
            return state;
    }    
            

};
export default cartReducer;