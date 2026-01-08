// recipe-detail.js - JavaScript for recipe detail page

// All recipes with complete data and YouTube links
const recipes = [
    {
        id: 1,
        title: "Quick 15-Minute Pasta",
        category: "dinner",
        prepTime: "5 mins",
        cookTime: "10 mins",
        difficulty: "Easy",
        servings: 2,
        description: "A simple and delicious pasta dish perfect for busy students",
        youtubeId: "HrAi1R1F9Pw",
        thumbnail: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "200g spaghetti or pasta of choice",
            "2 cloves garlic, minced",
            "1 cup cherry tomatoes, halved",
            "2 tbsp olive oil",
            "1/4 tsp red pepper flakes (optional)",
            "Salt and pepper to taste",
            "Fresh basil leaves for garnish",
            "Parmesan cheese for serving"
        ],
        instructions: [
            "Bring a large pot of salted water to a boil. Cook pasta according to package directions until al dente.",
            "While pasta cooks, heat olive oil in a large pan over medium heat. Add garlic and red pepper flakes, cook for 1 minute until fragrant.",
            "Add cherry tomatoes to the pan and cook for 3-4 minutes until they start to soften.",
            "Reserve 1/2 cup of pasta water, then drain the pasta and add it to the pan with tomatoes.",
            "Toss everything together, adding pasta water as needed to create a light sauce.",
            "Season with salt and pepper, garnish with fresh basil and grated Parmesan cheese.",
            "Serve immediately and enjoy!"
        ]
    },
    {
        id: 2,
        title: "Easy 3-Ingredient Pancakes",
        category: "breakfast",
        prepTime: "5 mins",
        cookTime: "10 mins",
        difficulty: "Easy",
        servings: 2,
        description: "Fluffy pancakes with just three ingredients. Perfect for a quick breakfast before class.",
        youtubeId: "uw_-GaO8Src",
        thumbnail: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "1 ripe banana",
            "2 large eggs",
            "1/4 teaspoon baking powder (optional, for fluffiness)",
            "Butter or oil for cooking",
            "Maple syrup or honey for serving"
        ],
        instructions: [
            "In a medium bowl, mash the banana until smooth.",
            "Add the eggs and baking powder (if using) and whisk until well combined.",
            "Heat a non-stick skillet over medium heat and add a little butter or oil.",
            "Pour about 1/4 cup of batter for each pancake onto the skillet.",
            "Cook for 2-3 minutes until bubbles form on the surface, then flip and cook for another 1-2 minutes.",
            "Serve warm with maple syrup or honey."
        ]
    },
    {
        id: 3,
        title: "Budget Chicken Stir Fry",
        category: "lunch",
        prepTime: "10 mins",
        cookTime: "15 mins",
        difficulty: "Medium",
        servings: 3,
        description: "A flavorful and filling stir fry that's easy on your wallet. Perfect for meal prep!",
        youtubeId: "5dybdeTylz0",
        thumbnail: "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "1 lb chicken breast, cut into bite-sized pieces",
            "2 cups mixed vegetables (broccoli, bell peppers, carrots)",
            "2 cloves garlic, minced",
            "1 tbsp ginger, grated",
            "3 tbsp soy sauce",
            "1 tbsp honey or brown sugar",
            "1 tbsp vegetable oil",
            "2 green onions, chopped",
            "Cooked rice for serving"
        ],
        instructions: [
            "In a small bowl, mix soy sauce and honey. Set aside.",
            "Heat oil in a large skillet or wok over high heat.",
            "Add chicken and cook until browned and cooked through, about 5-7 minutes.",
            "Add garlic and ginger, cook for 1 minute until fragrant.",
            "Add vegetables and stir-fry for 3-4 minutes until crisp-tender.",
            "Pour the sauce over the chicken and vegetables, stir to coat.",
            "Cook for another minute until the sauce thickens slightly.",
            "Garnish with green onions and serve over rice."
        ]
    },
    {
        id: 4,
        title: "Easy Grilled Cheese",
        category: "lunch",
        prepTime: "2 mins",
        cookTime: "3 mins",
        difficulty: "Easy",
        servings: 1,
        description: "Classic comfort food with crispy bread and melted cheese",
        youtubeId: "5iRnHiX6oTw",
        thumbnail: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "2 slices of bread",
            "2 slices of cheese (cheddar or your choice)",
            "1 tbsp butter"
        ],
        instructions: [
            "Butter one side of each bread slice.",
            "Place cheese between the unbuttered sides of bread.",
            "Heat a pan over medium heat.",
            "Cook sandwich for 2-3 minutes per side until golden and cheese melts.",
            "Serve hot and enjoy!"
        ]
    },
    {
        id: 5,
        title: "Fresh Veggie Salad",
        category: "lunch",
        prepTime: "10 mins",
        cookTime: "0 mins",
        difficulty: "Easy",
        servings: 2,
        description: "Healthy and refreshing salad loaded with fresh vegetables",
        youtubeId: "lLC2vnsQfA8",
        thumbnail: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "2 cups mixed lettuce",
            "1 cucumber, sliced",
            "1 tomato, diced",
            "1/4 red onion, thinly sliced",
            "1/2 avocado, sliced",
            "2 tbsp olive oil",
            "1 tbsp lemon juice",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Wash and chop all vegetables.",
            "Combine lettuce, cucumber, tomato, and onion in a large bowl.",
            "Add avocado slices on top.",
            "Drizzle with olive oil and lemon juice.",
            "Season with salt and pepper, toss gently and serve."
        ]
    },
    {
        id: 6,
        title: "Perfect Omelette",
        category: "breakfast",
        prepTime: "3 mins",
        cookTime: "5 mins",
        difficulty: "Easy",
        servings: 1,
        description: "Fluffy and delicious omelette for a protein-packed breakfast",
        youtubeId: "L2XKkUUAgFw",
        thumbnail: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "3 eggs",
            "1 tbsp butter",
            "Salt and pepper",
            "Optional fillings: cheese, ham, mushrooms, peppers"
        ],
        instructions: [
            "Beat eggs with salt and pepper in a bowl.",
            "Heat butter in a non-stick pan over medium heat.",
            "Pour in eggs and let them set for 30 seconds.",
            "Add your chosen fillings to one half.",
            "Fold omelette in half and cook for another minute.",
            "Slide onto plate and serve immediately."
        ]
    },
    {
        id: 7,
        title: "Pancake Stack",
        category: "breakfast",
        prepTime: "8 mins",
        cookTime: "12 mins",
        difficulty: "Easy",
        servings: 2,
        description: "Fluffy pancakes topped with syrup and fresh berries",
        youtubeId: "NCMKedZvnyI",
        thumbnail: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "1 cup all-purpose flour",
            "2 tbsp sugar",
            "1 tsp baking powder",
            "1/2 tsp salt",
            "1 cup milk",
            "1 egg",
            "2 tbsp melted butter",
            "Maple syrup and berries for topping"
        ],
        instructions: [
            "Mix flour, sugar, baking powder, and salt in a bowl.",
            "In another bowl, whisk milk, egg, and melted butter.",
            "Combine wet and dry ingredients until just mixed.",
            "Heat a griddle and pour 1/4 cup batter for each pancake.",
            "Cook until bubbles form, flip and cook until golden.",
            "Stack pancakes and top with syrup and berries."
        ]
    },
    {
        id: 8,
        title: "Beef Tacos",
        category: "dinner",
        prepTime: "10 mins",
        cookTime: "20 mins",
        difficulty: "Medium",
        servings: 4,
        description: "Flavorful beef tacos with all your favorite toppings",
        youtubeId: "9zCVCL4V8JQ",
        thumbnail: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "1 lb ground beef",
            "1 packet taco seasoning",
            "8 taco shells",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheese",
            "Sour cream",
            "Salsa"
        ],
        instructions: [
            "Brown ground beef in a large skillet over medium heat.",
            "Drain excess fat and add taco seasoning with water as directed.",
            "Simmer for 5 minutes until sauce thickens.",
            "Warm taco shells according to package directions.",
            "Fill shells with beef mixture.",
            "Top with lettuce, tomatoes, cheese, sour cream, and salsa.",
            "Serve immediately."
        ]
    },
    {
        id: 9,
        title: "Chocolate Chip Cookies",
        category: "dessert",
        prepTime: "15 mins",
        cookTime: "20 mins",
        difficulty: "Easy",
        servings: 12,
        description: "Soft and chewy cookies loaded with chocolate chips",
        youtubeId: "sJDcbAgifOQ",
        thumbnail: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "1 cup butter, softened",
            "3/4 cup sugar",
            "3/4 cup brown sugar",
            "2 eggs",
            "2 tsp vanilla extract",
            "2 1/4 cups flour",
            "1 tsp baking soda",
            "1 tsp salt",
            "2 cups chocolate chips"
        ],
        instructions: [
            "Preheat oven to 375°F (190°C).",
            "Cream butter and sugars until fluffy.",
            "Beat in eggs and vanilla.",
            "Mix flour, baking soda, and salt in separate bowl.",
            "Gradually blend dry ingredients into butter mixture.",
            "Stir in chocolate chips.",
            "Drop spoonfuls onto baking sheet.",
            "Bake 9-11 minutes until golden brown."
        ]
    },
    {
        id: 10,
        title: "Energy Smoothie Bowl",
        category: "breakfast",
        prepTime: "10 mins",
        cookTime: "0 mins",
        difficulty: "Easy",
        servings: 1,
        description: "Nutritious smoothie bowl topped with fruits and granola",
        youtubeId: "yFhu3dm0224",
        thumbnail: "https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "1 frozen banana",
            "1/2 cup frozen berries",
            "1/2 cup yogurt",
            "1/4 cup milk",
            "1 tbsp honey",
            "Toppings: granola, fresh fruit, coconut flakes, chia seeds"
        ],
        instructions: [
            "Blend frozen banana, berries, yogurt, milk, and honey until smooth.",
            "Pour into a bowl.",
            "Arrange toppings beautifully on top.",
            "Serve immediately and enjoy!"
        ]
    },
    {
        id: 11,
        title: "Nachos Supreme",
        category: "snacks",
        prepTime: "5 mins",
        cookTime: "10 mins",
        difficulty: "Easy",
        servings: 4,
        description: "Loaded nachos with cheese, salsa, and all the toppings",
        youtubeId: "qPmmf9F1Eps",
        thumbnail: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "1 bag tortilla chips",
            "2 cups shredded cheese",
            "1 cup cooked ground beef or beans",
            "Jalapeños, sliced",
            "Sour cream",
            "Salsa",
            "Guacamole",
            "Green onions, chopped"
        ],
        instructions: [
            "Preheat oven to 350°F (175°C).",
            "Spread chips on a baking sheet.",
            "Top with cheese and cooked meat or beans.",
            "Bake for 10 minutes until cheese melts.",
            "Remove from oven and add jalapeños.",
            "Top with sour cream, salsa, and guacamole.",
            "Garnish with green onions and serve hot."
        ]
    },
    {
        id: 12,
        title: "Pizza Margherita",
        category: "dinner",
        prepTime: "20 mins",
        cookTime: "20 mins",
        difficulty: "Medium",
        servings: 2,
        description: "Classic Italian pizza with fresh mozzarella and basil",
        youtubeId: "xdshDFwu9x4",
        thumbnail: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        ingredients: [
            "1 pizza dough (store-bought or homemade)",
            "1/2 cup tomato sauce",
            "8 oz fresh mozzarella, sliced",
            "Fresh basil leaves",
            "2 tbsp olive oil",
            "Salt and pepper",
            "Parmesan cheese (optional)"
        ],
        instructions: [
            "Preheat oven to 450°F (230°C).",
            "Roll out pizza dough on a floured surface.",
            "Transfer to a pizza pan or baking sheet.",
            "Spread tomato sauce evenly over dough.",
            "Arrange mozzarella slices on top.",
            "Drizzle with olive oil and season with salt and pepper.",
            "Bake for 15-20 minutes until crust is golden.",
            "Top with fresh basil leaves and serve hot."
        ]
    }
];

