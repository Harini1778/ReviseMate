function goNext(){

    let count = document.getElementById("subjectCount").value;

    if(count==""){
        alert("Please enter the number of subjects.");
        return;
    }

    localStorage.setItem("count", count);

    window.location.href="subject.html";
}