import main from '../src/main.js';
import '../src/components/index.js';
import './styles/style.css';

document.addEventListener('DOMContentLoaded', () => {
  const app = new main();
  window.notesApp  = app;
  
  console.log('App initialized successfully!');
});