import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("Enter text here");

  const handleUpper = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert('Converted to UpperCase Successfully')
  };

  const handleLower = () => {
    let newText = text.toLowerCase();
    setText(newText);
  };
  const handleOnchange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      <div classNameName="container">
        <h1>{props.heading}</h1>
        <textarea
          className="form-control"
          value={text}
          id="myBox"
          onChange={handleOnchange}
          rows="8"
        ></textarea>
        <div className='d-flex flex-row'>
          <button className="btn btn-primary m-2" onClick={handleUpper}>
            Convert to upper case
          </button>
          <button className="btn btn-primary m-2" onClick={handleLower}>
            Convert to lower case
          </button>
        </div>
      </div>

      <div class="container my-2">
        <h1>Your Text Summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <h3>Preview</h3>
        <p>{text}</p>
      </div>
    </>
  );
}
