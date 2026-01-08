// main.js - Main JavaScript for Snakify

// Sample recipe data
const recipes = [
    {
        id: 1,
        title: "Quick 15-Minute Pasta",
        category: "dinner",
        prepTime: "5 mins",
        cookTime: "10 mins",
        difficulty: "Easy",
        description: "A simple and delicious pasta recipe that you can make in just 15 minutes with minimal ingredients.",
        youtubeId: "IgcTtrTivY8",
        thumbnail: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Easy 3-Ingredient Pancakes",
        category: "breakfast",
        prepTime: "5 mins",
        cookTime: "10 mins",
        difficulty: "Easy",
        description: "Fluffy pancakes with just three ingredients. Perfect for a quick breakfast before class.",
        youtubeId: "FLTBx7LbLtA",
        thumbnail: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Budget Chicken Stir Fry",
        category: "lunch",
        prepTime: "10 mins",
        cookTime: "15 mins",
        difficulty: "Medium",
        description: "A flavorful and filling stir fry that's easy on your wallet. Perfect for meal prep!",
        youtubeId: "H9wEo_6-ZgU",
        thumbnail: "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Microwave Mug Cake",
        category: "snacks",
        prepTime: "2 mins",
        cookTime: "1 min",
        difficulty: "Easy",
        description: "Craving something sweet? Make this single-serving cake in a mug in just 3 minutes!",
        youtubeId: "9jq7e2_GFUg",
        thumbnail: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "Avocado Toast 3 Ways",
        category: "breakfast",
        prepTime: "5 mins",
        cookTime: "5 mins",
        difficulty: "Easy",
        description: "Upgrade your avocado toast with these three delicious and creative variations.",
        youtubeId: "WBlZVpxW8c4",
        thumbnail: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        title: "One-Pot Creamy Tomato Pasta",
        category: "dinner",
        prepTime: "5 mins",
        cookTime: "15 mins",
        difficulty: "Easy",
        description: "Creamy tomato pasta made in just one pot - minimal cleanup required!",
        youtubeId: "5_H_vvT0GTI",
        thumbnail: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    }
];

// DOM elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const recipesGrid = document.getElementById('recipesGrid');
const categoryCards = document.querySelectorAll('.category-card');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Initialize the page
function init() {
    // Populate recipes
    renderRecipes(recipes);
    
    // Add event listeners
    setupEventListeners();
    
    // Update active nav link based on current page
    updateActiveNavLink();
}

// Set up all event listeners
function setupEventListeners() {
    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    // Category cards
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            filterRecipesByCategory(category);
            
            // Update category section title
            updateCategoryTitle(category);
        });
    });

    // Search functionality
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('nav') && !e.target.closest('.mobile-menu-btn')) {
            mainNav.classList.remove('active');
        }
    });
}

// Update active navigation link
function updateActiveNavLink() {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        if (currentPage.includes('index.html') || currentPage === '/') {
            if (link.getAttribute('href') === 'index.html') {
                link.classList.add('active');
            }
        } else if (currentPage.includes('recipe.html')) {
            if (link.getAttribute('href') === 'recipe.html') {
                link.classList.add('active');
            }
        } else if (currentPage.includes('login.html')) {
            if (link.getAttribute('href') === 'login.html') {
                link.classList.add('active');
            }
        }
    });
}

// Render recipes to the grid
function renderRecipes(recipesToRender) {
    if (!recipesGrid) return;
    
    recipesGrid.innerHTML = '';
    
    recipesToRender.forEach(recipe => {
        const recipeCard = document.createElement('a');
        recipeCard.className = 'recipe-card';
        recipeCard.href = `recipe.html?id=${recipe.id}`;
        
        recipeCard.innerHTML = `
            <div class="recipe-thumbnail">
                <img src="${recipe.thumbnail}" alt="${recipe.title}" loading="lazy">
                <div class="youtube-overlay">
                    <i class="fab fa-youtube"></i>
                </div>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span><i class="fas fa-clock"></i> ${recipe.prepTime} prep</span>
                    <span><i class="fas fa-fire"></i> ${recipe.cookTime} cook</span>
                    <span>${recipe.difficulty}</span>
                </div>
                <p class="recipe-desc">${recipe.description}</p>
                <button class="btn btn-outline">View Recipe</button>
            </div>
        `;
        
        recipesGrid.appendChild(recipeCard);
    });
}

// Filter recipes by category
function filterRecipesByCategory(category) {
    if (category === 'all') {
        renderRecipes(recipes);
        return;
    }
    
    const filteredRecipes = recipes.filter(recipe => recipe.category === category);
    renderRecipes(filteredRecipes);
}

// Update category section title
function updateCategoryTitle(category) {
    const sectionTitle = document.querySelector('.section-title h2');
    const sectionDesc = document.querySelector('.section-title p');
    
    if (!sectionTitle || !sectionDesc) return;
    
    const categoryNames = {
        breakfast: 'Breakfast',
        lunch: 'Lunch',
        dinner: 'Dinner',
        snacks: 'Snacks',
        all: 'Popular Student Recipes'
    };
    
    const categoryDesc = {
        breakfast: 'Start your day right with these easy breakfast ideas',
        lunch: 'Quick and nutritious lunch recipes for busy students',
        dinner: 'Delicious dinner recipes that won\'t break the bank',
        snacks: 'Perfect snacks for studying or late-night cravings',
        all: 'Quick and easy meals loved by students'
    };
    
    sectionTitle.textContent = `${categoryNames[category]} Recipes`;
    sectionDesc.textContent = categoryDesc[category];
}

// Perform search
function performSearch() {
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        renderRecipes(recipes);
        updateCategoryTitle('all');
        return;
    }
    
    const filteredRecipes = recipes.filter(recipe => 
        recipe.title.toLowerCase().includes(searchTerm) ||
        recipe.description.toLowerCase().includes(searchTerm) ||
        recipe.category.toLowerCase().includes(searchTerm)
    );
    
    renderRecipes(filteredRecipes);
    
    // Update section title
    const sectionTitle = document.querySelector('.section-title h2');
    const sectionDesc = document.querySelector('.section-title p');
    
    if (sectionTitle && sectionDesc) {
        sectionTitle.textContent = `Search Results for "${searchTerm}"`;
        sectionDesc.textContent = `${filteredRecipes.length} recipe${filteredRecipes.length !== 1 ? 's' : ''} found`;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);