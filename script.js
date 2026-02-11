// Global Data Structures (Simulating C++ ItemList, Trie, HashMap)
let itemsList = []; // Simulates ItemList (for insertion order/recency)
let categoryCount = {}; // Simulates unordered_map<string, int>
let locationMap = {};   // Simulates unordered_map<string, vector<Item*>>

// NOTE: A full Trie implementation is complex in simple JS. 
// We will simulate the prefix search by iterating over the list and 
// checking string start, which is simpler for a front-end prototype.

// --- Utility Functions ---

/**
 * Simulates the C++ preprocess function (lowercase, remove non-alphanumeric).
 * @param {string} s
 * @returns {string}
 */
function preprocess(s) {
    if (!s) return "";
    return s.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Displays a list of items in the results area.
 * @param {Array<Object>} results
 * @param {string} title
 */
function displayResults(results, title = "Search Results") {
    const resultsArea = document.getElementById('resultsArea');
    resultsArea.innerHTML = `<h3>${title} (${results.length} item${results.length !== 1 ? 's' : ''})</h3>`;
    
    if (results.length === 0) {
        resultsArea.innerHTML += '<p>No items found.</p>';
        return;
    }

    let itemHTML = '';
    results.forEach((it, index) => {
        itemHTML += `
            <div class="item-card ${it.status}">
                <h4>${index + 1}. ${it.name} [${it.status}]</h4>
                <p>
                    Category: ${it.category} | 
                    Location: ${it.location} | 
                    Contact: ${it.contact}
                </p>
            </div>
        `;
    });
    resultsArea.innerHTML += itemHTML;
}

/**
 * Utility to switch active section in the content area.
 * @param {string} sectionId
 */
function showSection(sectionId) {
    document.querySelectorAll('.feature-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    // Clear previous results when changing section
    document.getElementById('resultsArea').innerHTML = '';
}

// --- Backend Feature Simulation Functions ---

/**
 * Simulates the preloadDemoItems function.
 */
function preloadDemoItems() {
    const demo = [
        ["Wallet", "Accessory", "Hostel", "Lost", "9876543210"],
        ["Pen", "Stationery", "Library", "Lost", "9922334455"],
        ["Earphones", "Electronics", "Cafeteria", "Found", "9811122233"],
        ["Notebook", "Stationery", "Classroom", "Lost", "9900112233"],
        ["ID Card", "Identity", "Hostel", "Found", "9887766554"],
        ["Charger", "Electronics", "Labs", "Lost", "9776655443"],
        ["WaterBottle", "Accessory", "Gym", "Found", "9665544332"]
    ];

    demo.forEach(t => {
        const [name, category, location, status, contact] = t;
        const cleanName = preprocess(name);
        const cleanCategory = preprocess(category);
        const cleanLocation = preprocess(location);

        const item = { name, cleanName, category, location, status, contact };
        
        // Simulating push_back
        itemsList.push(item); 
        
        // Simulating categoryCount update
        categoryCount[cleanCategory] = (categoryCount[cleanCategory] || 0) + 1;
        
        // Simulating locationMap update
        if (!locationMap[cleanLocation]) {
            locationMap[cleanLocation] = [];
        }
        locationMap[cleanLocation].push(item);
    });
}

/**
 * Handles form submission for adding a new item.
 * @param {Event} event
 */
document.getElementById('addItemForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.getElementById('itemName').value.trim();
    const category = document.getElementById('itemCategory').value.trim();
    const location = document.getElementById('itemLocation').value.trim();
    const status = document.getElementById('itemStatus').value;
    const contact = document.getElementById('itemContact').value.trim();

    if (!name) {
        document.getElementById('addMessage').textContent = "Name is required.";
        return;
    }
    
    const cleanName = preprocess(name);
    const cleanCategory = preprocess(category);
    const cleanLocation = preprocess(location);

    const newItem = { name, cleanName, category, location, status, contact };

    // Update all data structures
    itemsList.push(newItem);
    categoryCount[cleanCategory] = (categoryCount[cleanCategory] || 0) + 1;
    if (!locationMap[cleanLocation]) {
        locationMap[cleanLocation] = [];
    }
    locationMap[cleanLocation].push(newItem);
    
    // Feedback
    document.getElementById('addMessage').textContent = `Item '${name}' added successfully!`;
    document.getElementById('addItemForm').reset();
    
    // Automatically switch to display all items after adding
    setTimeout(displayAllItems, 1000); 
});

/**
 * Simulates searchByName using prefix matching (Trie concept).
 */
function searchByName() {
    const q = document.getElementById('searchNameInput').value.trim();
    const cleanPrefix = preprocess(q);

    if (!cleanPrefix) {
        displayResults([], "Search Results");
        document.getElementById('resultsArea').innerHTML += '<p class="message">Please enter a search query.</p>';
        return;
    }

    // Simulate Trie prefix search
    const results = itemsList.filter(item => item.cleanName.startsWith(cleanPrefix));
    
    displayResults(results, `Items matching prefix '${q}'`);
}

/**
 * Simulates filterByCategory function.
 */
function filterByCategory() {
    const cat = document.getElementById('filterCategoryInput').value.trim();
    const cleanCat = preprocess(cat);
    
    if (!cleanCat) {
        displayResults([], "Category Filter Results");
        document.getElementById('resultsArea').innerHTML += '<p class="message">Please enter a category to filter.</p>';
        return;
    }

    const results = itemsList.filter(item => preprocess(item.category) === cleanCat);
    
    displayResults(results, `Items in Category: ${cat}`);
}

/**
 * Simulates filterByLocation function.
 */
function filterByLocation() {
    const loc = document.getElementById('filterLocationInput').value.trim();
    const cleanLoc = preprocess(loc);
    
    if (!cleanLoc) {
        displayResults([], "Location Filter Results");
        document.getElementById('resultsArea').innerHTML += '<p class="message">Please enter a location to filter.</p>';
        return;
    }

    const results = locationMap[cleanLoc] || [];
    
    displayResults(results, `Items at Location: ${loc}`);
}

/**
 * Simulates displayAllItems function (using ItemList/Array).
 */
function displayAllItems() {
    showSection('resultsArea'); // Just display results, no form needed
    displayResults(itemsList, "All Items (Oldest → Newest)");
}

/**
 * Simulates showCategorySummary function (using HashMap/Object).
 */
function showCategorySummary() {
    showSection('resultsArea'); // Just display results, no form needed
    const resultsArea = document.getElementById('resultsArea');
    resultsArea.innerHTML = '<h3>Category Summary (Category : Count)</h3>';
    
    if (Object.keys(categoryCount).length === 0) {
        resultsArea.innerHTML += '<p>No category data available.</p>';
        return;
    }
    
    let summaryHTML = '<ul>';
    for (const cat in categoryCount) {
        summaryHTML += `<li><strong>${cat}</strong> : ${categoryCount[cat]}</li>`;
    }
    summaryHTML += '</ul>';
    resultsArea.innerHTML += summaryHTML;
}

// --- Initialization ---
preloadDemoItems();
showSection('addItemSection'); // Show Add Item section by default