import main from "../src/main.js";
import "../src/components/index.js";
import "./styles/style.css";
import "./styles/tabs.css";

document.addEventListener("DOMContentLoaded", () => {
  const app = new main();
  window.notesApp = app;

  console.log("App initialized successfully!");
});
