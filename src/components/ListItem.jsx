import React from "react";

function ListItem({ label, children }) {
  return (
    <div style={{ marginBottom: 8 }}>
      {label && <span>{label}: </span>}
      {children}
    </div>
  );
}

export default ListItem;