// Get recipe ID from URL
const urlParams = new URLSearchParams(window.location.search);
const recipeId = parseInt(urlParams.get('id')) || 1;

// Find the recipe
const recipe = recipes.find(r => r.id === recipeId);

// Load recipe details
function loadRecipe() {
    if (!recipe) {
        window.location.href = 'recipe.html';
        return;
    }

    // Update page title
    document.title = `${recipe.title} - Snakify`;

    // Update header
    document.getElementById('recipeTitle').textContent = recipe.title;
    document.getElementById('recipeBreadcrumb').textContent = recipe.title;

    // Update video - THIS IS THE KEY PART
    const videoIframe = document.getElementById('recipeVideo');
    if (videoIframe && recipe.youtubeId) {
        videoIframe.src = `https://www.youtube.com/embed/${recipe.youtubeId}`;
        console.log('Loading video:', recipe.youtubeId); // Debug log
    }

    // Update info cards
    document.getElementById('prepTime').textContent = recipe.prepTime;
    document.getElementById('cookTime').textContent = recipe.cookTime;
    document.getElementById('servings').textContent = `${recipe.servings} ${recipe.servings === 1 ? 'person' : 'people'}`;
    document.getElementById('difficulty').textContent = recipe.difficulty;

    // Update ingredients
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');

    // Update instructions
    const instructionsList = document.getElementById('instructionsList');
    instructionsList.innerHTML = recipe.instructions.map(inst => `<li>${inst}</li>`).join('');

    // Load related recipes
    loadRelatedRecipes();
}

// Load related recipes (same category, exclude current)
function loadRelatedRecipes() {
    const related = recipes
        .filter(r => r.category === recipe.category && r.id !== recipe.id)
        .slice(0, 3);

    const relatedContainer = document.getElementById('relatedRecipes');
    relatedContainer.innerHTML = related.map(r => `
        <a href="recipe-detail.html?id=${r.id}" class="related-recipe">
            <img src="${r.thumbnail}" alt="${r.title}">
            <div class="related-recipe-info">
                <h4>${r.title}</h4>
                <p>${r.prepTime} · ${r.category}</p>
            </div>
        </a>
    `).join('');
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

// Initialize page
loadRecipe();