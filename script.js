
/* =========================================================
   TECHNOVA - SOFTWARE COMPANY WEBSITE
   Complete JavaScript Functionality
   HTML + CSS + JavaScript + LocalStorage
========================================================= */


/* =========================================================
   1. STORAGE MANAGEMENT
========================================================= */

const STORAGE_KEYS = {
    theme: "technova_theme",
    contacts: "technova_contacts",
    careers: "technova_career_applications",
    newsletter: "technova_newsletter"
};

function getStoredData(key, fallback = []) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch (error) {
        console.error("Storage read error:", error);
        return fallback;
    }
}

function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Storage save error:", error);
        showToast("Unable to save data. Storage may be full.");
        return false;
    }
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


/* =========================================================
   2. TEAM MEMBERS DATA
========================================================= */

const teamMembers = [
    {
        id: 1,
        name: "Alex Morgan",
        role: "CEO & Founder",
        bio: "Passionate about technology, leadership and innovation.",
        photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com"
    },
    {
        id: 2,
        name: "Sophia Williams",
        role: "Chief Technology Officer",
        bio: "Expert in software architecture and cloud technologies.",
        photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com"
    },
    {
        id: 3,
        name: "Daniel Smith",
        role: "Lead UI/UX Designer",
        bio: "Creating beautiful and user-friendly digital experiences.",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com"
    },
    {
        id: 4,
        name: "Olivia Brown",
        role: "Project Manager",
        bio: "Delivering successful projects through teamwork and planning.",
        photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com"
    },
    {
        id: 5,
        name: "James Wilson",
        role: "Senior Software Engineer",
        bio: "Building scalable and high-performance software systems.",
        photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com"
    },
    {
        id: 6,
        name: "Emma Davis",
        role: "QA Specialist",
        bio: "Ensuring reliability and quality in every application.",
        photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=500",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com"
    },
    {
        id: 7,
        name: "William Taylor",
        role: "Cloud Architect",
        bio: "Designing secure and scalable cloud infrastructure.",
        photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com"
    },
    {
        id: 8,
        name: "Isabella Garcia",
        role: "AI Researcher",
        bio: "Exploring artificial intelligence and machine learning.",
        photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com"
    }
];


/* =========================================================
   3. SERVICES DATA
========================================================= */

const services = [
    {
        id: 1,
        title: "Web Development",
        icon: "fas fa-globe",
        description: "Modern, responsive and high-performance websites designed to strengthen your online presence.",
        features: [
            "Custom Website Development",
            "E-Commerce Solutions",
            "Web Application Development"
        ]
    },
    {
        id: 2,
        title: "Mobile App Development",
        icon: "fas fa-mobile-alt",
        description: "Powerful mobile applications that deliver seamless experiences across different devices.",
        features: [
            "Android Applications",
            "iOS Applications",
            "Cross-Platform Development"
        ]
    },
    {
        id: 3,
        title: "Cloud Solutions",
        icon: "fas fa-cloud",
        description: "Flexible and scalable cloud infrastructure to improve business efficiency and performance.",
        features: [
            "Cloud Migration",
            "Cloud Infrastructure",
            "Cloud Security"
        ]
    },
    {
        id: 4,
        title: "AI & Machine Learning",
        icon: "fas fa-brain",
        description: "Intelligent technology solutions that automate processes and transform business operations.",
        features: [
            "Predictive Analytics",
            "Machine Learning Models",
            "AI Automation"
        ]
    },
    {
        id: 5,
        title: "QA & Testing",
        icon: "fas fa-vial",
        description: "Comprehensive testing services that ensure software quality, stability and reliability.",
        features: [
            "Manual Testing",
            "Automation Testing",
            "Performance Testing"
        ]
    },
    {
        id: 6,
        title: "Cybersecurity",
        icon: "fas fa-shield-alt",
        description: "Security-focused solutions that protect digital assets, systems and sensitive information.",
        features: [
            "Security Audits",
            "Vulnerability Assessment",
            "Data Protection"
        ]
    }
];


/* =========================================================
   4. PORTFOLIO DATA
========================================================= */

