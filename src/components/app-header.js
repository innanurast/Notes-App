class AppHeader extends HTMLElement {
    connectedCallback() {
    this.render();
    }

    render() {
    this.innerHTML = `
        <style>
        .header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 20px 0;
        }
        .header-title {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        .header-title h1 {
            font-size: 32px;
            font-weight: 700;
        }
        .header-icon {
            font-size: 40px;
        }
        .header-subtitle {
            color: #ffffff;
            margin-top: 4px;
            font-size: 14px;
        }
        </style>
        <div class="header">
        <div class="header-title">
            <span class="header-icon">🌸</span>
            <div>
            <h1>Kawaii Notes</h1>
            <p class="header-subtitle">Simpan catatanmu dengan indah</p>
            </div>
        </div>
        </div>
    `;
    }
}

customElements.define('app-header', AppHeader);