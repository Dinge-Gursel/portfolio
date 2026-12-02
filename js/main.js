
const EMAILJS_CONFIG = {
    publicKey: "IqEGCT65zXfYjCHoh",
    serviceId: "service_ieybquj",
    templateId: "template_6zd3l0n"
};

const projects = [
    {
        id: "todo",
        title: "To-Do Manager",
        description: "Application de gestion de tâches développée avec Vue 3 et TypeScript. Elle permet de créer, supprimer, filtrer et suivre les tâches, avec sauvegarde des données dans le navigateur.",
        image: "img/project1.png",
        technologies: ["Vue 3", "TypeScript", "Vite", "LocalStorage"]
    },
    {
        id: "blog",
        title: "Blog Manager",
        description: "Application de gestion d'articles développée avec React et TypeScript. Elle comprend plusieurs pages de consultation et de création d'articles, une gestion centralisée des données et une persistance locale.",
        image: "img/project2.png",
        technologies: ["React", "TypeScript", "Vite", "Context API", "LocalStorage"]
    },
    {
        id: "vote",
        title: "Compose ton vote",
        description: "Projet de mise en place d'une architecture multi-services avec Docker Compose. Il mobilise plusieurs conteneurs applicatifs, une base de données et un service de traitement des votes.",
        image: "img/project3.png",
        technologies: ["Docker", "Docker Compose", "Redis", "PostgreSQL"]
    },
    {
        id: "tipe",
        title: "TIPE — Dynamique des polynômes complexes",
        description: "Travail scientifique consacré à l'étude de l'itération des polynômes complexes. L'objectif est d'analyser le comportement des orbites et la dynamique au voisinage de points fixes, notamment dans le cadre des points fixes indifférents associés à un multiplicateur irrationnel de module 1.",
        image: "img/project4.png",
        technologies: [
            "Analyse complexe",
            "Polynômes",
            "Itération",
            "Dynamique holomorphe",
            "Points fixes"
        ]
    }
];

function buildCarousel() {
    const inner = document.getElementById("carouselInner");
    const indicators = document.getElementById("carouselIndicators");

    if (!inner || !indicators) {
        return;
    }

    inner.replaceChildren();
    indicators.replaceChildren();

    projects.forEach((project, index) => {
        const item = document.createElement("div");
        item.className = `carousel-item${index === 0 ? " active" : ""}`;

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = `Illustration du projet ${project.title}`;
        image.className = "d-block w-100";

        const caption = document.createElement("div");
        caption.className = "carousel-caption";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        caption.append(title, description);
        item.append(image, caption);
        inner.appendChild(item);

        const indicator = document.createElement("button");
        indicator.type = "button";
        indicator.setAttribute("data-bs-target", "#projectCarousel");
        indicator.setAttribute("data-bs-slide-to", String(index));
        indicator.setAttribute("aria-label", `Afficher le projet ${index + 1}`);

        if (index === 0) {
            indicator.className = "active";
            indicator.setAttribute("aria-current", "true");
        }

        indicators.appendChild(indicator);
    });
}

function initProjectModal() {
    const modal = document.getElementById("projectModal");

    if (!modal) {
        return;
    }

    const title = document.getElementById("projectModalTitle");
    const description = document.getElementById("projectModalDescription");
    const technologies = document.getElementById("projectModalTechnologies");

    if (!title || !description || !technologies) {
        return;
    }

    modal.addEventListener("show.bs.modal", (event) => {
        const button = event.relatedTarget;

        if (!button) {
            return;
        }

        const projectId = button.getAttribute("data-project");
        const project = projects.find((item) => item.id === projectId);

        if (!project) {
            title.textContent = "Projet introuvable";
            description.textContent = "Les informations de ce projet ne sont pas disponibles.";
            technologies.replaceChildren();
            return;
        }

        title.textContent = project.title;
        description.textContent = project.description;
        technologies.replaceChildren();

        project.technologies.forEach((technology) => {
            const badge = document.createElement("span");
            badge.textContent = technology;
            technologies.appendChild(badge);
        });
    });
}

function initEmailJS() {
    if (typeof emailjs === "undefined") {
        return false;
    }

    emailjs.init({
        publicKey: EMAILJS_CONFIG.publicKey
    });

    return true;
}

function initContactForm() {
    const form = document.getElementById("contactForm");
    const confirmation = document.getElementById("confirmation");

    if (!form || !confirmation) {
        return;
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        confirmation.classList.add("d-none");
        confirmation.classList.remove("alert-success", "alert-danger");

        if (!form.checkValidity()) {
            form.classList.add("was-validated");
            form.reportValidity();
            return;
        }

        if (
            EMAILJS_CONFIG.publicKey === "REMPLACER_PAR_TA_PUBLIC_KEY" ||
            EMAILJS_CONFIG.serviceId === "REMPLACER_PAR_TON_SERVICE_ID"
        ) {
            confirmation.textContent = "La configuration EmailJS est incomplète.";
            confirmation.classList.add("alert-danger");
            confirmation.classList.remove("d-none");
            return;
        }

        if (!initEmailJS()) {
            confirmation.textContent = "Le service d'envoi est indisponible. Réessayez plus tard.";
            confirmation.classList.add("alert-danger");
            confirmation.classList.remove("d-none");
            return;
        }

        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Envoi en cours...";

        try {
            await emailjs.sendForm(
                EMAILJS_CONFIG.serviceId,
                EMAILJS_CONFIG.templateId,
                form
            );

            confirmation.textContent = "Votre message a été envoyé avec succès.";
            confirmation.classList.add("alert-success");
            confirmation.classList.remove("d-none");

            form.reset();
            form.classList.remove("was-validated");
        } catch (error) {
            console.error("Erreur EmailJS :", error);

            confirmation.textContent = "Une erreur est survenue pendant l'envoi. Réessayez plus tard.";
            confirmation.classList.add("alert-danger");
            confirmation.classList.remove("d-none");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}

function initCurrentYear() {
    const yearElements = document.querySelectorAll("#currentYear");

    yearElements.forEach((element) => {
        element.textContent = new Date().getFullYear();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    buildCarousel();
    initProjectModal();
    initContactForm();
    initCurrentYear();
});
