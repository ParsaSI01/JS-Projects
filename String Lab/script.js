const form = document.getElementById('analyzerForm');
const input = document.getElementById('inputText');
const output = document.getElementById('results');
const emptyState = document.getElementById('emptyState');
const charCount = document.getElementById('charCount');
const statusMessage = document.getElementById('statusMessage');
const resultTag = document.getElementById('resultTag');
const notice = document.getElementById('notice');
const clearButton = document.getElementById('clearButton');

const MAX_LENGTH = 500;

// Update the character counter while typing.
input.addEventListener('input', () => {
    charCount.textContent = `${input.value.length} / ${MAX_LENGTH}`;
    statusMessage.textContent = '';
});

// Analyze the text when the form is submitted.
form.addEventListener('submit', (event) => {
    event.preventDefault();
    analyzeText();
});

// Clear the input and reset the results.
clearButton.addEventListener('click', () => {
    input.value = '';
    output.replaceChildren();

    charCount.textContent = `0 / ${MAX_LENGTH}`;
    resultTag.textContent = 'WAITING FOR INPUT';
    statusMessage.textContent = '';

    emptyState.hidden = false;
    output.hidden = true;
    notice.hidden = true;

    input.focus();
});

function analyzeText() {
    const text = input.value;

    if (text.trim() === '') {
        statusMessage.textContent = 'Please enter some text before analyzing.';
        input.focus();
        return;
    }

    const lowerCaseText = text.toLowerCase();
    const firstA = text.indexOf('a');

    const results = [
        {
            label: 'Character count',
            value: text.length,
            detail: 'Including spaces and punctuation.',
        },
        {
            label: 'Uppercase',
            value: text.toUpperCase(),
            detail: 'Converted using toUpperCase().',
        },
        {
            label: 'Contains "js"',
            value: lowerCaseText.includes('js') ? 'Yes' : 'No',
            detail: 'Case-insensitive search using includes().',
        },
        {
            label: 'First occurrence of "a"',
            value: firstA === -1 ? 'Not found' : `Position ${firstA}`,
            detail: 'Uses indexOf(). Positions start at zero.',
        },
        {
            label: 'Reversed text',
            value: Array.from(text).reverse().join(''),
            detail: 'Uses reverse() and join().',
        },
        {
            label: 'Separated characters',
            value: Array.from(text).join(' · '),
            detail: 'Uses split() and join().',
        },
        {
            label: 'Starts with a greeting',
            value: lowerCaseText.startsWith('hello') ? 'Yes' : 'No',
            detail: 'Checks whether the text starts with "hello".',
        },
    ];

    renderResults(results);

    // Show a warning if the text is longer than 20 characters.
    if (text.trim().length > 20) {
        notice.textContent = 'Your text is a little long. Consider keeping it shorter.';
        notice.hidden = false;
    }
    else {
        notice.hidden = true;
    }

    statusMessage.textContent = '';
    resultTag.textContent = 'ANALYSIS COMPLETE';
}

function renderResults(results) {
    const fragment = document.createDocumentFragment();

    results.forEach((result) => {
        const card = document.createElement('article');
        card.className = 'result-card';

        const label = document.createElement('p');
        label.className = 'result-label';
        label.textContent = result.label;

        const value = document.createElement('p');
        value.className = 'result-value';
        value.textContent = result.value;

        const detail = document.createElement('p');
        detail.className = 'result-detail';
        detail.textContent = result.detail;

        card.append(label, value, detail);
        fragment.append(card);
    });

    output.replaceChildren(fragment);

    emptyState.hidden = true;
    output.hidden = false;
}
