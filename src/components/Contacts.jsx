import { useState, useContext } from "react";
import { ContactContext } from "../context/ContactProvider";
import Contact from "./Contact";
import "./contacts.css";
function Contacts() {
  const {
    contact,
    setContact,
    contacts,
    setContacts,
    editMode,
    setEditMode,
    selectedContacts,
    setSelectedContacts,
  } = useContext(ContactContext);
  const [state, dispatch] = useReducer(contactReducer, initialState);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const searchHandler = (e) => {
    setSearchTerm(e.target.value);
  };
  const bulkDeleteHandler = () => {
    const newContacts = contacts.filter(
      (contact) => !selectedContacts.includes(contact.id)
    );
    setContacts(newContacts);
    setSelectedContacts([]);
  };

  return (
    <div className="container">
      {contacts.length > 0 ? (
        <>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name or email"
            value={searchTerm}
            onChange={searchHandler}
          />
          <button className="bulk-delete-btn" onClick={bulkDeleteHandler}>
            Delete Selected 🗑️
          </button>
          {filteredContacts.map((contact) => (
            <Contact key={contact.id} contact={contact} />
          ))}
        </>
      ) : (
        <p>No Contacts Yet.</p>
      )}
    </div>
  );
}

export default Contacts;
