class NotesApi {
    constructor() {
        this.baseURL = 'https://notes-api.dicoding.dev/v2';
    }

    // get notes (non-archived)
    async getNotes() {
        try {
            const response = await fetch (`${this.baseURL}/notes`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const responseJson = await response.json();
            if (responseJson.status === 'success') {
                return {
                    error: false,
                    data: responseJson.data,
                };
            } else {
                return {
                    error: true,
                    message: responseJson.message,
                };
            }
        } catch (error) {
            return {
                error: true,
                message: error.message,
            }; 
        } 
    }

    // get archived notes
    async getNotesArchive() {
        try {
            const response = await fetch (`${this.baseURL}/notes/archived`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const responseJson = await response.json();
            if (responseJson.status === 'success') {
                return {
                    error: false,
                    data: responseJson.data,
                };
            } else {
                return {
                    error: true,
                    message: responseJson.message,
                };
            }
        } catch (error) {
            return {
                error: true,
                message: error.message,
            }; 
        } 
    }

    // get single notes
    async getSingleNotes(id) {
        try {
            const response = await fetch (`${this.baseURL}/notes/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const responseJson = await response.json();
            if (responseJson.status === 'success') {
                return {
                    error: false,
                    data: responseJson.data,
                };
            } else {
                return {
                    error: true,
                    message: responseJson.message,
                };
            }
        } catch (error) {
            return {
                error: true,
                message: error.message,
            }; 
        } 
    }

    // get archive note (id)
    async getSingleArchiveNotes(id) {
        try {
            const response = await fetch (`${this.baseURL}/notes/${id}/archive`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const responseJson = await response.json();
            if (responseJson.status === 'success') {
                return {
                    error: false,
                    data: responseJson.data,
                };
            } else {
                return {
                    error: true,
                    message: responseJson.message,
                };
            }
        } catch (error) {
            return {
                error: true,
                message: error.message,
            }; 
        } 
    }

    // get unarchive notes (id)
    async getSingleUnArchiveNotes(id) {
        try {
            const response = await fetch (`${this.baseURL}/notes/${id}/unarchive`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const responseJson = await response.json();
            if (responseJson.status === 'success') {
                return {
                    error: false,
                    data: responseJson.data,
                };
            } else {
                return {
                    error: true,
                    message: responseJson.message,
                };
            }
        } catch (error) {
            return {
                error: true,
                message: error.message,
            }; 
        } 
    }

    // create note
    async createNote({ title, body }) {
    try {
        console.log('=== CREATE NOTE DEBUG ===');
        console.log('Input data:', { title, body });
        console.log('Title type:', typeof title);
        console.log('Body type:', typeof body);
        console.log('Title length:', title?.length);
        console.log('Body length:', body?.length);
        
        const payload = { title, body };
        console.log('Payload to send:', payload);
        console.log('Stringified payload:', JSON.stringify(payload));

        const response = await fetch(`${this.baseURL}/notes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);

        const responseJson = await response.json();
        console.log('Response body:', responseJson);

        if (responseJson.status === 'success') {
            return {
                error: false,
                data: responseJson.data,
                message: 'Catatan berhasil ditambahkan!',
            };
        } else {
            return {
                error: true,
                message: responseJson.message,
            };
        }
    } catch (error) {
        console.error('Create note error:', error);
        return {
            error: true,
            message: error.message,
        };
    }
    }

    // get delete notes (id)
    async getDeleteNote(id) {
        try {
            const response = await fetch (`${this.baseURL}/notes/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const responseJson = await response.json();
            if (responseJson.status === 'success') {
                return {
                    error: false,
                    message: 'Note berhasil dihapus!',
                };
            } else {
                return {
                    error: true,
                    message: responseJson.message,
                };
            }
        } catch (error) {
            return {
                error: true,
                message: error.message,
            }; 
        } 
    }
}

export default NotesApi;