const portfolioItems = [
    {
        id: 1,
        title: "ShopEase E-Commerce",
        category: "Web Development",
        description: "A modern online shopping platform with product discovery and seamless shopping experiences.",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        client: "RetailCo",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
    },
    {
        id: 2,
        title: "HealthTrack Mobile App",
        category: "Mobile Apps",
        description: "A mobile healthcare application for tracking wellness and managing daily health activities.",
        technologies: ["Flutter", "Firebase", "Dart"],
        client: "HealthPlus",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"
    },
    {
        id: 3,
        title: "CloudSync Platform",
        category: "Cloud",
        description: "A scalable cloud platform that helps organizations manage their digital infrastructure.",
        technologies: ["AWS", "Docker", "Python"],
        client: "CloudWorks",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
    },
    {
        id: 4,
        title: "Smart AI Analytics",
        category: "AI/ML",
        description: "An intelligent analytics platform that transforms business data into useful insights.",
        technologies: ["Python", "TensorFlow", "AI"],
        client: "DataVision",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
    },
    {
        id: 5,
        title: "Corporate Business Website",
        category: "Web Development",
        description: "A professional corporate website with modern design and responsive functionality.",
        technologies: ["HTML", "CSS", "JavaScript"],
        client: "GlobalTech",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
    },
    {
        id: 6,
        title: "Food Delivery Application",
        category: "Mobile Apps",
        description: "A convenient food delivery application with restaurant discovery and order tracking.",
        technologies: ["Flutter", "Firebase", "API"],
        client: "FoodExpress",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"
    },
    {
        id: 7,
        title: "Enterprise Cloud Dashboard",
        category: "Cloud",
        description: "A centralized dashboard for monitoring and managing cloud resources.",
        technologies: ["AWS", "Node.js", "Docker"],
        client: "EnterpriseOne",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800"
    },
    {
        id: 8,
        title: "AI Customer Assistant",
        category: "AI/ML",
        description: "An AI-powered assistant that helps businesses improve customer support experiences.",
        technologies: ["Python", "NLP", "Machine Learning"],
        client: "SupportPro",
        image: "https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=800"
    }
];


/* =========================================================
   5. BLOG POSTS DATA
========================================================= */

const blogPosts = [
    {
        id: 1,
        title: "The Future of Artificial Intelligence",
        category: "AI & ML",
        date: "December 05, 2026",
        author: "Sophia Williams",
        excerpt: "Discover how artificial intelligence is transforming industries and creating new opportunities.",
        content: "AI is changing the way businesses operate. From intelligent automation to predictive analytics, organizations are discovering new ways to improve productivity, customer experiences and decision-making. Responsible AI development will play an important role in the future of technology.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
    },
    {
        id: 2,
        title: "Modern Web Development Trends",
        category: "Development",
        date: "November 28, 2026",
        author: "James Wilson",
        excerpt: "Explore the latest tools, frameworks and techniques shaping modern web development.",
        content: "Modern web development focuses on performance, accessibility, responsiveness and excellent user experiences. Developers increasingly use component-based architectures, modern JavaScript and cloud services to create scalable digital products.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
    },
    {
        id: 3,
        title: "Why Cloud Computing Matters",
        category: "Technology",
        date: "November 20, 2026",
        author: "William Taylor",
        excerpt: "Understand how cloud computing helps businesses scale and operate efficiently.",
        content: "Cloud computing provides flexible infrastructure, improved collaboration and access to computing resources on demand. Businesses can reduce infrastructure management complexity while building scalable digital services.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
    },
    {
        id: 4,
        title: "Building a Strong Digital Business",
        category: "Business",
        date: "November 15, 2026",
        author: "Alex Morgan",
        excerpt: "Learn how digital transformation can create sustainable business growth.",
        content: "Digital transformation combines technology, people and business strategy. A successful digital strategy starts with understanding customer needs, identifying opportunities and continuously improving business processes.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
    },
    {
        id: 5,
        title: "Machine Learning for Beginners",
        category: "AI & ML",
        date: "November 08, 2026",
        author: "Isabella Garcia",
        excerpt: "A beginner-friendly introduction to machine learning and its practical applications.",
        content: "Machine learning enables computers to learn patterns from data and make predictions. Applications include recommendation systems, fraud detection, image recognition and predictive maintenance.",
        image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800"
    },
    {
        id: 6,
        title: "The Importance of Software Testing",
        category: "Development",
        date: "October 30, 2026",
        author: "Emma Davis",
        excerpt: "Discover why quality assurance is essential for reliable software products.",
        content: "Software testing helps identify problems before applications reach users. Combining functional, performance, security and usability testing improves reliability and creates better user experiences.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
    }
];


