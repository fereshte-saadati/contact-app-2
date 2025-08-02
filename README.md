# 📇 Contact App – Week 16 Assignment

A simple contact management app built using **React Context API** and **useReducer** for state management.

---

## 🚀 Features

- Add, edit, and delete contacts
- Bulk delete with multi-select
- Search contacts by name or email
- Global state handled via Context API + useReducer
- No prop drilling
- Real-time form validation

---

## 🛠️ Tech Stack

- React
- Context API
- useReducer
- CSS Modules
- uuid

---

🧠 Architecture

    ContactProvider wraps the entire app and manages global state.

    All interactions with state are handled via dispatch() to a reducer.

    No useState or prop-drilling in components.

    Form uses onFocus and onKeyUp events to validate inputs live
