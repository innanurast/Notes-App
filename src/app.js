import main from '../src/main.js';
import '../src/components/index.js';

document.addEventListener('DOMContentLoaded', () => {
  const app = new main();
  window.notesApp  = app;
  
  console.log('App initialized successfully!');
});