/* =========================================================
   6. TESTIMONIALS DATA
========================================================= */

const testimonials = [
    {
        id: 1,
        name: "Michael Anderson",
        company: "CEO, RetailCo",
        review: "TechNova transformed our online business with an outstanding e-commerce platform. Their team was professional, creative and committed to delivering quality.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200"
    },
    {
        id: 2,
        name: "Sarah Johnson",
        company: "Founder, HealthPlus",
        review: "Working with TechNova was a wonderful experience. They understood our requirements and developed a mobile application that exceeded our expectations.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200"
    },
    {
        id: 3,
        name: "David Wilson",
        company: "Director, CloudWorks",
        review: "Their cloud solutions helped us improve our infrastructure and simplify our operations. We appreciate their technical expertise and support.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200"
    },
    {
        id: 4,
        name: "Emily Thompson",
        company: "Manager, DataVision",
        review: "The AI analytics solution developed by TechNova gave our team valuable insights. Their innovative approach made a real difference.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200"
    }
];


/* =========================================================
   7. CAREER JOB OPENINGS DATA
========================================================= */

const jobOpenings = [
    {
        id: 1,
        title: "Frontend Developer",
        department: "Engineering",
        location: "Chennai / Remote",
        type: "Full-Time",
        description: "Develop responsive and interactive web applications using modern frontend technologies.",
        requirements: ["HTML, CSS and JavaScript", "Responsive design knowledge", "Problem-solving skills"]
    },
    {
        id: 2,
        title: "Backend Developer",
        department: "Engineering",
        location: "Chennai",
        type: "Full-Time",
        description: "Build scalable backend systems, APIs and reliable application services.",
        requirements: ["Node.js or Python", "REST API knowledge", "Database fundamentals"]
    },
    {
        id: 3,
        title: "UI/UX Designer",
        department: "Design",
        location: "Remote",
        type: "Full-Time",
        description: "Create user-friendly interfaces and meaningful digital experiences.",
        requirements: ["Figma knowledge", "UI/UX fundamentals", "Creative thinking"]
    },
    {
        id: 4,
        title: "AI/ML Engineer",
        department: "Artificial Intelligence",
        location: "Chennai / Remote",
        type: "Full-Time",
        description: "Develop intelligent applications and machine learning solutions.",
        requirements: ["Python programming", "Machine learning concepts", "Data analysis"]
    },
    {
        id: 5,
        title: "QA Testing Engineer",
        department: "Quality Assurance",
        location: "Chennai",
        type: "Full-Time",
        description: "Test applications and ensure quality, performance and reliability.",
        requirements: ["Software testing knowledge", "Test case preparation", "Attention to detail"]
    },
    {
        id: 6,
        title: "Software Development Intern",
        department: "Engineering",
        location: "Remote",
        type: "Internship",
        description: "Learn modern software development while contributing to practical projects.",
        requirements: ["Basic programming knowledge", "Willingness to learn", "Teamwork"]
    }
];


/* =========================================================
   8. FAQ DATA
========================================================= */

