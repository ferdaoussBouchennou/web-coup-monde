// Initialize cart as array if it doesn't exist
if (!Array.isArray(window.panier)) window.panier = [];

/**
 * Updates the shopping cart display in the UI
 * Shows items, quantities, prices, and calculates total
 */
function updatePanier() {
    const cartList = document.getElementById('cart-list');
    const cartTotal = document.getElementById('cart-total');
    const emptyMsg = document.getElementById('empty-cart-msg');
    cartList.innerHTML = '';
    let total = 0;
    
    // Show empty cart message if cart is empty
    if (window.panier.length === 0) {
        emptyMsg.style.display = 'block';
        cartTotal.textContent = '';
        return;
    } else {
        emptyMsg.style.display = 'none';
    }
    
    // Create list items for each product in cart
    window.panier.forEach((item, idx) => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.innerHTML = `
            <span>${item.type} x${item.qty} <span class="text-muted">(${item.price} MAD)</span></span>
            <button class="btn btn-sm btn-danger" onclick="removeFromPanier(${idx})"><i class="fas fa-trash"></i></button>
        `;
        cartList.appendChild(li);
        total += item.price * item.qty;
    });
    
    // Update total price display
    cartTotal.textContent = `Total : ${total} MAD`;
}

/**
 * Removes an item from the cart by its index
 * @param {number} idx - Index of item to remove
 */
window.removeFromPanier = function(idx) {
    window.panier.splice(idx, 1);
    updatePanier();
};


// --------- DATA ---------
/**
 * Football matches data
 * Contains match details like teams, dates, stadiums
 * Organized by groups (A through F)
 */
const matches = [
    // Groupe A
    { id: 1, date: '21/12/2025', equipe1: 'Maroc', equipe2: 'Comores', stade: 'Stade de Rabat' },
    { id: 2, date: '22/12/2025', equipe1: 'Mali', equipe2: 'Zambie', stade: 'Stade de Marrakech' },
    { id: 3, date: '26/12/2025', equipe1: 'Maroc', equipe2: 'Mali', stade: 'Stade de Rabat' },
    { id: 4, date: '26/12/2025', equipe1: 'Zambie', equipe2: 'Comores', stade: 'Stade de Tanger' },
    { id: 5, date: '29/12/2025', equipe1: 'Maroc', equipe2: 'Zambie', stade: 'Stade de Rabat' },
    { id: 6, date: '29/12/2025', equipe1: 'Comores', equipe2: 'Mali', stade: 'Stade de Marrakech' },
    // Groupe B
    { id: 7, date: '22/12/2025', equipe1: 'Égypte', equipe2: 'Zimbabwe', stade: 'Stade de Casablanca' },
    { id: 8, date: '22/12/2025', equipe1: 'Afrique du Sud', equipe2: 'Angola', stade: 'Stade de Fès' },
    { id: 9, date: '26/12/2025', equipe1: 'Égypte', equipe2: 'Afrique du Sud', stade: 'Stade de Casablanca' },
    { id: 10, date: '26/12/2025', equipe1: 'Angola', equipe2: 'Zimbabwe', stade: 'Stade de Fès' },
    { id: 11, date: '29/12/2025', equipe1: 'Égypte', equipe2: 'Angola', stade: 'Stade de Casablanca' },
    { id: 12, date: '29/12/2025', equipe1: 'Zimbabwe', equipe2: 'Afrique du Sud', stade: 'Stade de Fès' },
    // Groupe C
    { id: 13, date: '23/12/2025', equipe1: 'Nigeria', equipe2: 'Tanzanie', stade: 'Stade d\'Agadir' },
    { id: 14, date: '23/12/2025', equipe1: 'Tunisie', equipe2: 'Ouganda', stade: 'Stade de Meknès' },
    { id: 15, date: '27/12/2025', equipe1: 'Nigeria', equipe2: 'Tunisie', stade: 'Stade d\'Agadir' },
    { id: 16, date: '27/12/2025', equipe1: 'Ouganda', equipe2: 'Tanzanie', stade: 'Stade de Meknès' },
    { id: 17, date: '30/12/2025', equipe1: 'Nigeria', equipe2: 'Ouganda', stade: 'Stade d\'Agadir' },
    { id: 18, date: '30/12/2025', equipe1: 'Tanzanie', equipe2: 'Tunisie', stade: 'Stade de Meknès' },
    // Groupe D
    { id: 19, date: '23/12/2025', equipe1: 'Sénégal', equipe2: 'Botswana', stade: 'Stade de Tanger' },
    { id: 20, date: '23/12/2025', equipe1: 'RD Congo', equipe2: 'Bénin', stade: 'Stade de Marrakech' },
    { id: 21, date: '27/12/2025', equipe1: 'RD Congo', equipe2: 'Sénégal', stade: 'Stade de Tanger' },
    { id: 22, date: '27/12/2025', equipe1: 'Bénin', equipe2: 'Botswana', stade: 'Stade de Marrakech' },
    { id: 23, date: '30/12/2025', equipe1: 'Botswana', equipe2: 'RD Congo', stade: 'Stade de Tanger' },
    { id: 24, date: '30/12/2025', equipe1: 'Bénin', equipe2: 'Sénégal', stade: 'Stade de Marrakech' },
    // Groupe E
    { id: 25, date: '24/12/2025', equipe1: 'Algérie', equipe2: 'Soudan', stade: 'Stade de Rabat' },
    { id: 26, date: '24/12/2025', equipe1: 'Burkina Faso', equipe2: 'Guinée équatoriale', stade: 'Stade de Casablanca' },
    { id: 27, date: '28/12/2025', equipe1: 'Algérie', equipe2: 'Burkina Faso', stade: 'Stade de Rabat' },
    { id: 28, date: '28/12/2025', equipe1: 'Guinée équatoriale', equipe2: 'Soudan', stade: 'Stade de Casablanca' },
    { id: 29, date: '31/12/2025', equipe1: 'Guinée équatoriale', equipe2: 'Algérie', stade: 'Stade de Rabat' },
    { id: 30, date: '31/12/2025', equipe1: 'Burkina Faso', equipe2: 'Soudan', stade: 'Stade de Casablanca' },
    // Groupe F
    { id: 31, date: '24/12/2025', equipe1: 'Côte d\'Ivoire', equipe2: 'Mozambique', stade: 'Stade de Fès' },
    { id: 32, date: '24/12/2025', equipe1: 'Cameroun', equipe2: 'Gabon', stade: 'Stade d\'Agadir' },
    { id: 33, date: '28/12/2025', equipe1: 'Cameroun', equipe2: 'Côte d\'Ivoire', stade: 'Stade de Fès' },
    { id: 34, date: '28/12/2025', equipe1: 'Gabon', equipe2: 'Mozambique', stade: 'Stade d\'Agadir' },
    { id: 35, date: '31/12/2025', equipe1: 'Cameroun', equipe2: 'Mozambique', stade: 'Stade de Fès' },
    { id: 36, date: '31/12/2025', equipe1: 'Côte d\'Ivoire', equipe2: 'Gabon', stade: 'Stade d\'Agadir' }
];

