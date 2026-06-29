let mood = localStorage.getItem("mood");

let subjects = JSON.parse(localStorage.getItem("subjects"));

let moodMessage = document.getElementById("moodMessage");

let planList = document.getElementById("planList");

let motivation = document.getElementById("motivation");

let duration;

if(mood=="happy"){

    moodMessage.innerHTML="😊 You're Feeling Happy!";

    duration="45 Minutes";

    motivation.innerHTML="🎉 Great mood! Keep learning and enjoy your studies.";

}

else if(mood=="sad"){

    moodMessage.innerHTML="😔 You're Feeling Sad";

    duration="35 Minutes";

    motivation.innerHTML="💙 Small efforts every day make a big difference.";

}

else if(mood=="stressed"){

    moodMessage.innerHTML="😫 You're Feeling Stressed";

    duration="25 Minutes";

    motivation.innerHTML="🌸 Relax. Study one topic at a time.";

}

else{

    moodMessage.innerHTML="😴 You're Feeling Tired";

    duration="20 Minutes";

    motivation.innerHTML="☕ Take small breaks and don't overwork yourself.";

}

for(let i=0;i<subjects.length;i++){

    planList.innerHTML += `
    <div class="subject">
        📚 ${subjects[i]} - ${duration}
    </div>
    `;

    if((i+1)%2==0 && i!=subjects.length-1){

        planList.innerHTML += `
        <div class="break">
            ☕ Take a 15 Minute Break
        </div>
        `;

    }

}

function downloadPlan(){

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Smart Revision Planner", 20, 20);

    doc.setFontSize(14);
    doc.text("Mood : " + mood, 20, 35);

    let y = 50;

    for(let i=0; i<subjects.length; i++){

        doc.text(subjects[i] + " - " + duration, 20, y);

        y += 12;

        if((i+1)%2==0 && i!=subjects.length-1){

            doc.text("Break - 15 Minutes",20,y);

            y += 12;

        }

    }

    doc.save("Revision_Plan.pdf");

}

function newPlan(){

    localStorage.clear();

    window.location.href="index.html";

}