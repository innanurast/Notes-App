class NoteCard extends HTMLElement {
  static get observedAttributes() {
    return ["note-id", "title", "body", "created-at", "is-archived"];
  }

  connectedCallback() {
    this.render();
    setTimeout(() => this.attachEventListeners(), 0);
  }

  render() {
    const noteId = this.getAttribute("note-id") || "";
    const title = this.getAttribute("title") || "";
    const body = this.getAttribute("body") || "";
    const createdAt = this.getAttribute("created-at") || "";
    const isArchived = this.getAttribute("is-archived") === "true";

    const date = new Date(createdAt);
    const formattedDate = date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    this.innerHTML = `
        <style>
        .note-card {
            background: darkslateblue;
            border-radius: 12px;
            padding: 20px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
            transition: transform 0.2s, box-shadow 0.2s;
            position: relative;
            display: flex;
            flex-direction: column;
            height: 100%;
        }
        .note-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 4px 12px rgba(96, 165, 250, 0.3);
        }
        .note-header {
            display: flex;
            justify-content: space-between;
            align-items: start;
            margin-bottom: 12px;
        }
        .note-title {
            font-size: 18px;
            font-weight: 600;
            color: #60a5fa;
            flex: 1;
            word-wrap: break-word;
        }
        .note-body {
            color: #ffffffff;
            line-height: 1.6;
            margin-bottom: 16px;
            flex: 1;
            word-wrap: break-word;
        }
        .note-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 12px;
            border-top: 1px solid #3a3a3a;
        }
        .note-date {
            font-size: 12px;
            color: #ffffffff;
        }
        .date-icon {
            width: 16px;
            height: 16px;
            vertical-align: middle;
            margin-right: 5px;
        }
         .card-icon {
            width: 15px;
            height: 15px;
            vertical-align: middle;
        }
        .delete-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 3px 3px;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .delete-btn:hover {
          background: #dc2626;
        }
        .archive-btn, .unarchive-btn {
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          color: white;
          border: none;
          padding: 3px 3px;
          border-radius: 8px;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-weight: 600;
        }
        .archive-btn:hover {
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
          transform: scale(1.05);
        }
        .unarchive-btn {
          background: linear-gradient(135deg, #70bfff 0%, #667eea 100%);
        }
        .unarchive-btn:hover {
          background: linear-gradient(135deg, #70bfff 0%, #3556ea 100%);
        }
        </style>
        <div class="note-card">
        <div class="note-header">
            <h3 class="note-title">${title}</h3>
        </div>
        <p class="note-body">${body}</p>
        <div class="note-footer">
            <span class="note-date"> 
                <img src="icons/icons-date.png" alt="date icon" class="date-icon">${formattedDate}
            </span>
            <div class="note-actions">
                ${
                  isArchived
                    ? `<button class="unarchive-btn" data-id="${noteId}">
                    <img src="icons/icons8-undo-30.png" alt="undo icon" class="card-icon"></button>`
                    : `<button class="archive-btn" data-id="${noteId}">
                     <img src="icons/icons8-archive-48.png" alt="arsip icon" class="card-icon"></button>`
                }
                <button class="delete-btn" data-id="${noteId}">
                <img src="icons/icons8-delete-30.png" alt="delete icon" class="card-icon">
                </button>
            </div>
        </div>
    </div>
    `;
  }

  attachEventListeners() {
    const deleteBtn = this.querySelector(".delete-btn");
    const archiveBtn = this.querySelector(".archive-btn");
    const unarchiveBtn = this.querySelector(".unarchive-btn");

    // Helper function untuk attach listener
    const attachListener = (btn, eventName, label) => {
      if (!btn) return;

      const newBtn = btn.cloneNode(true);
      btn.replaceWith(newBtn);

      newBtn.addEventListener("click", () => {
        const noteId =
          newBtn.getAttribute("data-id") || this.getAttribute("note-id");

        console.log(`${label} clicked, ID:`, noteId);

        if (noteId) {
          this.dispatchEvent(
            new CustomEvent(eventName, {
              detail: { id: noteId },
              bubbles: true,
              composed: true,
            }),
          );
        } else {
          console.error(`${label}: No ID found`);
        }
      });
    };

    attachListener(deleteBtn, "note-deleted", "Delete");
    attachListener(archiveBtn, "note-archived", "Archive");
    attachListener(unarchiveBtn, "note-unarchived", "Unarchive");
  }
}

customElements.define("note-card", NoteCard);
