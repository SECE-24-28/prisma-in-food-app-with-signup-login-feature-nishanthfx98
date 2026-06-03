import { prisma } from "./lib/prisma.js";

async function main() {
    // Insert food items
    await prisma.food.createMany({
        data: [
            { name: "Burger", price: 5.99, category: "Fast Food", desc: "Juicy beef burger with lettuce and tomato" },
            { name: "Pizza", price: 8.99, category: "Fast Food", desc: "Cheesy pizza with tomato sauce and toppings" },
            { name: "Pasta", price: 7.49, category: "Italian", desc: "Creamy alfredo pasta with chicken" },
            { name: "Sushi", price: 12.99, category: "Japanese", desc: "Fresh salmon and tuna sushi rolls" },
            { name: "Salad", price: 4.99, category: "Healthy", desc: "Fresh garden salad with vinaigrette dressing" },
        ],
        skipDuplicates: true,
    });

    // Fetch all food items
    const allFood = await prisma.food.findMany();
    console.log("All Food Items:", JSON.stringify(allFood, null, 2));
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
