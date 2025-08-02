import { useState, useContext } from "react";
import { ContactContext } from "../context/ContactProvider";
import Contact from "./Contact";
import "./contacts.css";
function Contacts() {
  const { state, dispatch } = useContext(ContactContext);
  const { contacts, editMode, selectedContacts } = state;
  const [searchTerm, setSearchTerm] = useState("");
  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const searchHandler = (e) => {
    setSearchTerm(e.target.value);
  };
  const bulkDeleteHandler = () => {
    const newContacts = contacts.filter(
      (c) => !selectedContacts.includes(c.id)
    );
    dispatch({ type: "SET_CONTACTS", payload: newContacts });
    dispatch({ type: "CLEAR_SELECTED" });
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
          {filteredContacts.map((c) => (
            <Contact key={c.id} contact={c} />
          ))}
        </>
      ) : (
        <p>No Contacts Yet.</p>
      )}
    </div>
  );
}

export default Contacts;
