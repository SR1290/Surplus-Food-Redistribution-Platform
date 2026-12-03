const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });

const User = require("../models/User");
const Donation = require("../models/Donation");
const Request = require("../models/Request");
const Pickup = require("../models/Pickup");
const Notification = require("../models/Notification");

const seedDatabase = async () => {
    try {
        console.log("🌱 Connecting to MongoDB for seeding...");
        await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/foodconnect");
        console.log("Connected to MongoDB!");

        // Clear existing data
        console.log("🧹 Cleaning old records...");
        await User.deleteMany({});
        await Donation.deleteMany({});
        await Request.deleteMany({});
        await Pickup.deleteMany({});
        await Notification.deleteMany({});

        const hashedPassword = await bcrypt.hash("password123", 10);

        console.log("👤 Creating seed users...");

        // 1. Admin
        const admin = await User.create({
            name: "Admin Moderator",
            email: "admin@foodconnect.org",
            password: hashedPassword,
            phone: "+91 98765 43210",
            address: "Food Connect Operations HQ, Gandhipuram",
            city: "Coimbatore",
            role: "admin",
            isVerified: true
        });

        // 2. Donors (3 realistic TN donors)
        const donor1 = await User.create({
            name: "Sree Annapoorna Restaurant",
            email: "annapoorna@gmail.com",
            password: hashedPassword,
            phone: "+91 94432 11001",
            address: "75 East Arokiasamy Road, R.S. Puram",
            city: "Coimbatore",
            role: "donor",
            donorType: "Restaurant",
            organizationName: "Sree Annapoorna Foods",
            isVerified: true
        });

        const donor2 = await User.create({
            name: "Grand Palace Hotel & Banquets",
            email: "grandpalace@gmail.com",
            password: hashedPassword,
            phone: "+91 98400 22334",
            address: "42 Venkatanarayana Road, T. Nagar",
            city: "Chennai",
            role: "donor",
            donorType: "Hotel",
            organizationName: "Grand Palace Hospitality Group",
            isVerified: true
        });

        const donor3 = await User.create({
            name: "FreshMart Supermarket",
            email: "freshmart@gmail.com",
            password: hashedPassword,
            phone: "+91 97888 55443",
            address: "128 Avinashi Main Road, Pushpa Nagar",
            city: "Tiruppur",
            role: "donor",
            donorType: "Supermarket",
            organizationName: "FreshMart Retail Ltd",
            isVerified: true
        });

        // 3. Recipients (3 realistic TN NGOs / Charities)
        const recipient1 = await User.create({
            name: "Anbu Illam Child Care",
            email: "anbuillam@gmail.com",
            password: hashedPassword,
            phone: "+91 99441 77889",
            address: "14 Bharathiar Road, Gandhipuram",
            city: "Coimbatore",
            role: "recipient",
            organizationName: "Anbu Illam Children's Home & Shelter",
            organizationType: "Orphanage",
            isVerified: true
        });

        const recipient2 = await User.create({
            name: "Karunai Charity Trust",
            email: "karunai@gmail.com",
            password: hashedPassword,
            phone: "+91 98427 33221",
            address: "88 Fairlands Main Road, Alagapuram",
            city: "Salem",
            role: "recipient",
            organizationName: "Karunai Social Welfare Trust",
            organizationType: "Charity Trust",
            isVerified: true
        });

        const recipient3 = await User.create({
            name: "Hope Community Kitchen",
            email: "hopekitchen@gmail.com",
            password: hashedPassword,
            phone: "+91 96555 44112",
            address: "21 Perundurai Road, Near Collectorate",
            city: "Erode",
            role: "recipient",
            organizationName: "Hope Foundation Feeding Program",
            organizationType: "Community Kitchen",
            isVerified: true
        });

        console.log("🍲 Creating 10+ categorized surplus food donations...");

        const now = new Date();
        const futureHours = (h) => new Date(now.getTime() + h * 60 * 60 * 1000);
        const pastHours = (h) => new Date(now.getTime() - h * 60 * 60 * 1000);

        const donations = await Donation.create([
            {
                donorId: donor1._id,
                foodName: "South Indian Sambar Rice & Poriyal Feast",
                foodCategory: "Cooked Food",
                description: "Freshly prepared wholesome sambar rice, potato roast, and appalam from lunch catering. Packed in hygienic thermal containers.",
                quantity: 45,
                quantityUnit: "meals",
                preparedAt: pastHours(2),
                expiryTime: futureHours(5),
                pickupStartTime: now,
                pickupEndTime: futureHours(4),
                pickupAddress: "75 East Arokiasamy Road, R.S. Puram, Coimbatore",
                city: "Coimbatore",
                latitude: 11.0125,
                longitude: 76.9452,
                image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
                status: "available"
            },
            {
                donorId: donor1._id,
                foodName: "Soft Chapati with Mixed Vegetable Kurma",
                foodCategory: "Cooked Food",
                description: "Over 80 freshly cooked wheat chapatis with rich vegetable kurma. Prepared for dinner banquet, surplus untouched.",
                quantity: 40,
                quantityUnit: "meals",
                preparedAt: pastHours(1),
                expiryTime: futureHours(7),
                pickupStartTime: now,
                pickupEndTime: futureHours(6),
                pickupAddress: "75 East Arokiasamy Road, R.S. Puram, Coimbatore",
                city: "Coimbatore",
                latitude: 11.0125,
                longitude: 76.9452,
                image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80",
                status: "available"
            },
            {
                donorId: donor2._id,
                foodName: "Grand Ghee Veg Biryani & Cucumber Raita",
                foodCategory: "Cooked Food",
                description: "Aromatic basmati rice vegetable biryani with fresh mint, paneer cubes, and sealed raita containers from wedding reception.",
                quantity: 60,
                quantityUnit: "meals",
                preparedAt: pastHours(3),
                expiryTime: futureHours(4),
                pickupStartTime: now,
                pickupEndTime: futureHours(3),
                pickupAddress: "42 Venkatanarayana Road, T. Nagar, Chennai",
                city: "Chennai",
                latitude: 13.0418,
                longitude: 80.2341,
                image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
                status: "available"
            },
            {
                donorId: donor2._id,
                foodName: "Fresh Bakery Whole Wheat Bread & Buns",
                foodCategory: "Bakery",
                description: "Batch of 35 freshly baked whole wheat bread loaves and butter dinner buns from hotel bakery unit. Excellent for breakfast.",
                quantity: 35,
                quantityUnit: "packets",
                preparedAt: pastHours(6),
                expiryTime: futureHours(36),
                pickupStartTime: now,
                pickupEndTime: futureHours(24),
                pickupAddress: "42 Venkatanarayana Road, T. Nagar, Chennai",
                city: "Chennai",
                latitude: 13.0418,
                longitude: 80.2341,
                image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80",
                status: "available"
            },
            {
                donorId: donor3._id,
                foodName: "Organic Fresh Apples, Oranges & Bananas",
                foodCategory: "Fruits",
                description: "Crates of ripe sweet bananas, Shimla apples, and Nagpur oranges. Inspected for quality, completely edible surplus.",
                quantity: 25,
                quantityUnit: "kg",
                preparedAt: pastHours(12),
                expiryTime: futureHours(48),
                pickupStartTime: now,
                pickupEndTime: futureHours(36),
                pickupAddress: "128 Avinashi Main Road, Pushpa Nagar, Tiruppur",
                city: "Tiruppur",
                latitude: 11.1085,
                longitude: 77.3411,
                image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=800&auto=format&fit=crop&q=80",
                status: "available"
            },
            {
                donorId: donor3._id,
                foodName: "Farm Fresh Carrots, Beans & Potatoes",
                foodCategory: "Vegetables",
                description: "Direct farm fresh vegetable produce crates. Cleaned, sorted, and ready for community cooking.",
                quantity: 50,
                quantityUnit: "kg",
                preparedAt: pastHours(8),
                expiryTime: futureHours(60),
                pickupStartTime: now,
                pickupEndTime: futureHours(48),
                pickupAddress: "128 Avinashi Main Road, Pushpa Nagar, Tiruppur",
                city: "Tiruppur",
                latitude: 11.1085,
                longitude: 77.3411,
                image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=800&auto=format&fit=crop&q=80",
                status: "available"
            },
            {
                donorId: donor3._id,
                foodName: "Pasteurized Milk Packets & Fresh Curd",
                foodCategory: "Dairy",
                description: "40 sealed 500ml milk pouches and 20 curd cups maintained in chilled storage. Expiring tomorrow morning.",
                quantity: 30,
                quantityUnit: "liters",
                preparedAt: pastHours(4),
                expiryTime: futureHours(16),
                pickupStartTime: now,
                pickupEndTime: futureHours(12),
                pickupAddress: "128 Avinashi Main Road, Pushpa Nagar, Tiruppur",
                city: "Tiruppur",
                latitude: 11.1085,
                longitude: 77.3411,
                image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&auto=format&fit=crop&q=80",
                status: "available"
            },
            {
                donorId: donor1._id,
                foodName: "Nutritious Millet Biscuits & Dry Snack Boxes",
                foodCategory: "Packaged Food",
                description: "Factory sealed healthy ragi and kodo millet cookies boxes with high nutritional value for children and elders.",
                quantity: 60,
                quantityUnit: "boxes",
                preparedAt: pastHours(24),
                expiryTime: futureHours(120),
                pickupStartTime: now,
                pickupEndTime: futureHours(72),
                pickupAddress: "75 East Arokiasamy Road, R.S. Puram, Coimbatore",
                city: "Coimbatore",
                latitude: 11.0125,
                longitude: 76.9452,
                image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&auto=format&fit=crop&q=80",
                status: "available"
            },
            {
                donorId: donor2._id,
                foodName: "Fresh Tender Coconut & Natural Fruit Juices",
                foodCategory: "Beverages",
                description: "Chilled bottled sugarcane juice, tender coconut water, and lime cooler bottles from banquet refreshments.",
                quantity: 35,
                quantityUnit: "items",
                preparedAt: pastHours(2),
                expiryTime: futureHours(8),
                pickupStartTime: now,
                pickupEndTime: futureHours(6),
                pickupAddress: "42 Venkatanarayana Road, T. Nagar, Chennai",
                city: "Chennai",
                latitude: 13.0418,
                longitude: 80.2341,
                image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=800&auto=format&fit=crop&q=80",
                status: "available"
            },
            {
                donorId: donor1._id,
                foodName: "Hot Idli & Medu Vada with Coconut Chutney (Completed Cycle)",
                foodCategory: "Cooked Food",
                description: "Breakfast surplus of 100 soft steamed idlis and crispy medu vadas successfully distributed.",
                quantity: 50,
                quantityUnit: "meals",
                preparedAt: pastHours(28),
                expiryTime: pastHours(16),
                pickupStartTime: pastHours(24),
                pickupEndTime: pastHours(20),
                pickupAddress: "75 East Arokiasamy Road, R.S. Puram, Coimbatore",
                city: "Coimbatore",
                latitude: 11.0125,
                longitude: 76.9452,
                image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
                status: "completed",
                claimedBy: recipient1._id
            }
        ]);

        console.log("📋 Creating sample requests, pickups & notifications...");

        // Sample approved request & pickup for demonstration
        const sampleRequest = await Request.create({
            donationId: donations[0]._id,
            recipientId: recipient1._id,
            donorId: donor1._id,
            requestedQuantity: 45,
            quantityUnit: "meals",
            message: "Our shelter accommodates 45 children who would greatly appreciate this nutritious lunch meal.",
            status: "pending"
        });

        // Sample completed pickup
        await Pickup.create({
            donationId: donations[9]._id,
            donorId: donor1._id,
            recipientId: recipient1._id,
            pickupDate: pastHours(22),
            pickupTime: "08:30 AM - 09:30 AM",
            pickupAddress: "75 East Arokiasamy Road, R.S. Puram, Coimbatore",
            status: "completed",
            notes: "Collected in clean insulated food transport boxes.",
            completedAt: pastHours(20)
        });

        // Sample active pickup
        await Pickup.create({
            donationId: donations[1]._id,
            donorId: donor1._id,
            recipientId: recipient1._id,
            pickupDate: futureHours(2),
            pickupTime: "06:00 PM - 07:00 PM",
            pickupAddress: "75 East Arokiasamy Road, R.S. Puram, Coimbatore",
            status: "scheduled",
            notes: "Shelter van will arrive at back gate kitchen entrance."
        });

        // Notifications
        await Notification.create([
            {
                userId: donor1._id,
                title: "New Request Received",
                message: "Anbu Illam Child Care requested 45 meals of South Indian Sambar Rice.",
                type: "request",
                link: "/donor/requests",
                isRead: false
            },
            {
                userId: recipient1._id,
                title: "Food Connection Available",
                message: "3 new surplus food items match your Coimbatore shelter profile with 90%+ match score!",
                type: "donation",
                link: "/recipient/food",
                isRead: false
            },
            {
                userId: admin._id,
                title: "System Update",
                message: "Platform seeded successfully with 10 surplus donations and 6 verified partner organizations.",
                type: "system",
                link: "/admin/dashboard",
                isRead: false
            }
        ]);

        console.log("✨ Seeding Completed Successfully!");
        console.log("\n=======================================================");
        console.log("🔑 DEMO LOGIN CREDENTIALS (All passwords: password123)");
        console.log("-------------------------------------------------------");
        console.log("👑 ADMIN:      admin@foodconnect.org");
        console.log("🍲 DONOR 1:    annapoorna@gmail.com  (Coimbatore Restaurant)");
        console.log("🏨 DONOR 2:    grandpalace@gmail.com (Chennai Hotel)");
        console.log("🛒 DONOR 3:    freshmart@gmail.com   (Tiruppur Supermarket)");
        console.log("👶 RECIPIENT 1: anbuillam@gmail.com   (Coimbatore Orphanage)");
        console.log("🤝 RECIPIENT 2: karunai@gmail.com     (Salem Charity Trust)");
        console.log("🥣 RECIPIENT 3: hopekitchen@gmail.com (Erode Community Kitchen)");
        console.log("=======================================================\n");

        process.exit(0);
    } catch (error) {
        console.error("❌ Seeding Error:", error);
        process.exit(1);
    }
};

seedDatabase();
