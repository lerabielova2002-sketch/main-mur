import React from "react";
import { Link } from "react-router";
import "./Navigation.css";

const navList = [
  {
    title: "Альбоми",
    path: "/albums",
  },
  {
    title: "Учасники",
    path: "/participants",
  },
  {
    title: "Медіа",
    path: "/media",
  },
  {
    title: "Програвач",
    path: "/player",
  },
];

export function Navigation() {
  return (
    <header className="menu">
      <h2 className="h2">МУР</h2>
      <ul>
        {navList.map((el) => <li key={el.path}><Link to={el.path}>{el.title}</Link></li>)}
      </ul>
    </header>
  );
}