const faqs = [
    {
        id: 1,
        category: "General",
        question: "What is TechNova?",
        answer: "TechNova is a software solutions company focused on delivering modern digital products, innovative technologies and software development services for businesses."
    },
    {
        id: 2,
        category: "Services",
        question: "What services does TechNova provide?",
        answer: "We offer web development, mobile application development, cloud solutions, artificial intelligence and machine learning, QA testing and cybersecurity services."
    },
    {
        id: 3,
        category: "Projects",
        question: "How does your project development process work?",
        answer: "Our process includes understanding requirements, planning, UI/UX design, development, testing, delivery and ongoing support."
    },
    {
        id: 4,
        category: "Pricing",
        question: "How much do your software development services cost?",
        answer: "Project costs depend on requirements, complexity, features and development time. Contact our team to discuss your project and request a quotation."
    },
    {
        id: 5,
        category: "Support",
        question: "Do you provide maintenance and support?",
        answer: "Yes. We can provide ongoing maintenance, updates, troubleshooting and technical support depending on the project agreement."
    },
    {
        id: 6,
        category: "Careers",
        question: "How can I apply for a job at TechNova?",
        answer: "Visit our Careers section, select an available position and complete the application form with your contact details and relevant experience."
    },
    {
        id: 7,
        category: "Technology",
        question: "Which technologies do you work with?",
        answer: "Our technology stack includes HTML, CSS, JavaScript, React, Python, Node.js, cloud platforms, AI and machine learning tools."
    },
    {
        id: 8,
        category: "General",
        question: "How can I contact your team?",
        answer: "You can contact us using the website contact form or through the email and phone details displayed in the Contact section."
    }
];


/* =========================================================
   9. TOAST NOTIFICATION
========================================================= */

let toastTimer;

function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");

    if (!toast || !toastMessage) return;

    const icon = toast.querySelector("i");

    toastMessage.textContent = message;

    if (icon) {
        icon.className = type === "error"
            ? "fas fa-exclamation-circle"
            : "fas fa-check-circle";
    }

    toast.style.background = type === "error" ? "#B91C1C" : "#166534";

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}


/* =========================================================
   10. RENDER TEAM MEMBERS
========================================================= */

function renderTeam() {
    const container = document.getElementById("teamGrid");

    if (!container) return;

    container.innerHTML = teamMembers.map(member => `
        <article class="team-card">
            <div class="team-image">
                <img src="${escapeHTML(member.photo)}"
                     alt="${escapeHTML(member.name)}"
                     loading="lazy">
            </div>

            <div class="team-info">
                <h3>${escapeHTML(member.name)}</h3>
                <p>${escapeHTML(member.role)}</p>
                <small>${escapeHTML(member.bio)}</small>

                <div class="team-socials">
                    <a href="${escapeHTML(member.linkedin)}"
                       target="_blank"
                       rel="noopener noreferrer"
                       aria-label="LinkedIn">
                        <i class="fab fa-linkedin-in"></i>
                    </a>

                    <a href="${escapeHTML(member.twitter)}"
                       target="_blank"
                       rel="noopener noreferrer"
                       aria-label="Twitter">
                        <i class="fab fa-twitter"></i>
                    </a>
                </div>
            </div>
        </article>
    `).join("");
}


/* =========================================================
   11. RENDER SERVICES
========================================================= */

function renderServices() {
    const container = document.getElementById("servicesGrid");

    if (!container) return;

    container.innerHTML = services.map(service => `
        <article class="service-card">

            <div class="service-icon">
                <i class="${escapeHTML(service.icon)}"></i>
            </div>

            <h3>${escapeHTML(service.title)}</h3>

            <p>${escapeHTML(service.description)}</p>

            <ul class="service-features">
                ${service.features.map(feature => `
                    <li>
                        <i class="fas fa-check-circle"></i>
                        ${escapeHTML(feature)}
                    </li>
                `).join("")}
            </ul>

            <a href="#contact" class="service-link">
                Discuss Service <i class="fas fa-arrow-right"></i>
            </a>

        </article>
    `).join("");
}


/* =========================================================
   12. PORTFOLIO RENDERING AND FILTERING
========================================================= */

function renderPortfolio(filter = "All") {
    const container = document.getElementById("portfolioGrid");

    if (!container) return;

    const filteredItems = filter === "All"
        ? portfolioItems
        : portfolioItems.filter(item => item.category === filter);

    if (filteredItems.length === 0) {
        container.innerHTML = "<p>No projects found.</p>";
        return;
    }

    container.innerHTML = filteredItems.map(item => `
        <article class="portfolio-card">

            <div class="portfolio-image">
                <img src="${escapeHTML(item.image)}"
                     alt="${escapeHTML(item.title)}"
                     loading="lazy">

                <span class="portfolio-category">
                    ${escapeHTML(item.category)}
                </span>
            </div>

            <div class="portfolio-info">

                <h3>${escapeHTML(item.title)}</h3>

                <p>${escapeHTML(item.description)}</p>

                <div class="portfolio-client">
                    <i class="fas fa-building"></i>
                    Client: ${escapeHTML(item.client)}
                </div>

                <div class="tech-tags">
                    ${item.technologies.map(tech => `
                        <span>${escapeHTML(tech)}</span>
                    `).join("")}
                </div>

            </div>
        </article>
    `).join("");
}

