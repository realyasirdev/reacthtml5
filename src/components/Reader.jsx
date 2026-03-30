import React, { useState } from "react";
import ListItem from "./ListItem.jsx";
import NewListItem from "./NewListItem.jsx";

function Reader() {
  const [gender, setGender] = useState("other");

  return (
    <div style={{ padding: 20 }}>
      <h1>Register</h1>

      <ListItem>
        <span>First name: </span>
        <input placeholder="john" />
        <span> Last name: </span>
        <input placeholder="Smith" />
      </ListItem>

      <ListItem>
        <span>Male </span>
        <input type="radio" name="gender" value="male" onChange={() => setGender("male")} checked={gender === "male"} />
        <span> Female </span>
        <input type="radio" name="gender" value="female" onChange={() => setGender("female")} checked={gender === "female"} />
        <span> Other </span>
        <input type="radio" name="gender" value="other" onChange={() => setGender("other")} checked={gender === "other"} />
      </ListItem>

      <NewListItem>
        <span>Email: </span>
        <input placeholder="your email" />
        <span> Password: </span>
        <input type="password" placeholder="your password" />
      </NewListItem>

      <NewListItem label="Birthday">
        <select><option>Month</option></select>
        <select><option>Day</option></select>
        <select><option>Year</option></select>
      </NewListItem>

      <ListItem>
        <span>I agree to the terms and conditions </span>
        <input type="checkbox" />
      </ListItem>

      <ListItem>
        <button type="button">submit</button>
      </ListItem>
    </div>
  );
}

export default Reader;