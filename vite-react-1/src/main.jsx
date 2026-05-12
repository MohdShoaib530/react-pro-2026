import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import React from "react";

// function MyApp() {
//   return (
//     <div>
//       <h1>Hello Everyone</h1>
//     </div>
//   );
// }
// const ReactElement = {
//   type: "a",
//   props: {
//     href: "https://www.google.com",
//     target: "_blank",
//   },
//   children: "custom react element",
// };
const username = " mohd shoaib";

// const anotherElement = (
//   <a href="https://google.com" target="_blank">
//     google visit
//   </a>
// );
const reactElement = React.createElement(
  "a",
  { href: "https://google.com", target: "_blank" },
  "click here to visit google",
  username,
);
createRoot(document.getElementById("root")).render(reactElement);
