const recipes = [
    {
        id: 1,
        title: "Quick 15-Minute Pasta",
        description: "A simple and delicious pasta dish perfect for busy students",
        category: "dinner",
        time: 15,
        difficulty: "Easy",
        servings: 2,
        prepTime: "5 mins",
        cookTime: "10 mins",
        youtubeId: "MW8l4o5sHlE",
        thumbnail: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Easy 3-Ingredient Pancakes",
        description: "Fluffy pancakes with just three ingredients. Perfect for a quick breakfast before class.",
        category: "breakfast",
        time: 15,
        difficulty: "Easy",
        servings: 2,
        prepTime: "5 mins",
        cookTime: "10 mins",
        youtubeId: "MW8l4o5sHlE",
        thumbnail: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Budget Chicken Stir Fry",
        description: "A flavorful and filling stir fry that's easy on your wallet. Perfect for meal prep!",
        category: "lunch",
        time: 25,
        difficulty: "Medium",
        servings: 3,
        prepTime: "10 mins",
        cookTime: "15 mins",
        youtubeId: "MW8l4o5sHlE",
        thumbnail: "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Easy Grilled Cheese",
        description: "Classic comfort food with crispy bread and melted cheese",
        category: "lunch",
        time: 5,
        difficulty: "Easy",
        servings: 1,
        prepTime: "2 mins",
        cookTime: "3 mins",
        thumbnail: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Fresh Veggie Salad",
        description: "Healthy and refreshing salad loaded with fresh vegetables",
        category: "lunch",
        time: 10,
        difficulty: "Easy",
        servings: 2,
        prepTime: "10 mins",
        cookTime: "0 mins",
        thumbnail: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Perfect Omelette",
        description: "Fluffy and delicious omelette for a protein-packed breakfast",
        category: "breakfast",
        time: 8,
        difficulty: "Easy",
        servings: 1,
        prepTime: "3 mins",
        cookTime: "5 mins",
        thumbnail: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        title: "Pancake Stack",
        description: "Fluffy pancakes topped with syrup and fresh berries",
        category: "breakfast",
        time: 20,
        difficulty: "Easy",
        servings: 2,
        prepTime: "8 mins",
        cookTime: "12 mins",
        thumbnail: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        title: "Beef Tacos",
        description: "Flavorful beef tacos with all your favorite toppings",
        category: "dinner",
        time: 30,
        difficulty: "Medium",
        servings: 4,
        prepTime: "10 mins",
        cookTime: "20 mins",
        thumbnail: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        title: "Chocolate Chip Cookies",
        description: "Soft and chewy cookies loaded with chocolate chips",
        category: "dessert",
        time: 35,
        difficulty: "Easy",
        servings: 12,
        prepTime: "15 mins",
        cookTime: "20 mins",
        thumbnail: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        title: "Energy Smoothie Bowl",
        description: "Nutritious smoothie bowl topped with fruits and granola",
        category: "breakfast",
        time: 10,
        difficulty: "Easy",
        servings: 1,
        prepTime: "10 mins",
        cookTime: "0 mins",
        thumbnail: "https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        title: "Nachos Supreme",
        description: "Loaded nachos with cheese, salsa, and all the toppings",
        category: "snacks",
        time: 15,
        difficulty: "Easy",
        servings: 4,
        prepTime: "5 mins",
        cookTime: "10 mins",
        thumbnail: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        title: "Pizza Margherita",
        description: "Classic Italian pizza with fresh mozzarella and basil",
        category: "dinner",
        time: 40,
        difficulty: "Medium",
        servings: 2,
        prepTime: "20 mins",
        cookTime: "20 mins",
        thumbnail: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

let currentFilter = 'all';
let currentSort = 'default';
let searchQuery = '';

// Display recipes
function displayRecipes(recipesToShow) {
    const grid = document.getElementById('recipesGrid');
    const noResults = document.getElementById('noResults');
    const recipeCount = document.getElementById('recipeCount');

    if (recipesToShow.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
        recipeCount.textContent = '0';
        return;
    }

    grid.style.display = 'grid';
    noResults.style.display = 'none';
    recipeCount.textContent = recipesToShow.length;

    grid.innerHTML = recipesToShow.map(recipe => `
                <div class="recipe-card" onclick="viewRecipe(${recipe.id})">
                    <img src="${recipe.thumbnail}" alt="${recipe.title}" class="recipe-image" loading="lazy">
                    <div class="recipe-content">
                        <span class="recipe-category">${recipe.category}</span>
                        <h3 class="recipe-title">${recipe.title}</h3>
                        <p class="recipe-description">${recipe.description}</p>
                        <div class="recipe-meta">
                            <div class="meta-item">
                                <i class="fas fa-clock"></i>
                                <span>${recipe.time} min</span>
                            </div>
                            <div class="meta-item">
                                <i class="fas fa-chart-line"></i>
                                <span>${recipe.difficulty}</span>
                            </div>
                            <div class="meta-item">
                                <i class="fas fa-user-friends"></i>
                                <span>${recipe.servings}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
}

// Filter and sort recipes
function filterAndSortRecipes() {
    let filtered = recipes;

    // Filter by category
    if (currentFilter !== 'all') {
        filtered = filtered.filter(recipe => recipe.category === currentFilter);
    }

    // Filter by search query
    if (searchQuery) {
        filtered = filtered.filter(recipe =>
            recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            recipe.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    // Sort
    switch (currentSort) {
        case 'time-asc':
            filtered.sort((a, b) => a.time - b.time);
            break;
        case 'time-desc':
            filtered.sort((a, b) => b.time - a.time);
            break;
        case 'name-asc':
            filtered.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'name-desc':
            filtered.sort((a, b) => b.title.localeCompare(a.title));
            break;
    }

    displayRecipes(filtered);
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        filterAndSortRecipes();
    });
});

// Search input
document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    filterAndSortRecipes();
});

// Sort dropdown
document.getElementById('sortDropdown').addEventListener('change', (e) => {
    currentSort = e.target.value;
    filterAndSortRecipes();
});

// View recipe - UPDATED to go to recipe-detail.html
function viewRecipe(id) {
    window.location.href = `recipe-detail.html?id=${id}`;
}

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('nav') && !e.target.closest('.mobile-menu-btn')) {
        mainNav.classList.remove('active');
    }
});

// Initial display
displayRecipes(recipes);