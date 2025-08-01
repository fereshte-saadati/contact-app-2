import React from 'react'

function Modal({showModalHandler}) {
  return (
    <div className="modal-container">
          <p>are you sure to delete this contact?</p>
          <button
            className="modal-btn"
            onClick={() => showModalHandler("delete")}
          >
            yes
          </button>
          <button
            className="modal-btn"
            onClick={() => showModalHandler("close")}
          >
            No
          </button>
        </div>
  )
}

export default Modal