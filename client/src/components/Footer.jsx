import React from "react";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "./Icons.jsx";

export default function Footer({ profile }) {
  return (
    <footer>
      <a className="brand" href="#home">M<span>✦</span>K.</a>
      <div className="footer-links">
        <a href={profile.links.github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
        <a href={profile.links.leetcode} target="_blank" rel="noreferrer"><LeetcodeIcon /> LeetCode</a>
      </div>
      <p>Designed & built among the stars · © {new Date().getFullYear()} {profile.name}</p>
      <a href="#home">BACK TO TOP ↑</a>
    </footer>
  );
}
