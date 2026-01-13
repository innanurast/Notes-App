import notesData from './data/local/notes.js';

class main {
  constructor() {
    this.notes = [...notesData];

    console.log('data notes : ', this.notes);
    this.notesList = document.getElementById('notesList');
    this.init();
  }

  init() {
    this.renderNotes();
    this.attachEventListeners();
  }

  attachEventListeners() {
    document.addEventListener('note-added', (e) => {
      this.addNote(e.detail);
    });
  }

  addNote(note) {
    this.notes.unshift(note);
    this.renderNotes();
  }

  renderNotes() {
    this.notesList.innerHTML = '';

    if (this.notes.length === 0) {
      this.notesList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📝</div>
          <h3>Belum ada catatan</h3>
          <p>Mulai tambahkan catatan baru di atas!</p>
        </div>
      `;
      return;
    }

    this.notes.forEach(note => {
      const noteCard = document.createElement('note-card');
      noteCard.setAttribute('note-id', note.id);
      noteCard.setAttribute('title', note.title);
      noteCard.setAttribute('body', note.body);
      noteCard.setAttribute('created-at', note.createdAt);
      this.notesList.appendChild(noteCard);
    });
  }
}

export default main;