/**
 * Stadium seating categories with prices
 * Used for ticket selection in the stadium map
 */
const ticketCategories = [
    { name: 'Section 1', price: 200 },
    { name: 'Section 2', price: 200 },
    { name: 'Section 3', price: 150 },
    { name: 'Section 4', price: 150 }
];

// --------- PAGE: tickets.html ---------
// Check if we're on the tickets listing page
if (document.getElementById('matches-list')) {
    /**
     * Groups matches by date for better display organization
     * @param {Array} matches - List of match objects
     * @returns {Object} - Matches grouped by date
     */
    function groupMatchesByDate(matches) {
        const grouped = {};
        matches.forEach(match => {
            if (!grouped[match.date]) grouped[match.date] = [];
            grouped[match.date].push(match);
        });
        return grouped;
    }

    const matchesList = document.getElementById('matches-list');
    const matchesByDate = groupMatchesByDate(matches);

    // Loop through each date and create sections for matches
    Object.keys(matchesByDate).forEach(date => {
        // Create date heading
        const dateTitle = document.createElement('h4');
        dateTitle.className = 'mt-4 mb-3 text-primary';
        dateTitle.textContent = `Matchs du ${date}`;
        matchesList.appendChild(dateTitle);

        // Create row for match cards
        const row = document.createElement('div');
        row.className = 'row g-3';

        // Create a card for each match on this date
        matchesByDate[date].forEach(match => {
            // Create column for responsive layout
            const col = document.createElement('div');
            col.className = 'col-md-6 col-lg-4';

            // Create match card with details
            const card = document.createElement('div');
            card.className = 'card shadow-sm h-100';
            card.style.cursor = 'pointer';
            // Add click handler to navigate to match details
            card.onclick = function() {
                window.location.href = `ticket-details.html?matchId=${match.id}`;
            };

            // Populate card with match info
            card.innerHTML = `
                <div class="card-body">
                    <h5 class="card-title">${match.equipe1} <i class="fas fa-futbol text-success"></i> ${match.equipe2}</h5>
                    <p class="card-text mb-1"><i class="fas fa-calendar-alt me-2"></i>${match.date}</p>
                    <p class="card-text"><i class="fas fa-location-dot me-2"></i>${match.stade}</p>
                    <span class="badge bg-primary">Réserver</span>
                </div>
            `;
            col.appendChild(card);
            row.appendChild(col);
        });

        // Add all match cards to the page
        matchesList.appendChild(row);
    });
}

