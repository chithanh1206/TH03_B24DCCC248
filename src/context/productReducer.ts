import { State, Action } from '../types';

export const productReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'INIT':
      return { ...state, products: action.payload };
    case 'ADD':
      return { ...state, products: [action.payload, ...state.products] };
    case 'UPDATE':
      return { ...state, products: state.products.map(p => (p.id === action.payload.id ? action.payload : p)) };
    case 'DELETE':
      return { ...state, products: state.products.filter(p => p.id !== action.payload) };
    default:
      return state;
  }
};
