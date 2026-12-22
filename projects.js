
const projects = [
  {
    href: "sandbox-vr-active-head-tracker.html",
    image: "images/01 ATH/ATH_icon.jpg",
    alt: "Sandbox VR Active Head Tracker",
    title: "Active Head Tracker",
    tags: ["Hardware Development", "Mechanical Integration"]
  },
  {
    href: "sandbox-vr-limbs-tracker.html",
    image: "images/02 strap 2.5/strap 2.5_icon.png",
    alt: "Sandbox VR mounted limb trackers",
    title: "Magnetic Limbs Tracker",
    tags: ["Mechanical Design", "Modular Design"]
  },
  {
    href: "sandbox-vr-hardware-product-life-extension.html",
    image: "images/13 repair/repair_icon.jpg",
    alt: "Hardware repair and product life extension",
    title: "Hardware Product Life Extension",
    tags: ["Hardware Troubleshooting", "Product Lifecycle"]
  },
  {
    href: "nokia-micro-earbuds-pro.html",
    image: "images/03 TWS521/TWS521_icon.png",
    alt: "Nokia TWS521 true wireless earbuds and charging case",
    title: "Micro Earbuds Pro",
    tags: ["Ergonomic Engineering", "IPX5"]
  },
  {
    href: "hubble-nursery-pal-glow.html",
    image: "images/04 F90/F90_icon.jpg",
    alt: "Hubble Nursery Pal Glow camera on a dresser",
    title: "Nursery Pal Glow",
    tags: ["Mechanical Design", "Injection Molding"]
  },
  {
    href: "hubble-mimo-app.html",
    image: "images/05 MIMO/mimo_icon.jpg",
    alt: "Mimo watch, parent app, and phone",
    title: "Mimo App",
    tags: ["UX/UI"]
  },
  {
    href: "hubble-maskfone.html",
    image: "images/06 MaskFone/maskfone_icon.jpg",
    alt: "MaskFone worn on the street, CES Innovation Award 2021 honoree",
    title: "MaskFone",
    tags: ["Soft Goods", "Hardware"]
  },
  {
    href: "netflix-house.html",
    image: "images/07 netflix house/netflix house_icon.png",
    alt: "Netflix House store",
    title: "Netflix House",
    tags: ["Operational Flow"]
  },
  {
    href: "motorola-headphone.html",
    image: "images/08 moto headphones/moto headphones_icon.jpg",
    alt: "Motorola headphone family",
    title: "Motorola Headphones",
    tags: ["Industrial Design"]
  },
  {
    href: "hubble-growth.html",
    image: "images/09 hubble growth/hubble growth_icon.jpg",
    alt: "Hubble baby scale",
    title: "Hubble Growth",
    tags: ["Ergonomic Design"]
  },
  {
    href: "hubble-grip.html",
    image: "images/10 hubble grip/hubble grip_icon.jpg",
    alt: "Hubble Grip Mount for baby cameras",
    title: "Hubble Grip",
    tags: ["Overmolding", "Sheet Metal"]
  },
  {
    href: "wall-theory-sunbelly-privacy-screen.html",
    image: "images/11 sunbelly/sunbelly_icon.png",
    alt: "Sunbelly privacy screens",
    title: "Sunbelly Privacy Screen",
    tags: ["Metal Fabrication", "Laser Cutting"]
  },
  {
    href: "UCL-urban-composition.html",
    image: "images/12 urban composition/urban composition_icon.jpg",
    alt: "Urban Composition exhibition",
    title: "Urban Composition",
    tags: ["Graphic Design"]
  }
];

// Render the project grids on both pages
document.querySelectorAll("[data-project-grid]").forEach(grid => {
  const isFeatured = grid.dataset.projectGrid === "featured";
  const displayedProjects = isFeatured ? projects.slice(0, 6) : projects;

  grid.innerHTML = displayedProjects.map((project, index) => `
    <a class="project ${index === 0 ? "project-first" : ""}"
       href="${project.href}">
      <div class="media--1x1 project-image">
        <img src="${project.image}" alt="${project.alt}">
        <div class="project-tags">
          ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
        </div>
      </div>
      <h3>${project.title}</h3>
    </a>
  `).join("");
});
