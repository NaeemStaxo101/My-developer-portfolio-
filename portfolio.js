
const particleContainer = document.querySelector(
    ".background-particles"
);

// Create 35 particles

for (let i = 0; i < 100; i++) {

    // Create a new span element

    const particle = document.createElement("span");

    // Random horizontal position

    const positionX = Math.random() * 100;

    // Random vertical position

    const positionY = Math.random() * 100;

    // Random particle size

    const size = Math.random() * 4 + 2;

    // Random animation duration

    const duration = Math.random() * 8 + 5;

    // Random animation delay

    const delay = Math.random() * 8;

    // Apply the generated values

    particle.style.left = positionX + "%";

    particle.style.top = positionY + "%";

    particle.style.width = size + "px";

    particle.style.height = size + "px";

    particle.style.animationDuration = duration + "s";

    particle.style.animationDelay = delay + "s";

    // Add particle to the background

    particleContainer.appendChild(particle);

}


// Enable JavaScript-based section animations

document.documentElement.classList.add("js-enabled");


// Select all page sections

const sections = document.querySelectorAll(".page-section");


// Create an Intersection Observer

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        // Check if the section is visible

        if (entry.isIntersecting) {

            // Reveal the section

            entry.target.classList.add("is-visible");

            // Stop observing this section

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});


// Observe every section

sections.forEach(section => {

    observer.observe(section);

});







// ======================================
// TECHNOLOGY BACKGROUND SYSTEM
// ======================================


// Store information about my technologies

const technologyData = [

    {
        name: "JavaScript",
        tech: "javascript",
        sections: ["home", "projects", "languages", "contact"]
    },

    {
        name: "C++",
        tech: "cpp",
        sections: ["projects", "languages"]
    },

    {
        name: "HTML5",
        tech: "html",
        sections: ["home", "about", "languages"]
    },

    {
        name: "CSS3",
        tech: "css",
        sections: ["home", "about", "languages"]
    },

    {
        name: "Java",
        tech: "java",
        sections: ["projects", "languages"]
    },

    {
        name: "MySQL",
        tech: "mysql",
        sections: ["languages"]
    },

    {
        name: "PHP",
        tech: "php",
        sections: ["languages", "contact"]
    }

];


// Select all technology logos

const technologyLogos = document.querySelectorAll(".tech-logo");


// Select all sections, including Home

const backgroundSections = document.querySelectorAll(
    ".hero, .page-section"
);



// Connect technology data to HTML logos

technologyData.forEach(technology => {

    // Find the matching HTML logo

    const logo = document.querySelector(
        `[data-tech="${technology.tech}"]`
    );

    // Store the matching logo inside the object

    technology.element = logo;

});


console.log(technologyData);



// ======================================
// TECHNOLOGY SECTION OBSERVER
// ======================================


// Remember how visible each section is

const sectionVisibility = new Map();


// Create the technology observer

const technologyObserver = new IntersectionObserver((entries) => {

    // Update visibility information

    entries.forEach(entry => {

        sectionVisibility.set(
            entry.target,
            entry.isIntersecting ? entry.intersectionRatio : 0
        );

    });


    // Find the most visible section

    let currentSection = null;

    let highestRatio = 0;

    sectionVisibility.forEach((ratio, section) => {

        if (ratio > highestRatio) {

            highestRatio = ratio;

            currentSection = section;

        }

    });


    // Activate the appropriate technology logos

    if (currentSection) {

        const sectionId = currentSection.id;

        technologyData.forEach(technology => {

            if (technology.element) {

                technology.element.classList.toggle(
                    "active",
                    technology.sections.includes(sectionId)
                );

            }

        });

    }

}, {

    root: null,

    rootMargin: "-20% 0px -20% 0px",

    threshold: [0, 0.15, 0.3, 0.5, 0.75]

});


// Start observing every page section

backgroundSections.forEach(section => {

    technologyObserver.observe(section);

});




// ======================================
// EMAILJS CONTACT FORM SYSTEM
// ======================================


// Initialise EmailJS

emailjs.init({

    publicKey: "uU8y4zXgAvH7vStj3"

});


// Select the contact form

const contactForm = document.getElementById("contact-form");


// Select the form status message

const formStatus = document.getElementById("form-status");


// Listen for form submissions

contactForm.addEventListener("submit", function(event) {

    // Prevent the browser from refreshing the page

    event.preventDefault();


    // Collect information from the form

    const templateParams = {

        from_name: document.getElementById("name").value,

        from_email: document.getElementById("email").value,

        subject: document.getElementById("subject").value,

        message: document.getElementById("message").value

    };


    // Display sending message

    formStatus.textContent = "Sending your message...";


    // Select the submit button

    const submitButton = contactForm.querySelector(
        ".contact-submit"
    );


    // Disable button while sending

    submitButton.disabled = true;


    // Send the email through EmailJS

    emailjs.send(

        "service_49bcqsr",

        "template_a5rx192",

        templateParams

    )

    .then(function(response) {

        // Email successfully sent

        formStatus.textContent =
            "Your message has been sent successfully!";

        // Clear the form

        contactForm.reset();

        console.log("SUCCESS!", response.status);

    })

    .catch(function(error) {

        // Something went wrong

        formStatus.textContent =
            "Sorry, your message could not be sent. Please try again.";

        console.error("EMAILJS ERROR:", error);

    })

    .finally(function() {

        // Re-enable the submit button

        submitButton.disabled = false;

    });

});



