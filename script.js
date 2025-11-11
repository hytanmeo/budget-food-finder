// Wait for the HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    const restaurants = [
        { name: "Cơm Tấm Ba Ghiền", dish: "Broken Rice", price: 25000, area: "Near School", distance: "0.5 km" },
        { name: "Phở 24", dish: "Beef Pho", price: 35000, area: "Downtown", distance: "2.1 km" },
        { name: "Bánh Mì PewPew", dish: "Bánh mì (Vietnamese sandwich)", price: 15000, area: "Near School", distance: "0.2 km" },
        { name: "Bún Riêu Gánh", dish: "Crab Noodle Soup", price: 30000, area: "Market Area", distance: "1.2 km" },
        { name: "Mì Quảng Sâm", dish: "Mì Quảng (Turmeric Noodle)", price: 28000, area: "Near Dorm", distance: "0.8 km" },
        { name: "Chè Mâm Khánh Vy", dish: "Sweet Soup (Chè)", price: 20000, area: "Market Area", distance: "1.5 km" },
        { name: "Hủ Tiếu Mực Ông Già", dish: "Hủ Tiếu (Rice Noodle Soup)", price: 32000, area: "Downtown", distance: "2.5 km" },
        { name: "Cháo Lòng 22", dish: "Pork Porridge", price: 18000, area: "Near Dorm", distance: "0.4 km" },
        { name: "Xôi Gà Bà Chiểu", dish: "Sticky Rice (Xôi)", price: 15000, area: "Market Area", distance: "1.0 km" },
        { name: "Bún Bò Huế Đông Ba", dish: "Spicy Beef Noodle Soup", price: 40000, area: "Downtown", distance: "3.0 km" },
        { name: "Cơm Gà Xối Mỡ 142", dish: "Fried Chicken Rice", price: 38000, area: "Near School", distance: "0.9 km" },
        { name: "Bò Bía Sương Nguyệt Ánh", dish: "Popiah (Fresh Spring Roll)", price: 12000, area: "Near Dorm", distance: "0.3 km" }
    ];

    // Get the button element and add a click event listener
    const findButton = document.getElementById('find-btn');
    findButton.addEventListener('click', findRestaurant);

    function findRestaurant() {
        // Get user input values
        const budget = document.getElementById('budget').value;
        const area = document.getElementById('area').value;
        
        // Get DOM elements for displaying output
        const errorElement = document.getElementById('error');
        const resultElement = document.getElementById('result');

        // Reset previous results and errors
        errorElement.textContent = '';
        resultElement.style.display = 'none';

        // --- Validation ---
        if (!budget || !area) {
            errorElement.textContent = '❗ Please fill in all fields.';
            return;
        }

        // Easter Egg: Budget too low
        if (budget < 10000) {
            errorElement.innerHTML = '🤣 With this budget, maybe try... instant noodles at home? 🤣';
            return;
        }

        // --- Logic ---
        // 1. Filter restaurants based on budget and area
        const eligibleRestaurants = restaurants.filter(r => r.price <= budget && r.area === area);

        // 2. Handle case where no restaurants are found
        if (eligibleRestaurants.length === 0) {
            errorElement.textContent = '😥 No restaurants found that match your budget and area. Try increasing your budget!';
            return;
        }

        // 3. Randomly select one restaurant from the filtered list
        const randomIndex = Math.floor(Math.random() * eligibleRestaurants.length);
        const chosenRestaurant = eligibleRestaurants[randomIndex];

        // 4. Calculate remaining money
        const remainingMoney = budget - chosenRestaurant.price;

        // --- Display Results ---
        document.getElementById('restaurant-name').textContent = `🏠 ${chosenRestaurant.name}`;
        document.getElementById('suggested-dish').textContent = `🍽️ Dish: ${chosenRestaurant.dish}`;
        document.getElementById('price').textContent = `💲 Price: ${chosenRestaurant.price.toLocaleString()}₫`;
        document.getElementById('distance').textContent = `📍 Distance: ${chosenRestaurant.distance}`;
        document.getElementById('remaining-money').textContent = `💵 Remaining: ${remainingMoney.toLocaleString()}₫`;

        // Bonus Feature: Suggest Iced Tea
        const bonusMessageElement = document.getElementById('bonus-message');
        if (remainingMoney >= 10000) {
            bonusMessageElement.textContent = '🍹 P.S. You have enough left for an Iced Tea (Trà Đá)!';
        } else {
            bonusMessageElement.textContent = '';
        }
        
        // Show the result card with animation
        resultElement.style.display = 'block';
    }
});