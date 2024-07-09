"use client";
import Link from "next/link";
import React from "react";
import requestUserAuth from "../../../public/utils/spotify/auth/requestUserAuth";

export default function Navbar() {
  return (
    <div className="navbar bg-base-100">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">Tempotify</a>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 items-center">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="#">About</Link>
          </li>
          {/* <Link href="/editor">
            <button className="btn btn-primary">Get Started</button>
          </Link> */}
          <button onClick={() => requestUserAuth()} className="btn btn-primary">
            Login
          </button>
        </ul>
      </div>
    </div>
  );
}
