import { createContext, useState } from "react";
export const ContactContext = createContext();
function ContactProvider({ children }) {
  const [contact, setContact] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    job: "",
  });
  const [contacts, setContacts] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState([]);
  return (
    <ContactContext.Provider
      value={{
        contact,
        setContact,
        contacts,
        setContacts,
        editMode,
        setEditMode,
        selectedContacts,
        setSelectedContacts,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}
export default ContactProvider;
