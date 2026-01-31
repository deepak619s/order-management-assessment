import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  useEffect(() => {
    api.get("/menu").then((r) => setMenu(r.data));
  }, []);
  return (
    <div>
      {menu.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
