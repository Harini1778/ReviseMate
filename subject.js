let count = localStorage.getItem("count");

let container = document.getElementById("subjectContainer");

for(let i=1; i<=count; i++){

    container.innerHTML += `
        <label>Subject ${i}</label><br>
        <input type="text" id="subject${i}" placeholder="Enter Subject ${i}">
        <br><br>
    `;

}

function saveSubjects(){

    let subjects = [];

    for(let i=1; i<=count; i++){

        let name = document.getElementById("subject"+i).value;

        subjects.push(name);

    }

    localStorage.setItem("subjects", JSON.stringify(subjects));

    window.location.href="mood.html";

}