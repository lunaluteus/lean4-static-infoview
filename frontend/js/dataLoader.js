// ============================================================================
// Data Loading and File Handling
// ============================================================================
//
// Handles:
// - Loading HTML files with embedded info markers
// - Parsing meta information (export flags)
// - Setting up file picker and display toggles
// - Managing marker visibility based on user preferences
// ============================================================================

import { state, resetState } from './state.js';

let latestLoadId = 0;

/**
 * Process HTML data from a loaded file
 * @param {string} html - The HTML content to process
 * @param {string} filename - Name of the loaded file
 */
export function processHtmlData(html, filename = 'output.html') {
    // Reset state
    resetState();
    state.currentFile = filename;
    
    // Update filename display
    document.getElementById('current-file-name').textContent = filename;
    
    // Inject HTML into code content
    const codeContent = document.getElementById('code-content');
    codeContent.innerHTML = html;
    
    // Initialize InfoView
    window.initInfoview();
    document.getElementById('code-panel').scrollTo(0, 0);
}

/**
 * Load the default output.html file from the frontend directory
 */
export async function loadDefaultFile() {
    const loadId = ++latestLoadId;
    try {
        const response = await fetch('output.html');
        if (!response.ok) {
            throw new Error('File not found');
        }
        const html = await response.text();
        if (loadId !== latestLoadId) return;

        processHtmlData(html, 'output.html');
    } catch (error) {
        if (loadId !== latestLoadId) return;

        console.error('Error loading output.html:', error);
        alert('Error: Could not load output.html. Generate it first with: lake exe staticInfoView <file.lean>');
    }
}

/**
 * Load HTML from a user-selected file
 * @param {File} file - The file to load
 */
export function loadFromFile(file) {
    const loadId = ++latestLoadId;
    const reader = new FileReader();
    
    reader.onload = (e) => {
        if (loadId !== latestLoadId) return;

        try {
            const html = e.target.result;
            processHtmlData(html, file.name);
        } catch (error) {
            console.error('Error loading file:', error);
            alert(`Error: ${error.message}`);
        }
    };
    
    reader.onerror = () => {
        if (loadId !== latestLoadId) return;

        alert('Error reading file');
    };
    
    reader.readAsText(file);
}

/**
 * Setup file picker button and toggle event listeners
 */
export function setupFilePickerListeners() {
    const fileInput = document.getElementById('file-input');
    const changeFileBtn = document.getElementById('change-file-btn');
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            loadFromFile(e.target.files[0]);
            e.target.value = '';
        }
    });
    
    changeFileBtn.addEventListener('click', () => {
        // Trigger native file picker
        fileInput.click();
    });
}
