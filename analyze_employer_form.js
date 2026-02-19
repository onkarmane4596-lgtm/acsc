const fs = require('fs');
const html = fs.readFileSync('employer_form.html', 'utf8');

// Regex to find typical question patterns
// Looking for text that looks like a question or field label
// Google Forms often wraps labels in specific structures, but raw text search is easiest for now.

const patterns = [
    /Name of the Employer/i,
    /Designation/i,
    /Name of the Organization/i,
    /Mobile Number/i,
    /Email ID/i,
    /Address/i,
    /Curriculum/i,
    /Syllabus/i,
    /Employability/i,
    /Technical Knowledge/i,
    /Communication Skills/i,
    /Problem Solving/i,
    /Team Work/i,
    /Ethics/i,
    /Overall/i
];

console.log("--- Scanning for specific keywords ---");
patterns.forEach(p => {
    const match = html.match(p);
    if (match) {
        console.log(`Found: ${match[0]}`);
        // Print context
        const idx = match.index;
        const context = html.substring(idx - 50, idx + 150).replace(/\s+/g, ' ');
        console.log(`Context: ...${context}...`);
    }
});

console.log("\n--- Scanning for numbered questions ---");
const questionRegex = /\d+\.\s+[^<]+/g;
let match;
while ((match = questionRegex.exec(html)) !== null) {
    console.log(`Possible Question: ${match[0]}`);
}

// Special check for radio button labels (Likert scale)
console.log("\n--- Scanning for Rating Scale ---");
if (html.includes("Excellent")) console.log("Found 'Excellent'");
if (html.includes("Good")) console.log("Found 'Good'");
if (html.includes("Satisfactory")) console.log("Found 'Satisfactory'");
if (html.includes("Unsatisfactory")) console.log("Found 'Unsatisfactory'");
