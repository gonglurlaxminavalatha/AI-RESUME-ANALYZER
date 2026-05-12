document.getElementById("resumeFile")
.addEventListener("change",
async function(event){

    const file =
    event.target.files[0];

    if(file){

        if(file.type ===
        "application/pdf"){

            const reader =
            new FileReader();

            reader.onload =
            async function(){

                const typedarray =
                new Uint8Array(
                reader.result);

                const pdf =
                await pdfjsLib
                .getDocument(
                typedarray).promise;

                let text = "";

                for(let i = 1;
                    i <= pdf.numPages;
                    i++){

                    const page =
                    await pdf.getPage(i);

                    const content =
                    await page
                    .getTextContent();

                    const strings =
                    content.items.map(
                    item => item.str);

                    text +=
                    strings.join(" ");
                }

                document
                .getElementById(
                "resumeText")
                .value = text;
            };

            reader.readAsArrayBuffer(file);

        } else {

            const reader =
            new FileReader();

            reader.onload =
            function(e){

                document
                .getElementById(
                "resumeText")
                .value =
                e.target.result;
            };

            reader.readAsText(file);
        }
    }
});

function analyzeResume(){

    let text = document
    .getElementById(
    "resumeText")
    .value;

    const skills = [

        "Java",
        "Python",
        "SQL",
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Power BI",
        "Excel"
    ];

    let foundSkills = [];
    let missingSkills = [];

    skills.forEach(skill => {

        if(text.toLowerCase()
        .includes(
        skill.toLowerCase())){

            foundSkills.push(skill);

        } else {

            missingSkills.push(skill);
        }
    });

    let score =
    foundSkills.length * 10;

    if(score > 100){
        score = 100;
    }

    let scoreColor = "red";

    if(score >= 50){
        scoreColor = "orange";
    }

    if(score >= 80){
        scoreColor = "green";
    }

    let role =
    "No Matching Role Found";

    if(foundSkills.includes("Java")
    &&
    foundSkills.includes("SQL")){

        role = "Java Developer";
    }

    if(foundSkills.includes("HTML")
    &&
    foundSkills.includes("CSS")
    &&
    foundSkills.includes(
    "JavaScript")){

        role =
        "Frontend Developer";
    }

    if(foundSkills.includes(
    "Python")){

        role =
        "Python Developer";
    }

    if(foundSkills.includes(
    "Power BI")
    &&
    foundSkills.includes(
    "Excel")){

        role =
        "Data Analyst";
    }

    document
    .getElementById("result")
    .innerHTML = `

    <h2 class="score"
    style="color:${scoreColor};">

    Resume Score:
    ${score}/100

    </h2>

    <h3>Skills Found:</h3>

    <p class="skills">

    ${foundSkills.join(", ")}

    </p>

    <h3>Missing Skills:</h3>

    <p class="missing">

    ${missingSkills.join(", ")}

    </p>

    <h3>Suggested Job Role:</h3>

    <p class="role">

    ${role}

    </p>

    <h3>AI Suggestion:</h3>

    <p>

    Add more technical skills,
    certifications, and projects
    to improve your ATS score.

    </p>
    `;
}