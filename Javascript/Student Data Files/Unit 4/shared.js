// shared.js
// jessica amaya

// For Page 1: Save text to localStorage when the button is clicked
if (document.getElementById('saveText')) {
    document.getElementById('saveText').addEventListener('click', () => {
        const inputText = document.getElementById('inputText').value;
        if (inputText) {
            localStorage.setItem('sharedText', inputText);
            alert('Text saved!');
        } else {
            alert('Please enter some text.');
        }
    });
}

// For Page 2: Display the saved text
if (document.getElementById('displayText')) {
    const savedText = localStorage.getItem('sharedText');
    if (savedText) {
        document.getElementById('displayText').textContent = `Transferred Text: ${savedText}`;
    }
}
