const linkedinUrlInput = document.getElementById('linkedinUrl');
const generateBtn = document.getElementById('generateBtn');
const resultSection = document.getElementById('resultSection');
const errorSection = document.getElementById('errorSection');
const summaryText = document.getElementById('summaryText');
const resultUrl = document.getElementById('resultUrl');
const errorText = document.getElementById('errorText');
const copyBtn = document.getElementById('copyBtn');

// Handle form submission
async function handleSubmit() {
    const url = linkedinUrlInput.value.trim();
    
    if (!url) {
        showError('Please enter a LinkedIn URL');
        return;
    }
    
    if (!url.includes('linkedin.com')) {
        showError('Please enter a valid LinkedIn URL');
        return;
    }
    
    // Hide previous results and errors
    resultSection.style.display = 'none';
    errorSection.style.display = 'none';
    
    // Show loading state
    setLoading(true);
    
    try {
        const response = await fetch('/api/summarize', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url }),
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate summary');
        }
        
        if (data.success) {
            showResult(data.summary, data.url);
        } else {
            throw new Error(data.error || 'Failed to generate summary');
        }
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || 'An error occurred. Please try again.');
    } finally {
        setLoading(false);
    }
}

function setLoading(isLoading) {
    generateBtn.disabled = isLoading;
    const btnText = generateBtn.querySelector('.btn-text');
    const btnLoader = generateBtn.querySelector('.btn-loader');
    
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoader.style.display = 'flex';
    } else {
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

function showResult(summary, url) {
    summaryText.textContent = summary;
    resultUrl.textContent = url;
    resultSection.style.display = 'block';
    errorSection.style.display = 'none';
}

function showError(message) {
    errorText.textContent = message;
    errorSection.style.display = 'block';
    resultSection.style.display = 'none';
}

function copyToClipboard() {
    const text = summaryText.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        // Visual feedback
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        `;
        copyBtn.style.color = 'var(--success-color)';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.style.color = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        showError('Failed to copy to clipboard');
    });
}

// Event listeners
generateBtn.addEventListener('click', handleSubmit);
linkedinUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSubmit();
    }
});
copyBtn.addEventListener('click', copyToClipboard);