function initializePortfolioFilters() {
    const filters = document.getElementById("portfolioFilters");

    if (!filters) return;

    filters.addEventListener("click", event => {
        const button = event.target.closest(".filter-btn");

        if (!button) return;

        filters.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderPortfolio(button.dataset.filter);
    });
}


/* =========================================================
   13. BLOG RENDERING
========================================================= */

function renderBlogs(search = "", category = "All") {
    const container = document.getElementById("blogGrid");
    const empty = document.getElementById("blogEmpty");

    if (!container) return;

    const query = search.trim().toLowerCase();

    const filtered = blogPosts.filter(post => {

        const matchesSearch =
            post.title.toLowerCase().includes(query) ||
            post.excerpt.toLowerCase().includes(query) ||
            post.author.toLowerCase().includes(query);

        const matchesCategory =
            category === "All" || post.category === category;

        return matchesSearch && matchesCategory;
    });

    if (filtered.length === 0) {
        container.innerHTML = "";
        if (empty) empty.hidden = false;
        return;
    }

    if (empty) empty.hidden = true;

    container.innerHTML = filtered.map(post => `
        <article class="blog-card">

            <div class="blog-image">
                <img src="${escapeHTML(post.image)}"
                     alt="${escapeHTML(post.title)}"
                     loading="lazy">
            </div>

            <div class="blog-info">

                <div class="blog-category">
                    ${escapeHTML(post.category)}
                </div>

                <div class="blog-meta">
                    <span>
                        <i class="fas fa-calendar"></i>
                        ${escapeHTML(post.date)}
                    </span>

                    <span>
                        <i class="fas fa-user"></i>
                        ${escapeHTML(post.author)}
                    </span>
                </div>

                <h3>${escapeHTML(post.title)}</h3>

                <p>${escapeHTML(post.excerpt)}</p>

                <p class="blog-full-content" id="blogContent${post.id}" hidden>
                    ${escapeHTML(post.content)}
                </p>

                <button class="blog-read"
                        type="button"
                        data-blog-id="${post.id}"
                        aria-expanded="false">
                    Read More <i class="fas fa-arrow-right"></i>
                </button>

            </div>

        </article>
    `).join("");
}

function initializeBlogSearch() {
    const search = document.getElementById("blogSearch");
    const category = document.getElementById("blogCategory");
    const container = document.getElementById("blogGrid");

    function updateBlogs() {
        renderBlogs(
            search ? search.value : "",
            category ? category.value : "All"
        );
    }

    if (search) search.addEventListener("input", updateBlogs);

    if (category) category.addEventListener("change", updateBlogs);

    if (container) {
        container.addEventListener("click", event => {
            const button = event.target.closest(".blog-read");

            if (!button) return;

            const content = document.getElementById(
                "blogContent" + button.dataset.blogId
            );

            if (!content) return;

            const isOpening = content.hidden;

            content.hidden = !isOpening;

            button.setAttribute("aria-expanded", String(isOpening));

            button.innerHTML = isOpening
                ? 'Read Less <i class="fas fa-arrow-up"></i>'
                : 'Read More <i class="fas fa-arrow-right"></i>';
        });
    }
}


/* =========================================================
   14. TESTIMONIALS CAROUSEL
========================================================= */

let currentTestimonial = 0;

