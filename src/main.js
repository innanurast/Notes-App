// import notesData from './data/local/notes.js';
import notesData from "./data/local/notes.js";
import NotesApi from "./data/remote/notes-api.js";

class main {
  constructor() {
    this.api = new NotesApi();
    console.log(
      "API methods:",
      Object.getOwnPropertyNames(Object.getPrototypeOf(this.api)),
    );
    this.notes = [];
    console.log("API instance:", this.api);
    this.notesList = document.getElementById("notesList");
    this.archivedNotesList = document.getElementById("archivedNotesList");
    this.isLoading = false;

    this.init();
  }

  async init() {
    await this.loadActiveNotes();
    await this.loadArchivedNotes();
    this.setupTabs();
    this.attachEventListeners();
  }

  setupTabs() {
    const activeTab = document.getElementById("activeTab");
    const archivedTab = document.getElementById("archivedTab");
    const activeContainer = document.getElementById("activeNotesContainer");
    const archivedContainer = document.getElementById("archivedNotesContainer");

    activeTab.addEventListener("click", () => {
      this.currentTab = "active";

      activeTab.classList.add("active");
      archivedTab.classList.remove("active");

      activeContainer.classList.add("active");
      archivedContainer.classList.remove("active");

      console.log("switched to active notes tab");
    });

    archivedTab.addEventListener("click", () => {
      this.currentTab = "archived";

      archivedTab.classList.add("active");
      activeTab.classList.remove("active");

      archivedContainer.classList.add("active");
      activeContainer.classList.remove("active");

      console.log("switched to archived notes tab");
    });
  }

  async loadActiveNotes() {
    this.showLoading(true);

    try {
      const result = await this.api.getNotes();

      if (!result.error) {
        console.log("Active note:", result.data);
        // console.log('Total notes:', result.data.length);
        this.notes = result.data;
        this.renderActiveNotes();
      } else {
        this.showError("Gagal memuat notes: " + result.message);
      }
    } catch (error) {
      console.error("load active notes error: ", +error.message);
    }

    this.showLoading(false);
  }

  async loadArchivedNotes() {
    this.showLoading(true);

    try {
      const result = await this.api.getNotesArchive();

      if (!result.error) {
        console.log("Archived Note:", result.data);
        // console.log('Total notes:', result.data.length);
        this.archivedNotes = result.data;
        this.renderArchivedNotes();
      } else {
        this.showError("Gagal memuat notes: " + result.message);
      }
    } catch (error) {
      console.error("load active notes error: ", +error.message);
    }

    this.showLoading(false);
  }

  attachEventListeners() {
    document.addEventListener("note-added", async (e) => {
      await this.addNote(e.detail);
    });

    document.addEventListener("note-deleted", async (e) => {
      console.log("note id to delete: ", e.detail.id);
      await this.deleteNote(e.detail.id);
    });

    document.addEventListener("note-archived", async (e) => {
      console.log("note archived: ", e.detail);
      await this.archiveNote(e.detail.id);
    });

    document.addEventListener("note-unarchived", async (e) => {
      console.log("note un-archived: ", e.detail);
      await this.unarchiveNote(e.detail.id);
    });
  }

  async addNote(note) {
    console.log("add note called with: ", note);
    this.showLoading(true);

    try {
      // Pastikan format data benar
      const payload = {
        title: note.title,
        body: note.body,
      };

      console.log("Sending to API:", payload); // Debug log

      const result = await this.api.createNote(payload);

      console.log("API response:", result); // Debug log

      if (!result.error) {
        this.showSuccess(result.message);
        // Reload notes dari server
        await this.loadActiveNotes();
      } else {
        this.showError("Gagal menambah catatan: " + result.message);
      }
    } catch (error) {
      console.error("Add note error:", error);
      this.showError("Gagal menambah catatan: " + error.message);
    }

    this.showLoading(false);
  }

  async deleteNote(id) {
    console.log("delete note called with ID: ", id);
    // Konfirmasi sebelum hapus
    if (!confirm("Yakin ingin menghapus catatan ini?")) {
      return;
    }

    this.showLoading(true);

    try {
      console.log("Deleting note from API:", id);
      const result = await this.api.getDeleteNote(id);

      console.log("Delete result:", result);

      if (!result.error) {
        console.log("Note deleted successfully!");
        this.showSuccess(result.message);
        await this.loadActiveNotes();
        await this.loadArchivedNotes();
      } else {
        console.error("Failed to delete:", result.message);
        this.showError("Gagal menghapus catatan: " + result.message);
      }
    } catch (error) {
      console.error("Delete note error:", error);
      this.showError("Gagal menghapus catatan: " + error.message);
    }

    this.showLoading(false);
  }

  async archiveNote(id) {
    this.showLoading(true);

    try {
      const result = await this.api.getSingleArchiveNotes(id);

      if (!result.error) {
        this.showSuccess(result.message);
        await this.loadActiveNotes();
        await this.loadArchivedNotes();
      } else {
        this.showError("Gagal mengarsipkan: " + result.message);
      }
    } catch (error) {
      this.showError("Gagal mengarsipkan: " + error.message);
    }

    this.showLoading(false);
  }

  async unarchiveNote(id) {
    this.showLoading(true);

    try {
      const result = await this.api.getSingleUnArchiveNotes(id);

      if (!result.error) {
        this.showSuccess(result.message);
        await this.loadActiveNotes();
        await this.loadArchivedNotes();
      } else {
        this.showError("Gagal memulihkan: " + result.message);
      }
    } catch (error) {
      this.showError("Gagal memulihkan: " + error.message);
    }

    this.showLoading(false);
  }

  renderActiveNotes() {
    this.renderNotes(this.notes, this.notesList, false);
  }

  renderArchivedNotes() {
    this.renderNotes(this.archivedNotes, this.archivedNotesList, true);
  }

  showLoading(isLoading) {
    this.isLoading = isLoading;
    const loadingEl = document.getElementById("loadingIndicator");

    if (isLoading) {
      if (!loadingEl) {
        const loader = document.createElement("div");
        loader.id = "loadingIndicator";
        loader.className = "loading-overlay";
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
    this.showNotification(message, "success");
  }

  // Show error message
  showError(message) {
    this.showNotification(message, "error");
  }

  // Show notification
  showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <span class="notification-icon">
        ${type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"}
      </span>
      <span class="notification-message">${message}</span>
    `;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
      notification.classList.add("fade-out");
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  renderNotes(notes, container, isArchived) {
    container.innerHTML = "";

    if (notes.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Belum ada catatan ${isArchived ? "arsip" : ""}</h3>
          <p>${isArchived ? "Arsipkan catatan yang sudah tidak aktif" : "Mulai tambahkan catatan baru di atas!"}</p>
        </div>
      `;
      return;
    }

    notes.forEach((note, index) => {
      console.log(
        `Creating card ${index + 1}:`,
        note.title,
        "| Archived:",
        isArchived,
      );

      const noteCard = document.createElement("note-card");
      noteCard.setAttribute("note-id", note.id);
      noteCard.setAttribute("title", note.title);
      noteCard.setAttribute("body", note.body);
      noteCard.setAttribute("created-at", note.createdAt);
      noteCard.setAttribute("is-archived", String(isArchived));
      container.appendChild(noteCard);
    });
  }
}

export default main;
