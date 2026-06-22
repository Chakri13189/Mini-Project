function generateResume() {

let name = document.getElementById("name").value;
let skills = document.getElementById("skills").value;
let education = document.getElementById("education").value;

let resume = `
Name: ${name}

Education: ${education}

Skills: ${skills}

Profile:
A passionate developer with strong interest in technology and problem solving.
`;

document.getElementById("output").innerText = resume;

}