function renderTestimonial() {
    const container = document.getElementById("testimonialCard");
    const dots = document.getElementById("testimonialDots");

    if (!container) return;

    const item = testimonials[currentTestimonial];

    if (!item) return;

    container.innerHTML = `
        <div class="testimonial-stars">
            ${"★".repeat(item.rating)}
        </div>

        <p class="testimonial-review">
            "${escapeHTML(item.review)}"
        </p>

        <div class="testimonial-user">

            <img src="${escapeHTML(item.image)}"
                 alt="${escapeHTML(item.name)}">

            <div>
                <strong>${escapeHTML(item.name)}</strong>
                <small>${escapeHTML(item.company)}</small>
            </div>

        </div>
    `;

    if (dots) {
        dots.innerHTML = testimonials.map((testimonial, index) => `
            <button class="testimonial-dot ${index === currentTestimonial ? "active" : ""}"
                    data-index="${index}"
                    aria-label="Show testimonial ${index + 1}"
                    aria-current="${index === currentTestimonial ? "true" : "false"}">
            </button>
        `).join("");
    }
}

function changeTestimonial(direction) {
    currentTestimonial =
        (currentTestimonial + direction + testimonials.length) %
        testimonials.length;

    renderTestimonial();
}

function initializeTestimonials() {
    const previous = document.getElementById("prevTestimonial");
    const next = document.getElementById("nextTestimonial");
    const dots = document.getElementById("testimonialDots");

    if (previous) {
        previous.addEventListener("click", () => {
            changeTestimonial(-1);
        });
    }

    if (next) {
        next.addEventListener("click", () => {
            changeTestimonial(1);
        });
    }

    if (dots) {
        dots.addEventListener("click", event => {
            const button = event.target.closest(".testimonial-dot");

            if (!button) return;

            currentTestimonial = Number(button.dataset.index);

            renderTestimonial();
        });
    }

    renderTestimonial();
}


/* =========================================================
   15. CAREER JOB LISTINGS
========================================================= */

function renderJobs() {
    const container = document.getElementById("jobsGrid");

    if (!container) return;

    container.innerHTML = jobOpenings.map(job => `
        <article class="job-card">

            <h3>${escapeHTML(job.title)}</h3>

            <div class="job-meta">

                <span>
                    <i class="fas fa-building"></i>
                    ${escapeHTML(job.department)}
                </span>

                <span>
                    <i class="fas fa-map-marker-alt"></i>
                    ${escapeHTML(job.location)}
                </span>

                <span>
                    <i class="fas fa-clock"></i>
                    ${escapeHTML(job.type)}
                </span>

            </div>

            <p>${escapeHTML(job.description)}</p>

            <p>
                <strong>Requirements:</strong>
                ${job.requirements.map(escapeHTML).join(" • ")}
            </p>

            <button class="job-apply"
                    type="button"
                    data-job-id="${job.id}">
                Apply Now <i class="fas fa-arrow-right"></i>
            </button>

        </article>
    `).join("");
}


/* =========================================================
   16. CAREER APPLICATION MODAL
========================================================= */

function initializeCareerModal() {
    const modal = document.getElementById("careerModal");
    const jobsContainer = document.getElementById("jobsGrid");
    const closeButton = document.getElementById("closeCareerModal");
    const positionInput = document.getElementById("careerPosition");
    const form = document.getElementById("careerForm");

    if (!modal || !jobsContainer || !form) return;

    jobsContainer.addEventListener("click", event => {
        const button = event.target.closest(".job-apply");

        if (!button) return;

        const job = jobOpenings.find(
            item => item.id === Number(button.dataset.jobId)
        );

        if (!job) return;

        positionInput.value = job.title;

        modal.classList.add("show");
        document.body.style.overflow = "hidden";

        const nameInput = document.getElementById("careerName");

        if (nameInput) nameInput.focus();
    });

    function closeModal() {
        modal.classList.remove("show");
        document.body.style.overflow = "";
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("show")) {
            closeModal();
        }
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const application = {
            id: Date.now(),
            position: positionInput.value,
            name: document.getElementById("careerName").value.trim(),
            email: document.getElementById("careerEmail").value.trim(),
            phone: document.getElementById("careerPhone").value.trim(),
            resume: document.getElementById("careerResume").value.trim(),
            message: document.getElementById("careerMessage").value.trim(),
            submittedAt: new Date().toISOString(),
            status: "Received"
        };

        const applications = getStoredData(STORAGE_KEYS.careers, []);

        applications.push(application);

        if (saveData(STORAGE_KEYS.careers, applications)) {
            form.reset();
            closeModal();

            showToast("Career application submitted successfully!");
        }
    });
}


