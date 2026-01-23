// import notesData from './data/local/notes.js';
import notesData from './data/local/notes.js';
import NotesApi from './data/remote/notes-api.js';


class main {
  constructor() {
    this.api = new NotesApi();
    console.log('API methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(this.api)));
    this.notes = [];
    console.log('API instance:', this.api);
    this.notesList = document.getElementById('notesList');
    this.isLoading = false;

    this.init();
  }

  async init() {
    await this.loadNotes();
    this.attachEventListeners();
  }


  async loadNotes() {
    this.showLoading(true);
    const result = await this.api.getNotes();

    if (!result.error) {
      console.log('Notes from server:', result.data);
      console.log('Total notes:', result.data.length);
      this.notes = result.data;
      this.renderNotes();
    } else {
      this.showError('Gagal memuat notes: ' + result.message);
    }
    
    this.showLoading(false);
  }

  attachEventListeners() {
    document.addEventListener('note-added', async (e) => {
      await this.addNote(e.detail);
    });

    document.addEventListener('note-deleted', async (e) => {
      console.log('note id to delete: ', e.detail.id);
      await this.deleteNote(e.detail.id);
    });
  }

  async addNote(note) {
    console.log('add note called with: ', note);
    this.showLoading(true);
    
    try {
      // Pastikan format data benar
      const payload = {
        title: note.title,
        body: note.body,
      };
      
      console.log('Sending to API:', payload); // Debug log
      
      const result = await this.api.createNote(payload);
      
      console.log('API response:', result); // Debug log
      
      if (!result.error) {
        this.showSuccess(result.message);
        // Reload notes dari server
        await this.loadNotes();
      } else {
        this.showError('Gagal menambah catatan: ' + result.message);
      }
    } catch (error) {
      console.error('Add note error:', error);
      this.showError('Gagal menambah catatan: ' + error.message);
    }
    
    this.showLoading(false);
  }

  async deleteNote(id) {
    console.log('delete note called with ID: ', id);
    // Konfirmasi sebelum hapus
    if (!confirm('Yakin ingin menghapus catatan ini?')) {
      return;
    }
    
    this.showLoading(true);
    
    try {
    console.log('Deleting note from API:', id);
    const result = await this.api.getDeleteNote(id);
    
    console.log('Delete result:', result);
    
    if (!result.error) {
      console.log('Note deleted successfully!');
      this.showSuccess(result.message);
      await this.loadNotes();
    } else {
      console.error('Failed to delete:', result.message);
      this.showError('Gagal menghapus catatan: ' + result.message);
    }
  } catch (error) {
    console.error('Delete note error:', error);
    this.showError('Gagal menghapus catatan: ' + error.message);
  }
    
    this.showLoading(false);
  }


  showLoading(isLoading) {
    this.isLoading = isLoading;
    const loadingEl = document.getElementById('loadingIndicator');
    
    if (isLoading) {
      if (!loadingEl) {
        const loader = document.createElement('div');
        loader.id = 'loadingIndicator';
        loader.className = 'loading-overlay';
        loader.innerHTML = `
          <div class="loading-spinner">
            <div class="spinner"></div>
            <p>Memuat...</p>
          </div>
        `;
        document.body.appendChild(loader);
      }
    } else {
      if (loadingEl) {
        loadingEl.remove();
      }
    }
  }

  // Show success message
  showSuccess(message) {
    this.showNotification(message, 'success');
  }

  // Show error message
  showError(message) {
    this.showNotification(message, 'error');
  }

  // Show notification
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <span class="notification-icon">
        ${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
      </span>
      <span class="notification-message">${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      notification.classList.add('fade-out');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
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