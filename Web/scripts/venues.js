// Déclaration d’un tableau contenant les informations sur plusieurs stades
const stadiums = [
  {
    id: "casablanca",
    name: "Stade Mohammed V",
    city: "Casablanca",
    icon: "city",
    badge: "Match d'ouverture • Demi-finale",
    image:
      "https://en.hibapress.com/wp-content/uploads/2024/09/Al-Bayda-Group-Sets-Opening-Date-for-Mohammed-V-Stadium-780x470.jpeg",
    capacity: "45,000 places",
    inauguration: "1955",
    surface: "Pelouse naturelle",
    access: "Métro, bus, taxi",
    address: "Bd Mohamed El Hansali, Casablanca",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.349646143043!2d-7.668915924039673!3d33.59589514290025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d3731f922c01%3A0x5e46c1e1fc83142d!2sStade%20Mohammed%20V!5e0!3m2!1sen!2sma!4v1690836780938!5m2!1sen!2sma",
  },
  {
    id: "marrakech",
    name: "Stade de Marrakech",
    city: "Marrakech",
    icon: "umbrella-beach",
    badge: "Phase de groupes • Huitième de finale",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    capacity: "42,000 places",
    inauguration: "2011",
    surface: "Pelouse hybride",
    access: "Bus, taxi, voiture",
    address: "Route de Safi, Marrakech",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3396.284443490612!2d-8.04194992402585!3d31.68488167412826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee8d96179e51%3A0x5956b653964c4f5a!2sStade%20de%20Marrakech!5e0!3m2!1sen!2sma!4v1690836888889!5m2!1sen!2sma",
  },
  {
    id: "tanger",
    name: "Stade Ibn Batouta",
    city: "Tanger",
    icon: "anchor",
    badge: "Phase de groupes • Quart de finale",
    image:
      "https://ledesk.ma/wp-content/uploads/2018/07/Ibn-Batouta-tanger.jpg",
    capacity: "65,000 places",
    inauguration: "2011",
    surface: "Pelouse naturelle",
    access: "Train, bus, taxi",
    address: "Route de Tetouan, Tanger",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3237.237997767618!2d-5.865809924074808!3d35.72652238017779!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0b875d06e9d4a9%3A0x9a4e666c0e1a6033!2sStade%20Ibn%20Batouta!5e0!3m2!1sen!2sma!4v1690836965435!5m2!1sen!2sma",
  },
  {
    id: "rabat",
    name: "Stade de Rabat",
    city: "Rabat",
    icon: "flag",
    badge: "Phase de groupes • Quart de finale",
    image: "https://www.bladi.net/img/logo/stade-moulay-abdellah-rabat-2.webp",
    capacity: "53,000 places",
    inauguration: "2011",
    surface: "Pelouse naturelle",
    access: "Train, bus, taxi",
    address: "Avenue Ibn Sina, Rabat",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3395.498047045804!2d-6.832765257139858!3d34.050874136185295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d33b70e77f23%3A0x44ec4b9c9e23c6d1!2sStade%20de%20Rabat!5e0!3m2!1sen!2sma!4v1690837103581!5m2!1sen!2sma",
  },
  {
    id: "agadir",
    name: "Stade d'Agadir",
    city: "Agadir",
    icon: "mountain",
    badge: "Phase de groupes • Huitième de finale",
    image:
      "https://www.lopinion.ma/photo/art/grande/70574476-49210224.jpg?v=1675501857",
    capacity: "45,000 places",
    inauguration: "2013",
    surface: "Pelouse naturelle",
    access: "Bus, taxi, voiture",
    address: "Boulevard Mohammed V, Agadir",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3395.398858657271!2d-9.598568622874759!3d30.414902307343526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdad6e7b3de02401%3A0x219e39791b26278d!2sStade%20d%27Agadir!5e0!3m2!1sen!2sma!4v1690837172947!5m2!1sen!2sma",
  },
];

// Fonction pour générer les onglets de navigation pour chaque stade