// --------- PAGE: ticket-details.html ---------
// Check if we're on the ticket details page
if (document.getElementById('match-title')) {
    /**
     * Extract match ID from URL parameters
     * @returns {number} - The match ID
     */
    function getMatchIdFromUrl() {
        const params = new URLSearchParams(window.location.search);
        return parseInt(params.get('matchId'));
    }
    
    // Get match data based on URL parameter
    const matchId = getMatchIdFromUrl();
    const match = matches.find(m => m.id === matchId) || matches[0];

    // Update page with match information
    document.getElementById('match-title').innerHTML = `${match.equipe1} <i class="fas fa-futbol text-success"></i> ${match.equipe2}`;
    document.getElementById('match-date').textContent = match.date;
    document.getElementById('stadium-name').textContent = match.stade;

    // --- SVG Stadium Map & Ticket Category Interactivity (4 sections) ---
    // Map SVG section IDs to ticket category names
    const svgToTicketMap = {
        'tribune-2eme': 'Section 1',
        'laterale-2eme': 'Section 2',
        'but-1ere': 'Section 3',
        'but-2eme': 'Section 4'
    };
    
    // Set up interactive behavior for each stadium section
    Object.entries(svgToTicketMap).forEach(([svgId, ticketName]) => {
        const svgElem = document.getElementById(svgId);
        const label = document.querySelector(`#svg-ticket-categories label[data-section="${svgId}"]`);
        const radio = label ? label.querySelector('input[type=radio]') : null;
        if (!svgElem || !label) return;
        
        // When mouse enters SVG section
        svgElem.addEventListener('mouseenter', function() {
            label.classList.add('active');
            svgElem.setAttribute('stroke', '#006233');
            svgElem.setAttribute('stroke-width', '4');
        });
        
        // When mouse leaves SVG section
        svgElem.addEventListener('mouseleave', function() {
            label.classList.remove('active');
            svgElem.setAttribute('stroke', '#fff');
            svgElem.setAttribute('stroke-width', '2');
        });
        
        // When SVG section is clicked
        svgElem.addEventListener('click', function() {
            if (radio) radio.checked = true;
        });
        
        // When mouse enters ticket label
        label.addEventListener('mouseenter', function() {
            label.classList.add('active');
            svgElem.setAttribute('stroke', '#006233');
            svgElem.setAttribute('stroke-width', '4');
        });
        
        // When mouse leaves ticket label
        label.addEventListener('mouseleave', function() {
            label.classList.remove('active');
            svgElem.setAttribute('stroke', '#fff');
            svgElem.setAttribute('stroke-width', '2');
        });
        
        // When ticket label is clicked
        label.addEventListener('click', function() {
            if (radio) radio.checked = true;
        });
    });

    // Add confirm button to the ticket selection form
    const ticketForm = document.getElementById('svg-ticket-categories');
    if (ticketForm && !document.getElementById('confirm-selection-btn')) {
        // Create confirmation button
        const confirmBtn = document.createElement('button');
        confirmBtn.type = 'button';
        confirmBtn.id = 'confirm-selection-btn';
        confirmBtn.className = 'btn btn-success mt-3 w-100';
        confirmBtn.textContent = 'Confirmer la sélection';
        ticketForm.appendChild(confirmBtn);
        
        // Add click handler for the confirm button
        confirmBtn.addEventListener('click', function() {
            // Get selected ticket category
            const selectedRadio = ticketForm.querySelector('input[type=radio]:checked');
            if (!selectedRadio) return;
            const type = selectedRadio.value;
            
            // Find price for selected ticket category
            let price = 0;
            const cat = ticketCategories.find(c => c.name === type);
            if (cat) price = cat.price;
            
            // Add to cart or increase quantity if already in cart
            if (!Array.isArray(window.panier)) window.panier = [];
            let found = false;
            for (let item of window.panier) {
                if (item.type === type) {
                    item.qty += 1;
                    found = true;
                    break;
                }
            }
            if (!found) {
                window.panier.push({ type, qty: 1, price });
            }
            
            // Update cart display
            updatePanier();
        });
    }
}