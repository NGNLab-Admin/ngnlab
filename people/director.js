let href = document.querySelector(".header-right")

// Collapsible side navigation
const navToggle = document.getElementById("navToggle")
const profileContainer = document.querySelector(".profile-container")
function setNavCollapsed(collapsed) {
    profileContainer.classList.toggle("nav-collapsed", collapsed)
    navToggle.setAttribute("aria-expanded", String(!collapsed))
    try { localStorage.setItem("navCollapsed", collapsed ? "1" : "0") } catch (e) {}
}
navToggle.addEventListener("click", () => {
    setNavCollapsed(!profileContainer.classList.contains("nav-collapsed"))
})
try {
    if (localStorage.getItem("navCollapsed") === "1") setNavCollapsed(true)
} catch (e) {}

// Hover labels for the collapsed (icon-only) side navigation
const navTip = document.createElement("div")
navTip.className = "nav-tip"
document.body.appendChild(navTip)
document.querySelectorAll(".side-nav-links a").forEach(link => {
    const label = link.textContent.replace(/\s+/g, " ").trim()
    link.setAttribute("aria-label", label)
    const show = () => {
        if (!profileContainer.classList.contains("nav-collapsed")) return
        const r = link.getBoundingClientRect()
        navTip.textContent = label
        navTip.style.top = (r.top + r.height / 2) + "px"
        navTip.style.left = (r.right + 8) + "px"
        navTip.classList.add("show")
    }
    const hide = () => navTip.classList.remove("show")
    link.addEventListener("mouseenter", show)
    link.addEventListener("mouseleave", hide)
    link.addEventListener("focus", show)
    link.addEventListener("blur", hide)
    link.addEventListener("click", hide)
})

// import publications from "../data/publications.json" assert { type: "json" }
let publications = []
fetch("../data/publications.json")
    .then(response => response.json())
    .then(data => {
        publications=data
        renderPublication()
    })
    .catch(error => {
        console.error("Error fetching JSON:", error);
    });
href.addEventListener("click", () => {
    window.location.href = "../index.html"
})
// import publications from "../data/publications.json" assert { type: "json" }
let patents = []
fetch("../data/patents.json")
    .then(response => response.json())
    .then(data => {
        patents=data
        renderPatents()
    })
    .catch(error => {
        console.error("Error fetching JSON:", error);
    });
href.addEventListener("click", () => {
    window.location.href = "../index.html"
})
let fundedProjects = []
fetch("../data/fundedProjects.json")
    .then(response => response.json())
    .then(data => {
        fundedProjects=data
        displayProjects()
    })
    .catch(error => {
        console.error("Error fetching JSON:", error);
    });
let projectsContainer = document.querySelector(".projects-container")
function displayProjects() {
    fundedProjects.forEach(project => {
        let singleProject = document.createElement("div")
        singleProject.classList.add("single-project")
        singleProject.innerHTML =   `
                                        <div class="project-title">${project.title}</div>
                                        <div class="funding-agency">
                                            <div class="funding-text">${project.agency}</div>
                                        </div>
                                    `
        projectsContainer.appendChild(singleProject)
    })
}
let consultancyProjects = []
fetch("../data/consultancyProjects.json")
    .then(response => response.json())
    .then(data => {
        consultancyProjects = data
        displayConsultancyProjects()
    })
    .catch(error => {
        console.error("Error fetching consultancyProjects.json:", error);
    });

let consultancyContainer = document.querySelector(".consultancy-container")

function displayConsultancyProjects() {
    consultancyProjects.forEach(project => {
        let singleConsultancy = document.createElement("div")
        singleConsultancy.classList.add("single-project") // reuse same styling
        singleConsultancy.innerHTML = `
            <div class="project-title">${project.title}</div>
            <div class="funding-agency">
                <div class="funding-text">${project.agency}</div>
            </div>
        `
        consultancyContainer.appendChild(singleConsultancy)
    })
}

