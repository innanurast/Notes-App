class NoteCard extends HTMLElement {
    static get observedAttributes() {
    return ['note-id', 'title', 'body', 'created-at'];
    }

    connectedCallback() {
    this.render();
    }

    render() {
    const noteId = this.getAttribute('note-id') || '';
    const title = this.getAttribute('title') || '';
    const body = this.getAttribute('body') || '';
    const createdAt = this.getAttribute('created-at') || '';
    const date = new Date(createdAt);
    const formattedDate = date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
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
        .delete-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .delete-btn:hover {
          background: #dc2626;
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
            <button class="delete-btn" data-note-id="${noteId}">🗑️</button>
        </div>
        </div>
    `;
    }

    attachEventListeners() {
    const deleteBtn = this.querySelector('.delete-btn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
        const noteId = e.target.dataset.noteId;
        console.log('Delete button clicked for note:', noteId);
            this.dispatchEvent(new CustomEvent('delete-note,', {
                detail: {id: noteId},
                bubbles: true,
                composed: true
            }));
        });
    }
  }
}

customElements.define('note-card', NoteCard);