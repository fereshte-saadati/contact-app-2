import ContactProvider from "../src/context/ContactProvider.jsx";
import Form from "./components/Form";
import Contacts from "./components/Contacts";
function App() {
  return (
    <ContactProvider>
      <Form />
      <Contacts />
    </ContactProvider>
  );
}

export default App;