const awards = [
     {
        title: " World’s Top 2% Scientists for 2022, 2023, and 2024 in the field of Information and Communication Technology",
        awardingAgency: "Stanford University, USA"
    },
    {
        title: "IEEE Publication Award, 2021 and 2023",
        awardingAgency: "IEEE Madras Section"
    },
    {
        title: "Young Faculty Research Fellowship under Visvesvaraya Ph.D. Scheme, 2019 and 2020",
        awardingAgency: "MeitY, Government of India"
    },
    {
        title: "Professional Achievement Award, 2017",
        awardingAgency: "IEEE Madras Section"
    },
    {
        title: "Raman Post-Doctoral Fellowship at USA, 2014 - 2015",
        awardingAgency: "University Grants Commission, India"
    },
    {
        title: "The Young Engineer Award, 2019",
        awardingAgency: "Institution of Engineers (India)"
    },
]
let awardsContainer = document.querySelector(".awards-container")
function displayAwards() {
    awards.forEach(award => {
        let singleAward = document.createElement("div")
        singleAward.classList.add("single-award")
        singleAward.innerHTML =   `
                                        <div class="award-title">${award.title}</div>
                                        <div class="awarding-agency">
                                            <div class="awarding">${award.awardingAgency}</div>
                                        </div>
                                    `
        awardsContainer.appendChild(singleAward)
    })
}
displayAwards()
let paperPresentations = [
    {
        title: "FLAIR: Fuzzy Logic-Based Aerial Intelligent Routing for Efficient Disaster Relief Operations",
        conference: "IEEE ICC 2026",
        country: "Glasgow, UK"
    },
    {
        title: "Advanced Cognitive System for Reliable Lane Switch Prediction in Autonomous Vehicles",
        conference: "IEEE FNWF 2024",
        country: "Dubai, UAE"
    },
    {
        title: "CardioNetFusion: A Deep Learning and Explainable AI Integrated System for Cardiovascular Disease Detection",
        conference: "IEEE ICDM 2024",
        country: "Abu Dhabi, UAE"
    },
    {
        title: "PointGAN: A Catalyst for Enhanced Vulnerable Road User Detection in Autonomous Navigation",
        conference: "IEEE VTC 2024",
        country: "Singapore"
    },
    {
        title: "Adaptive Model Predictive Control-Driven Approach for Visual Detection of Micro-UAVs",
        conference: "IEEE ICC 2024",
        country: "Denver, USA"
    },
    {
        title: "AI-empowered UAV Trajectory Optimization in 6G Aerial Networks",
        conference: "IEEE GLOBECOM 2023",
        country: "Kuala Lumpur, Malaysia"
    },
    {
        title: "Inter UAV Collision Avoidance using Deep-Q-Learning in Flocking Environment",
        conference: "IEEE UEMCOM 2019",
        country: "New York, USA"
    },
    {
        title: "Secured LTE-Wi-Fi Offloading Using RTT Based Evading Malicious Access Point (EMAP) Algorithm",
        conference: "ICCCS 2019",
        country: "Singapore"
    },
    {
        title: "SDN Assisted Middlebox Synchronization Mechanism for Next Generation Mobile Data Management System",
        conference: "ATC 2017",
        country: "San Francisco, USA"
    },
    {
        title: "Sensor-to-Vehicle Communication by using VANETs for Urban Parking",
        conference: "ICET 2016",
        country: "Singapore"
    },
    {
        title: "Cross-layer Optimization using Game Theory to Alleviate Unfairness in Wireless Networks",
        conference: "IEEE KICSS 2012",
        country: "Melbourne, Australia"
    },
    {
        title: "Throughput Enhancement in Ad hoc networks using Virtual Carrier Sensing Mechanisms",
        conference: "ICEIE 2010",
        country: "Kyoto, Japan"
    },
    {
        title: "Prevention of Denial of Service Attacks and Performance Enhancement in Mobile Ad hoc Networks",
        conference: "ITNG 2009",
        country: "Las Vegas, USA"
    },
    {
        title: "Priority Scheduling in Mobile Ad Hoc Networks with Improved Bandwidth Utilization",
        conference: "IEEE CCECE 2008",
        country: "Ontario, Canada"
    },
    {
        title: "Detection and Prevention of Selfish and Misbehaving Nodes at MAC Layer in Mobile Ad Hoc Networks",
        conference: "IEEE CCECE 2008",
        country: "Ontario, Canada"
    },
    {
        title: "An Enhanced MAC Protocols for Differentiated Services in Mobile Ad Hoc Networks (MANET)- A Profile Based Approach",
        conference: "CITA 2007",
        country: "Sarawak, Malaysia & Singapore"
    },
]
let paperPresentationContainer = document.querySelector(".paper-presentation-container")
function displayPapers() {
    paperPresentations.forEach(paper => {
        let card = document.createElement("div")
        card.classList.add("single-paper")
        card.innerHTML = `
            <div class="paper-title">${paper.title}</div>
            <div class="paper-venue">
                <span class="paper-conference">${paper.conference}</span>
                <span class="paper-location">${paper.country}</span>
            </div>
        `
        paperPresentationContainer.appendChild(card)
    })
}
displayPapers()
// let invitedTalks = [ 
//      {
//         title: "Visiting Researcher:",
//         location: "Department of Computer Science, Munster Technological University, Ireland",
//         date: "June 22-29, 2025 and May 21-27, 2026"
//     },
//      {
//         title: "Invited Visit:",
//         location: "Faculty of Computer Science and Information Technology, Universiti Malaya, Malaysia",
//         date: "November 21, 2025"
//     },
//     {
//         title: "International External Advisor:",
//         location: "Department of Electrical and  Electronics Engineering, Universiti Teknologi Petronas, Malaysia",
//         date: " October 16-20, 2023 and November 17-21, 2025"
//     },
//     {
//         title: "Intelligent Autonomous UAV Navigation under Partially Observable Spaces",
//         location: "University of Applied Sciences Jena, Germany",
//         date: "October 4, 2023"
//     },
//     {
//         title: "Visiting Scientist:",
//         location: "Department of Electrical Engineering & Information Technology, University of Applied Sciences Jena, Germany",
//         date: "September 26 to October 02, 2023"
//     },
//     {
//         title: "6G-Assisted UAV-Truck Networks: Towards Efficient Essential Services Delivery Applications",
//         location: "Department of Electronic and Electrical Engineering, Trinity College Dublin, Ireland",
//         date: "February 24, 2023"
//     },
//     {
//         title: "Visiting Researcher:",
//         location: "Department of Electronic and Electrical Engineering, Trinity College Dublin, Ireland",
//         date: "February 20-24, 2023"
//     },
//     {
//         title: "Convergence of AI and IoT for building Intelligent Society, Rochester Institute of Technology",
//         location: "Rochester, USA",
//         date: "October 8, 2019"
//     },
//     {
//         title: "Seamless Handoff in 5G Networks: Opportunities and Security Challenges",
//         location: "National University of Singapore, Singapore",
//         date: "February 26, 2019"
//     },
//     {
//         title: "An Optimised LTE - WiFi Data Offloading Technique for SDN-Assisted 5G Networks",
//         location: "Department of Computer Science, University of California, Davis, USA",
//         date: "June 3, 2016"
//     },
//     {
//         title: "Visiting Researcher:",
//         location: "Network Labs, Department of Computer Science, University of California, Davis, USA",
//         date: "June 2-8, 2016"
//     },
//     {
//         title: "Scheduling in LTE-Advanced: Key Design Issues and Recent Trends- A Survey",
//         location: "Department of Electrical Engineering, University of South Florida, USA",
//         date: "April 17, 2015"
//     },
//     {
//         title: "Visiting Researcher: ",
//         location: "iCONS Lab, Department of Electrical Engineering, University of South Florida, USA",
//         date: "April 10-17, 2015"
//     },
//     {
//         title: "Challenges in IEEE 802.16 Broadband Wireless Access",
//         location: "Department of Electronics and Computer Engineering, Brunel University, London, UK",
//         date: "April 23, 2009"
//     },
//     {
//         title: "WiMAX – Wireless Broadband Technologies – Research Trends",
//         location: "The Institution of Engineers (India), Karnataka State Centre, Bangalore",
//         date: "March 12, 2010"
//     },
// ]
// let invitedTalksContainer = document.querySelector(".invited-talks-container ul")
// function displayTalks() {
//     invitedTalks.forEach(invitedTalks => {
//         let talkHtml = document.createElement("li")
//         talkHtml.innerHTML =  `${invitedTalks.title} <span>${invitedTalks.location}</span>, ${invitedTalks.date}`
//         invitedTalksContainer.appendChild(talkHtml)
//     })
// }
// displayTalks()

