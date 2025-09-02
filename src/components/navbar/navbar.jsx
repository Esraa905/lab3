import React from "react";
import { Link } from "react-router";

export default function navbar() {
  return (
    <nav style={{ display:"flex",gap:"20px"}}>
      <Link to>{" "}Home</Link> 
      <Link to="about">About</Link> |
      <Link to="shop">Shop</Link>
    </nav>
  );
}