function generateTabs() {
  const tabList = document.getElementById("venues-tab");

  stadiums.forEach((stadium, index) => {
    const li = document.createElement("li");
    li.className = "nav-item";
    li.setAttribute("role", "presentation");

    const button = document.createElement("button");
    button.className = index === 0 ? "nav-link active" : "nav-link";
    button.id = `${stadium.id}-tab`;
    button.setAttribute("data-bs-toggle", "pill");
    button.setAttribute("data-bs-target", `#${stadium.id}`);
    button.setAttribute("type", "button");
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", index === 0 ? "true" : "false");

    button.innerHTML = `
            <i class="fas fa-${stadium.icon} me-2"></i>${stadium.city}
          `;

    li.appendChild(button);
    tabList.appendChild(li);
  });
}

// Fonction pour générer le contenu affiché dans chaque onglet
function generateTabContent() {
  const tabContent = document.getElementById("venues-tabContent");

  // Parcours de chaque stade pour créer son contenu correspondant
  stadiums.forEach((stadium, index) => {
    const tabPane = document.createElement("div");
    tabPane.className =
      index === 0 ? "tab-pane fade show active" : "tab-pane fade";
    tabPane.id = stadium.id;
    tabPane.setAttribute("role", "tabpanel");
    tabPane.setAttribute("aria-labelledby", `${stadium.id}-tab`);

    // Contenu HTML à afficher dans chaque onglet
    tabPane.innerHTML = `
            <div class="row g-4">
              <!-- Left Column - Stadium Info -->
              <div class="col-lg-6">
                <div class="venue-container">
                  <div class="venue-header">
                    <h3 class="stadium-name">${stadium.name}</h3>
                    <span class="venue-badge">${stadium.badge}</span>
                  </div>
                  <div class="venue-image-container">
                    <img
                      src="${stadium.image}"
                      alt="${stadium.name}, ${stadium.city}"
                      class="venue-image img-fluid"
                    />
                  </div>
                  
                  <div class="venue-info">
                    <h4 class="info-title">Informations</h4>
                    <div class="info-grid">
                      <div class="info-item">
                        <span class="info-label">Capacité:</span>
                        <span class="info-value">${stadium.capacity}</span>
                      </div>
                      <div class="info-item">
                        <span class="info-label">Inauguration:</span>
                        <span class="info-value">${stadium.inauguration}</span>
                      </div>
                      <div class="info-item">
                        <span class="info-label">Surface:</span>
                        <span class="info-value">${stadium.surface}</span>
                      </div>
                      <div class="info-item">
                        <span class="info-label">Accès:</span>
                        <span class="info-value">${stadium.access}</span>
                      </div>
                    </div>
                    
                  </div>
                </div>
              </div>
              
              <!-- Right Column - Map -->
              <div class="col-lg-6">
                <div class="map-container h-100">
                  <div class="map-header">
                   
                    <p class="text-muted">${stadium.address}</p>
                  </div>
                  <div class="map-responsive">
                    <iframe
                      src="${stadium.mapUrl}"
                      width="100%"
                      height="450"
                      style="border:0; border-radius: 8px;"
                      allowfullscreen=""
                      loading="lazy"
                      referrerpolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                  <div class="map-footer mt-3">
                    <a href="#" class="btn btn-outline-primary btn-sm">
                      <i class="fas fa-directions me-1"></i>Itinéraire
                    </a>
                    <a href="#" class="btn btn-outline-secondary btn-sm ms-2">
                      <i class="fas fa-images me-1"></i>Galerie
                    </a>
                  </div>
                </div>
              </div>
            </div>
          `;

    tabContent.appendChild(tabPane);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  generateTabs();
  generateTabContent();

  // Initialize Bootstrap tabs
  const tabEls = document.querySelectorAll('button[data-bs-toggle="pill"]');
  tabEls.forEach((tabEl) => {
    tabEl.addEventListener("shown.bs.tab", function (event) {
      //Additional Logic
    });
  });

  const searchInput = document.getElementById("venue-search");
  searchInput.addEventListener("input", function () {
    // Search functionality
  });
});