let invitedTalks = [
    {
        institution: "Munster Technological University, Ireland",
        roles: ["Visiting Researcher"],
        date: "June 2025 & May 2026"
    },
    {
        institution: "Universiti Malaya, Malaysia",
        roles: ["Invited Academic Visit"],
        date: "November 2025"
    },
    {
        institution: "University of Applied Sciences Jena, Germany",
        roles: ["Invited Talk", "Visiting Scientist"],
        talk: "Intelligent Autonomous UAV Navigation under Partially Observable Spaces",
        date: "October 2023"
    },
    {
        institution: "Trinity College Dublin, Ireland",
        roles: ["Invited Talk", "Visiting Researcher"],
        talk: "6G-Assisted UAV-Truck Networks: Towards Efficient Essential Services Delivery Applications",
        date: "February 2023"
    },
    {
        institution: "Rochester Institute of Technology, USA",
        roles: ["Invited Talk"],
        talk: "Convergence of AI and IoT for Building an Intelligent Society",
        date: "October 2019"
    },
    {
        institution: "National University of Singapore, Singapore",
        roles: ["Invited Talk"],
        talk: "Seamless Handoff in 5G Networks: Opportunities and Security Challenges",
        date: "February 2019"
    },
    {
        institution: "University of California, Davis, USA",
        roles: ["Invited Talk", "Visiting Researcher"],
        talk: "An Optimised LTE–WiFi Data Offloading Technique for SDN-Assisted 5G Networks",
        date: "June 2016"
    },
    {
        institution: "University of South Florida, USA",
        roles: ["Invited Talk", "Visiting Researcher"],
        talk: "Scheduling in LTE-Advanced: Key Design Issues and Recent Trends – A Survey",
        date: "April 2015"
    },
    {
        institution: "Institution of Engineers (India), Karnataka State Centre, Bangalore",
        roles: ["Invited Talk"],
        talk: "WiMAX – Wireless Broadband Technologies – Research Trends",
        date: "March 2010"
    },
    {
        institution: "Brunel University, London, UK",
        roles: ["Invited Talk"],
        talk: "Challenges in IEEE 802.16 Broadband Wireless Access",
        date: "April 2009"
    },
]
let invitedTalksContainer = document.querySelector(".invited-talks-container ul")
function displayTalks() {
    invitedTalks.forEach(item => {
        let li = document.createElement("li")
        li.classList.add("engagement")
        let roles = item.roles.map(r => `<span class="role-tag">${r}</span>`).join("")
        li.innerHTML = `
            <div class="engagement-head">
                <span class="institution">${item.institution}</span>${roles}<span class="engagement-date">${item.date}</span>
            </div>
            ${item.talk ? `<div class="engagement-talk">“${item.talk}”</div>` : ""}
        `
        invitedTalksContainer.appendChild(li)
    })
}
displayTalks()

