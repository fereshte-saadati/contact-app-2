import { createContext, useReducer } from "react";
import { contactReducer } from "./contactReducer";
export const ContactContext = createContext();
function ContactProvider({ children }) {
  const initialState = {
    contact: {
      id: "",
      name: "",
      email: "",
      phone: "",
      job: "",
    },
    contacts: [],
    editMode: false,
    selectedContacts: [],
  };
  const [state,dispatch]=useReducer(contactReducer,initialState);
  return (
    <ContactContext.Provider
      value={{
        state,dispatch
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}
export default ContactProvider;