/* =========================================================
   17. FAQ ACCORDION
========================================================= */

function renderFAQs() {
    const container = document.getElementById("faqContainer");

    if (!container) return;

    container.innerHTML = faqs.map((faq, index) => `
        <div class="faq-item">

            <button class="faq-question"
                    type="button"
                    aria-expanded="false"
                    aria-controls="faqAnswer${faq.id}">

                <span>${index + 1}. ${escapeHTML(faq.question)}</span>

                <i class="fas fa-chevron-down"></i>

            </button>

            <div class="faq-answer" id="faqAnswer${faq.id}">
                <p>${escapeHTML(faq.answer)}</p>
            </div>

        </div>
    `).join("");

    container.addEventListener("click", event => {
        const button = event.target.closest(".faq-question");

        if (!button) return;

        const currentItem = button.closest(".faq-item");
        const answer = currentItem.querySelector(".faq-answer");
        const isOpening = !currentItem.classList.contains("active");

        container.querySelectorAll(".faq-item").forEach(item => {
            item.classList.remove("active");

            const itemButton = item.querySelector(".faq-question");
            const itemAnswer = item.querySelector(".faq-answer");

            itemButton.setAttribute("aria-expanded", "false");
            itemAnswer.style.maxHeight = null;
        });

        if (isOpening) {
            currentItem.classList.add("active");
            button.setAttribute("aria-expanded", "true");

            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
}


/* =========================================================
   18. CONTACT FORM
========================================================= */

function initializeContactForm() {
    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const contact = {
            id: Date.now(),

            name: document.getElementById("contactName").value.trim(),

            email: document.getElementById("contactEmail").value.trim(),

            subject: document.getElementById("contactSubject").value.trim(),

            service: document.getElementById("contactService").value,

            message: document.getElementById("contactMessage").value.trim(),

            submittedAt: new Date().toISOString()
        };

        const contacts = getStoredData(STORAGE_KEYS.contacts, []);

        contacts.push(contact);

        if (saveData(STORAGE_KEYS.contacts, contacts)) {
            form.reset();

            showToast("Your message has been saved successfully!");
        }
    });
}


/* =========================================================
   19. NEWSLETTER SUBSCRIPTION
========================================================= */

function initializeNewsletter() {
    const form = document.getElementById("newsletterForm");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const email = document.getElementById("newsletterEmail")
            .value.trim().toLowerCase();

        const subscribers = getStoredData(
            STORAGE_KEYS.newsletter,
            []
        );

        const alreadySubscribed = subscribers.some(
            subscriber => subscriber.email === email
        );

        if (alreadySubscribed) {
            showToast("This email is already subscribed.", "error");
            return;
        }

        subscribers.push({
            id: Date.now(),
            email: email,
            subscribedAt: new Date().toISOString()
        });

        if (saveData(STORAGE_KEYS.newsletter, subscribers)) {
            form.reset();

            showToast("Thank you for subscribing!");
        }
    });
}


/* =========================================================
   20. DARK MODE
========================================================= */

function initializeDarkMode() {
    const toggle = document.getElementById("themeToggle");

    if (!toggle) return;

    const icon = toggle.querySelector("i");

    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    function updateThemeIcon() {
        if (!icon) return;

        icon.className = document.body.classList.contains("dark-mode")
            ? "fas fa-sun"
            : "fas fa-moon";
    }

    updateThemeIcon();

    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem(
            STORAGE_KEYS.theme,
            isDark ? "dark" : "light"
        );

        updateThemeIcon();

        showToast(isDark ? "Dark mode enabled." : "Light mode enabled.");
    });
}


/* =========================================================
   21. MOBILE NAVIGATION
========================================================= */