//console.log(publications.publications[0].year);
// let publications = []
let activeYear = "2023"
// import publications from "../data/publications.json" assert { type: "json" }
// Order: year (newest first) → journal → transaction → conference → month → day (newest first).
// Papers with no "type" are treated as journals.
// Papers without a month/day are placed after the dated ones in the same group.
function sortPublications(list) {
    const TYPE_RANK = { journal: 0, transaction: 1, conference: 2 }
    const rank = p => TYPE_RANK[p.type] ?? TYPE_RANK.journal

    return [...list].sort((a, b) =>
        Number(b.year) - Number(a.year)
        || rank(a) - rank(b)
        || (Number(b.month) || 0) - (Number(a.month) || 0)
        || (Number(b.day) || 0) - (Number(a.day) || 0)
    )
}
function renderPublication() {
    let currentYear = null
    let count = 0
    const publicationsContainer = document.querySelector(".publications-container")
    sortPublications(publications).forEach(publication => {
        if(publication.selective === true) {
            count++;
            if(publication.year !== currentYear) {
                currentYear = publication.year
                let year = document.createElement("h1")
                year.innerHTML =    `<div class="year-change">
                                        <h5>${publication.year}</h5>
                                    </div>`
                publicationsContainer.appendChild(year)
            }
            let parentDiv = document.createElement("div")
            parentDiv.classList.add("publication")
            let titleDiv = document.createElement("a")
            titleDiv.classList.add("title")
            titleDiv.href = publication.doi
            titleDiv.innerText = publication.title
            let authorDiv = document.createElement("div")
            authorDiv.classList.add("author")
            let authorText = document.createTextNode(publication.author)
            authorDiv.appendChild(authorText)
            let detailsDiv = document.createElement("div")
            detailsDiv.classList.add("details")
            let confDiv = document.createElement("div")
            confDiv.classList.add("doi")
            let confText = document.createTextNode(publication.conference)
            confDiv.appendChild(confText)
            let doiDiv = document.createElement("a")
            // confDiv.appendChild(doiDiv)
            doiDiv.classList.add("doi-a")
            doiDiv.href = publication.doi
            doiDiv.target = "_blank"
            doiDiv.innerHTML = publication.doi
            // doiDiv.appendChild(doiText)
            let impactScoreDiv = document.createElement("div")
            impactScoreDiv.classList.add("impact-score")
            let impactScoreText = document.createTextNode(publication.year)
            impactScoreDiv.appendChild(impactScoreText)
            parentDiv.appendChild(titleDiv)
            parentDiv.appendChild(authorDiv)
            detailsDiv.appendChild(confDiv)
            // detailsDiv.appendChild(doiDiv)
            parentDiv.appendChild(detailsDiv)
            publicationsContainer.appendChild(parentDiv)
        }
    })
}
function renderPatents() {
    let currentYear = null
    let count = 0
    const patentsContainer = document.querySelector(".patents-container")
    patents.forEach(patent => {
            count++;
            /*if(patent.year !== currentYear) {
                currentYear = patent.year
                let year = document.createElement("h1")
                year.innerHTML =    `<div class="year-change">
                                        <h5>${patent.year}</h5>
                                    </div>`
                patentsContainer.appendChild(year)
            }*/
            let parentDiv = document.createElement("div")
            parentDiv.classList.add("publication")
            let titleDiv = document.createElement("div")
            titleDiv.classList.add("title")
            titleDiv.innerText = patent.title
            let authorDiv = document.createElement("div")
            authorDiv.classList.add("author")
            let authorText = document.createTextNode("Inventors: " + patent.inventors)
            let lineBreak = document.createElement("br");
            let publishedText = document.createTextNode("Published: " + patent.year)
            authorDiv.appendChild(authorText)
            authorDiv.appendChild(lineBreak)
            authorDiv.appendChild(publishedText)
            parentDiv.appendChild(titleDiv)
            parentDiv.appendChild(authorDiv)
            patentsContainer.appendChild(parentDiv)
    })
}
