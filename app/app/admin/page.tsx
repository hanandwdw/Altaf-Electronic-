"use client";
import { useState } from "react";

export default function Admin() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const save = () => {
    alert("Product Save Ho Gaya: " + name + " - Rs " + price);
    setName(""); setPrice(""); setImage("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Panel - Altaf Electronic</h1>
      <p>Product ka naam likho:</p>
      <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Mi Box S" style={{ padding: 10, width: "100%" }} />
      <br/><br/>
      <p>Price likho:</p>
      <input value={price} onChange={(e)=>setPrice(e.target.value)} placeholder="4500" style={{ padding: 10, width: "100%" }} />
      <br/><br/>
      <p>Picture ka link:</p>
      <input value={image} onChange={(e)=>setImage(e.target.value)} placeholder="https://..." style={{ padding: 10, width: "100%" }} />
      <br/><br/>
      <button onClick={save} style={{ padding: 12, background: "green", color: "white", width: "100%" }}>Save Product</button>
    </div>
  );
}
