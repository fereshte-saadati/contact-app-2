import { useContext, useState } from "react";
import { ContactContext } from "../context/ContactProvider";
import { v4 } from "uuid";
import styles from "./form.module.css";
function Form() {
  const { contact, setContact, setContacts, editMode, setEditMode } =
    useContext(ContactContext);
  const [errorType, setErrorType] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const formValidationHandler = (input) => {
    let result = false;
    if (input === "name") {
      if (!contact.name) {
        setErrorType((errorType) => ({ ...errorType, name: "enter a value" }));
      } else if (contact.name.length < 10) {
        setErrorType((errorType) => ({
          ...errorType,
          name: "enter atleast 10 charactors",
        }));
      } else {
        setErrorType((errorType) => ({ ...errorType, name: "" }));
        result = true;
      }
    } else if (input === "phone") {
      if (!contact.phone) {
        setErrorType((errorType) => ({ ...errorType, phone: "enter a value" }));
      } else if (contact.phone.length !== 11) {
        setErrorType((errorType) => ({
          ...errorType,
          phone: "enter 11 numbers",
        }));
      } else {
        setErrorType((errorType) => ({ ...errorType, phone: "" }));
        result = true;
      }
    } else if (input === "email") {
      if (!contact.email) {
        setErrorType((errorType) => ({ ...errorType, email: "enter a value" }));
      } else if (!contact.email.includes("@") || !contact.email.includes(".")) {
        setErrorType((errorType) => ({
          ...errorType,
          email: "incorrect email format",
        }));
      } else {
        setErrorType((errorType) => ({ ...errorType, email: "" }));
        result = true;
      }
    }
    return result;
  };
  const submitHandler = (e) => {
    e.preventDefault();
    const isValidName = formValidationHandler("name");
    const isValidphone = formValidationHandler("phone");
    const isValidEmail = formValidationHandler("email");
    if (!isValidName || !isValidphone || !isValidEmail) return;
    if (editMode) {
      setContacts((contacts) =>
        contacts.map((row) => (row.id === contact.id ? contact : row))
      );
      setEditMode(false);
    } else {
      const newContact = { ...contact, id: v4() };
      setContacts((contacts) => [...contacts, newContact]);
    }
    setContact({
      name: "",
      email: "",
      phone: "",
      job: "",
    });
  };
  const changeHandler = (e) => {
    const inputName = e.target.name;
    const inputValue = e.target.value;
    setContact((contact) => ({ ...contact, [inputName]: inputValue }));
  };
  const inputs = [
    { name: "name", placeholder: "Name", value: contact.name },
    { name: "email", placeholder: "Email", value: contact.email },
    { name: "phone", placeholder: "Phone", value: contact.phone },
    { name: "job", placeholder: "Job", value: contact.job },
  ];
  return (
    <>
      <h1>manage your contacts</h1>
      <form className={styles.contactForm} onSubmit={submitHandler}>
        <div className={styles.allInputs}>
          {inputs.map((input, index) => (
            <div className={styles.inputGroup} key={index}>
              <input
                className={editMode ? styles.editMode : ""}
                type={input.type}
                name={input.name}
                value={input.value}
                placeholder={input.placeholder}
                onChange={changeHandler}
                onFocus={() => formValidationHandler(input.name)}
                onKeyUp={() => formValidationHandler(input.name)}
              />
              <p className={styles.error}>{errorType[input.name]}</p>
            </div>
          ))}
        </div>
        <button type="submit">set contact</button>
      </form>
    </>
  );
}

export default Form;