function initializeNavigation() {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const dropdown = document.querySelector(".dropdown");

    if (!hamburger || !navLinks) return;

    const icon = hamburger.querySelector("i");

    hamburger.addEventListener("click", () => {
        const isOpening = !navLinks.classList.contains("show");

        navLinks.classList.toggle("show");

        if (icon) {
            icon.className = isOpening
                ? "fas fa-times"
                : "fas fa-bars";
        }

        hamburger.setAttribute("aria-expanded", String(isOpening));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            if (window.innerWidth <= 850) {
                navLinks.classList.remove("show");

                if (icon) icon.className = "fas fa-bars";

                hamburger.setAttribute("aria-expanded", "false");
            }
        });
    });

    if (dropdown) {
        const dropdownLink = dropdown.querySelector(":scope > a");

        dropdownLink.addEventListener("click", event => {
            if (window.innerWidth <= 850) {
                event.preventDefault();

                dropdown.classList.toggle("open");
            }
        });
    }

    document.addEventListener("click", event => {
        if (
            window.innerWidth <= 850 &&
            !event.target.closest(".navbar")
        ) {
            navLinks.classList.remove("show");

            if (icon) icon.className = "fas fa-bars";

            hamburger.setAttribute("aria-expanded", "false");
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            navLinks.classList.remove("show");
            if (icon) icon.className = "fas fa-bars";
            hamburger.setAttribute("aria-expanded", "false");
            if (dropdown) dropdown.classList.remove("open");
        }
    });
}


/* =========================================================
   22. SCROLL TO TOP
========================================================= */

function initializeScrollTop() {
    const button = document.getElementById("scrollTop");

    if (!button) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            button.classList.add("show");
        } else {
            button.classList.remove("show");
        }
    });

    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* =========================================================
   23. SCROLL REVEAL ANIMATIONS
========================================================= */

function initializeAnimations() {
    const sections = document.querySelectorAll(
        ".section-heading, .about-content, .mission-card, .service-card, .team-card, .portfolio-card, .blog-card, .job-card, .benefit-card, .why-item, .contact-info, .contact-form-wrapper"
    );

    if (!("IntersectionObserver" in window)) {
        sections.forEach(section => {
            section.classList.add("visible");
        });
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    sections.forEach(section => {
        section.classList.add("reveal");
        observer.observe(section);
    });
}


/* =========================================================
   24. ACTIVE NAVIGATION ON SCROLL
========================================================= */

function initializeActiveNavigation() {
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-links .nav-link");

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            links.forEach(link => {
                const href = link.getAttribute("href");

                link.classList.toggle(
                    "active",
                    href === "#" + entry.target.id
                );
            });
        });
    }, {
        rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => observer.observe(section));
}


/* =========================================================
   25. HEADER SCROLL EFFECT
========================================================= */

function initializeHeader() {
    const header = document.getElementById("header");

    if (!header) return;

    window.addEventListener("scroll", () => {
        header.style.boxShadow = window.scrollY > 30
            ? "0 5px 25px rgba(15,23,42,.08)"
            : "none";
    });
}


/* =========================================================
   26. DYNAMIC COPYRIGHT YEAR
========================================================= */

function initializeCopyright() {
    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}


/* =========================================================
   27. PRELOADER
========================================================= */

function initializePreloader() {
    const preloader = document.getElementById("preloader");

    if (!preloader) return;

    function hidePreloader() {
        preloader.classList.add("hide");
    }

    if (document.readyState === "complete") {
        hidePreloader();
    } else {
        window.addEventListener("load", hidePreloader, {
            once: true
        });
    }

    // Fallback if an external image takes too long.
    setTimeout(hidePreloader, 2500);
}


/* =========================================================
   28. INITIALIZE ALL WEBSITE FEATURES
========================================================= */

function initializeTechNova() {

    // Dynamic content
    renderTeam();

    renderServices();

    renderPortfolio();

    renderBlogs();

    renderJobs();

    renderFAQs();

    // Interactive components
    initializePortfolioFilters();

    initializeBlogSearch();

    initializeTestimonials();

    initializeCareerModal();

    initializeContactForm();

    initializeNewsletter();

    initializeDarkMode();

    initializeNavigation();

    initializeScrollTop();

    // UI enhancements
    initializeAnimations();

    initializeActiveNavigation();

    initializeHeader();

    initializeCopyright();

    initializePreloader();

    console.log("TechNova website initialized successfully!");
}


/* =========================================================
   29. START WEBSITE
========================================================= */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeTechNova,
        { once: true }
    );
} else {
    initializeTechNova();
}
