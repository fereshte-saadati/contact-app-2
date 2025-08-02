import { useContext, useState } from "react";
import { ContactContext } from "../context/ContactProvider.jsx";

import Modal from "./Modal";

function Contact({ contact }) {
  const { state, dispatch } = useContext(ContactContext);
  const { contacts, editMode, selectedContacts } = state;
  const deleteHandler = (id) => {
    const newContacts = contacts.filter((contact) => contact.id !== id);
    dispatch({ type: "SET_CONTACTS", payload: newContacts });
  };
  const editHandler = (id) => {
    dispatch({ type: "SET_EDIT_MODE", payload: id });
  };
  const [isModalShow, setIsModalShow] = useState(false);
  const showModalHandler = (action) => {
    action === "delete" && deleteHandler(contact.id);
    action === "edit" && editHandler(contact.id);
    action === "open" && setIsModalShow(true);
    action === "close" && setIsModalShow(false);
  };
  const selectHandler = (id) => {
    dispatch({ type: "TOGGLE_SELECTED", payload: id });
  };
  return (
    <>
      <div className={`contact ${editMode ? "edit-mode" : ""}`}>
        <div className="contactInfo">{contact.name}</div>
        <div className="contactInfo">{contact.email}</div>
        <div className="contactInfo">{contact.phone}</div>
        <div className="contactInfo">{contact.job}</div>
        <div className="contactInfo">
          <button
            className="emoji-btn"
            title="delete"
            onClick={() => showModalHandler("open")}
          >
            🗑️
          </button>
          <button
            className="emoji-btn"
            title="edit"
            onClick={() => showModalHandler("edit")}
          >
            ✏️
          </button>
          <input
            className="select"
            type="checkbox"
            checked={selectedContacts.includes(contact.id)}
            onChange={() => selectHandler(contact.id)}
          />
        </div>
      </div>
      {isModalShow && <Modal showModalHandler={showModalHandler} />}
    </>
  );
}

export default Contact;
