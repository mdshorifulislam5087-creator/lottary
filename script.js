let topics = [
    "html boiler code",
    "p, pre, bold, u, I tag",
    "Heading Tag",
    "Anchor Tag",
    "img Tag",
    "Video Tag",
    "Input Tag",
    "Table Tag",
    "Form Tag",
    "Css Background Change",
    "Css Text Color Change",
    "JavaScript alert",
    "Document.Write",
    "Console.log",
    "JavaScript input",
    "Even & Odd Program",
    "Positive & Negative Program",
    "Vowel & Consonant Check",
    "Print 1–100 in JS",
    "jQuery (*_*)",
];

function typeText(text, element){
    element.innerHTML = "";
    let i = 0;

    let typing = setInterval(()=>{
        element.innerHTML += text.charAt(i);
        i++;

        if(i >= text.length){
            clearInterval(typing);
        }
    }, 60);
}

function generate(){
    document.getElementById("clickSound").play();

    let randomTopic = topics[Math.floor(Math.random() * topics.length)];
    let output = document.getElementById("output");

    typeText(randomTopic, output);
}
