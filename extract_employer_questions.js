const fs = require('fs');
const html = fs.readFileSync('employer_form.html', 'utf8');

// Regex to find text that looks like a question number (1., 2., etc.)
// and capture the following text until a delimiter or tag.
// Google Forms often has questions in div role="heading" or similar.
// But valid text search usually works.

// Let's try to match "1. Question Text"
// We'll look for digits followed by a dot, whitespace, and then characters.
// We will print more context this time.

const regex = /(\d+)\.\s+([A-Za-z0-9\s\?,\/\-(')]+)/g;
let match;
const questions = [];

console.log("--- Extracting Questions ---");
while ((match = regex.exec(html)) !== null) {
    // Filter out short matches that might be dates or other noise
    if (match[2].length > 10) {
        console.log(`Q${match[1]}: ${match[2].trim()}`);
        questions.push(match[2].trim());
    }
}

// Fallback: If regex fails, let's dump text content around "1."
if (questions.length === 0) {
    console.log("Regex didn't find clear questions. Dumping context around '1. ':");
    const idx = html.indexOf("1.");
    if (idx !== -1) {
        console.log(html.substring(idx, idx + 500));
    }
}
