class NoteForm extends HTMLElement {
    connectedCallback() {
    this.render();
    this.attachEventListeners();
    }

    render() {
    this.innerHTML = `
        <style>
        .form-group {
            margin-bottom: 20px;
        }
        .form-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 500;
            color: #ffffff;
        }
        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 12px;
            border: 2px solid #ffffff;
            border-radius: 8px;
            background: #ffffff;
            color: #5c5656;
            font-size: 14px;
            font-family: inherit;
            transition: border-color 0.2s;
        }
        .form-group input:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #60a5fa;
        }
        .form-group textarea {
            resize: vertical;
            min-height: 120px;
        }
        .validation-message {
            margin-top: 6px;
            font-size: 14px;
            min-height: 18px;
        }
        .validation-message.error {
            color: #ef4444;
        }
        .validation-message.success {
            color: #01cb01;
        }
        .char-count {
            font-size: 12px;
            color: #888;
            text-align: right;
            margin-top: 4px;
        }
        .submit-btn {
            width: 100%;
            padding: 16px;
            background: linear-gradient(135deg, #ff6b9d 0%, #c44569 100%);
            color: white;
            border: none;
            border-radius: 15px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(255, 107, 157, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        .submit-btn:hover:not(:disabled) {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(255, 107, 157, 0.5);
        }

        .submit-btn:active:not(:disabled) {
            transform: translateY(-1px);
        }

        .submit-btn:disabled {
            background: linear-gradient(135deg, #ccc 0%, #999 100%);
            cursor: not-allowed;
            opacity: 0.6;
            box-shadow: none;
        }
        .plus-icon {
            width: 25px;
            height: 25px;
            vertical-align: middle;
            margin-right: 5px;
        }
        </style>
        <form id="noteForm">
        <div class="form-group">
            <label for="noteTitle">Judul Catatan</label>
            <input 
            type="text" 
            id="noteTitle" 
            name="title" 
            placeholder="Masukkan judul catatan (minimal 5 karakter)" 
            autocomplete="off"
            required
            />
            <div class="validation-message" id="titleValidation"></div>
            <div class="char-count" id="titleCharCount">0 karakter</div>
        </div>
        <div class="form-group">
            <label for="noteBody">Isi Catatan</label>
            <textarea 
            id="noteBody" 
            name="body" 
            placeholder="Tulis isi catatan Anda (minimal 20 karakter)" 
            required
            ></textarea>
            <div class="validation-message" id="bodyValidation"></div>
            <div class="char-count" id="bodyCharCount">0 karakter</div>
        </div>
        <button type="submit" class="submit-btn" id="submitBtn" disabled>
            <img src="icons/icons-plus.png" alt="plus icon" class="plus-icon"> Tambah Catatan
        </button>
        </form>
    `;
    }

    attachEventListeners() {
    const form = this.querySelector('#noteForm');
    const titleInput = this.querySelector('#noteTitle');
    const bodyInput = this.querySelector('#noteBody');
    const titleValidation = this.querySelector('#titleValidation');
    const bodyValidation = this.querySelector('#bodyValidation');
    const titleCharCount = this.querySelector('#titleCharCount');
    const bodyCharCount = this.querySelector('#bodyCharCount');
    const submitBtn = this.querySelector('#submitBtn');

    titleInput.addEventListener('input', (e) => {
        const value = e.target.value;
        const length = value.length;
        titleCharCount.textContent = `${length} karakter`;

        if (length === 0) {
        titleValidation.textContent = '';
        titleValidation.className = 'validation-message';
        } else if (length < 5) {
        titleValidation.textContent = `Judul terlalu pendek (minimal 5 karakter, sekarang ${length})`;
        titleValidation.className = 'validation-message error';
        } else {
        titleValidation.textContent = 'Judul valid';
        titleValidation.className = 'validation-message success';
        }

        this.validateForm();
    });

    bodyInput.addEventListener('input', (e) => {
        const value = e.target.value;
        const length = value.length;
        bodyCharCount.textContent = `${length} karakter`;

        if (length === 0) {
        bodyValidation.textContent = '';
        bodyValidation.className = 'validation-message';
        } else if (length < 20) {
        bodyValidation.textContent = `Isi catatan terlalu pendek (minimal 20 karakter, sekarang ${length})`;
        bodyValidation.className = 'validation-message error';
        } else {
        bodyValidation.textContent = 'Isi catatan valid';
        bodyValidation.className = 'validation-message success';
        }

        this.validateForm();
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = titleInput.value.trim();
        const body = bodyInput.value.trim();

         console.log('Form submitted:', { title, body });
         
        if (title.length >= 5 && body.length >= 20) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Menyimpan...';

        const newNote = {
            title: title,
            body: body,
        };

        this.dispatchEvent(new CustomEvent('note-added', {
            detail: newNote,
            bubbles: true,
            composed: true
        }));

        setTimeout(() => {
            form.reset();
            titleValidation.textContent = '';
            bodyValidation.textContent = '';
            titleCharCount.textContent = '0 karakter';
            bodyCharCount.textContent = '0 karakter';
            submitBtn.textContent = 'Tambah Catatan';
        }, 1000)
        }
    });
    }

    validateForm() {
    const titleInput = this.querySelector('#noteTitle');
    const bodyInput = this.querySelector('#noteBody');
    const submitBtn = this.querySelector('#submitBtn');

    const titleValid = titleInput.value.trim().length >= 5;
    const bodyValid = bodyInput.value.trim().length >= 20;

    submitBtn.disabled = !(titleValid && bodyValid);
    }
}


customElements.define('note-form', NoteForm);