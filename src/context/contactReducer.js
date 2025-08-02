import { act } from "react";

export const contactReducer = (state, action) => {
  switch (action.type) {
    case "SET_CONTACTS":
      return { ...state, contacts: action.payload };
    case "SET_CONTACT":
      return { ...state, contact: action.payload };
    case "TOGGLE_SELECTED":
      const isSelected = state.selectedContacts.includes(action.payload);
      return {
        ...state,
        selectedContacts: isSelected
          ? state.selectedContacts.filter((id) => id !== action.payload)
          : [...state.selectedContacts, action.payload],
      };
    case "ADD_CONTACT":
      return {
        ...state,
        contacts: [...state.contacts, action.payload],
        contact: {
          id: "",
          name: "",
          email: "",
          phone: "",
          job: "",
        },
      };
    case "SET_EDIT_MODE":
      const selectedToEdit = state.contacts.find(
        (c) => c.id === action.payload
      );
      return { ...state, editMode: true, contact: selectedToEdit };
    case "EDIT_CONTACT":
      const updatedContacts = state.contacts.map((c) =>
        c.id === state.contact.id ? state.contact : c
      );
      return {
        ...state,
        editMode: false,
        contacts: updatedContacts,
        contact: {
          id: "",
          name: "",
          email: "",
          phone: "",
          job: "",
        },
      };
    case "CHANGE_INPUT":
      return {
        ...state,
        contact: {
          ...state.contact,
          [action.payload.name]: action.payload.value,
        },
      };
    case "CLEAR_SELECTED":
      return { ...state, selectedContacts: [] };
    default:
      return state;
  }
};
