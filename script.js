const posts = [
  {
    id: 1,
    title: "Mastering JavaScript Basics",
    category: "JavaScript",
    image: "assets/basic-java.jfif",
    short: "A beginner-friendly guide to start your JS journey.",
    content: "JavaScript is essential for web developers. Learn variables, functions, loops, and DOM to build interactive websites."
  },
  {
    id: 2,
    title: "Why Web Development Matters in 2025",
    category: "Web",
    image: "assets/web-2025.webp",
    short: "Understand the scope and future of web development.",
    content: "Web development remains crucial in 2025 because it builds sophisticated, secure, and performant digital ecosystems, integrating AI, personalization, and scalability beyond simple websites, focusing on immersive experiences, accessibility, and data security as core business functions, even with no-code tools evolving. It's about creating responsive, future-proof platforms that drive customer engagement, boost SEO, and handle complex workflows, requiring professionals to master new trends like AR, blockchain, and advanced user interfaces (UI) to stay relevan"
  },
  {
    id: 3,
    title: "Bootstrap: Build Fast & Responsive UI",
    category: "CSS",
    image: "assets/bootstrap.jfif",
    short: "Design professional layouts quickly with Bootstrap.",
    content: "Bootstrap is a powerful, open-source, front-end framework that simplifies the process of building fast, responsive, and mobile-first user interfaces (UI) using HTML, CSS, and JavaScript. It provides a comprehensive set of tools and pre-designed components, allowing developers to create consistent, professional-looking websites that work seamlessly across various devices and screen sizes"
  },
  {
    id: 4,
    title: "Level Up with Advanced JavaScript",
    category: "JavaScript",
    image: "assets/Advance-java.jfif",
    short: "Tips to become a better JS developer.",
    content: " with advanced JavaScript involves mastering core, often misunderstood, concepts and applying modern, professional techniques to build efficient and scalable applications. It's less about new syntax and more about deeply understanding the language's mechanics and the tools used in professional development environments"
  },
    {
    id: 5,
    title: "Level Up with Python",
    category: "JavaScript",
    image: "assets/python.png",
    short: "Tips to become a better JS developer.",
    content: "To level up your Python skills, you must progress from understanding basic syntax to mastering advanced concepts, working on real-world projects, adopting professional best practices, and engaging with the community"
  },

    {
    id: 6,
    title: "Level Up with Advanced python",
    category: "JavaScript",
    image: "assets/download (2).jfif",
    short: "Tips to become a better JS developer.",
    content: "To level up with advanced Python, you should focus on core advanced concepts, work with frameworks and APIs, engage in real-world projects, and continuously practice"
  },

  

  
];

const blogContainer = document.getElementById("blogContainer");
const categoryBtns = document.getElementById("categoryBtns");
const searchInput = document.getElementById("searchInput");

let activeCategory = "All";

// Render Posts
function renderPosts(list) {
  blogContainer.innerHTML = "";

  if (list.length === 0) {
    blogContainer.innerHTML = `<p class="text-center text-muted">No posts found.</p>`;
    return;
  }

  list.forEach(post => {
    blogContainer.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <img src="${post.image}" class="card-img-top" alt="${post.title}">
          <div class="card-body d-flex flex-column">
            <span class="badge bg-primary mb-2">${post.category}</span>
            <h5 class="card-title">${post.title}</h5>
            <p class="card-text text-muted">${post.short}</p>
            <button class="btn btn-outline-primary mt-auto" onclick="readMore(${post.id})">
              Read More →
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

// Render Categories
function renderCategories() {
  const cats = ["All", ...new Set(posts.map(p => p.category))];

  cats.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "btn btn-outline-dark btn-sm";
    btn.textContent = cat;

    if (cat === "All") btn.classList.add("active");

    btn.addEventListener("click", () => {
      activeCategory = cat;
      document.querySelectorAll("#categoryBtns .btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilters();
    });

    categoryBtns.appendChild(btn);
  });
}

// Read More Modal
function readMore(id) {
  const post = posts.find(p => p.id === id);
  document.getElementById("modalTitle").textContent = post.title;
  document.getElementById("modalBody").textContent = post.content;

  const modal = new bootstrap.Modal(document.getElementById("readMoreModal"));
  modal.show();
}

// Apply Search + Category
function applyFilters() {
  const term = searchInput.value.toLowerCase();

  let filtered = posts.filter(post =>
    post.title.toLowerCase().includes(term) ||
    post.content.toLowerCase().includes(term)
  );

  if (activeCategory !== "All") {
    filtered = filtered.filter(post => post.category === activeCategory);
  }

  renderPosts(filtered);
}

// Search Event
searchInput.addEventListener("input", applyFilters);

// Init
renderCategories();
renderPosts(posts);
