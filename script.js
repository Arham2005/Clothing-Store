
function toggleMenu() {
    const sliderMenu = document.getElementById("slider-menu");
    sliderMenu.classList.toggle("active");
}

function toggleMenu() {
    const sliderMenu = document.getElementById("slider-menu");
    sliderMenu.classList.toggle("active"); 
}


document.addEventListener("click", function (event) {
    const sliderMenu = document.getElementById("slider-menu");
    const menuToggle = document.querySelector(".menu-toggle");
    if (!sliderMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        sliderMenu.classList.remove("active");
    }
});

const products = [
    {
        id: 1,
        name: "Lawn Printed Shirt And Dupatta",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Step into a world of elegance with this 2PC kurta and dupatta set. The kurta features a beautiful blue and white floral design with intricate yellow accents and delicate button detailing. Paired with a matching dupatta adorned with vibrant blue and yellow patterns.\n\nSize And Fit:\nModel height is 5' 9'.\nModel is wearing Small size",
        images: ["./images/products/p1.png", "./images/products/p1a.webp", "./images/products/p1b.webp"], // Image URLs for this product
    },
    {
        id: 2,
        name: "3 Piece Zari Jacquard Embroidered Suit",
        price: 4000,
        descriptionHeading: 'Product Details',
        description: "Radiate elegance with our Peach Zari Jacquard Embroidered Suit. This luxurious 3-piece ensemble features a beautifully embroidered Zari Jacquard shirt, paired with soft raw silk trousers and inner for ultimate comfort. The Dhaka Pajama adds a classic touch, while the embellished Zari Jacquard dupatta elevates your look with intricate details. Perfect for weddings and special events, this suit is a perfect blend of tradition, sophistication, and modern style.\n\nSize And Fit:\nModel height is 5' 6'.\nModel is wearing Small size",
        images: ["./images/products/p2.png", "./images/products/p2a.webp", "./images/products/p2b.webp", "./images/products/p2c.webp"]
    },
    {
        id: 3,
        name: "3 Piece Zari Jacquard Embroidered Suit",
        price: 4000,
        descriptionHeading: 'Product Details',
        description: "Step into elegance with our White Zari Jacquard Embroidered Suit. This exquisite 3-piece set features a beautifully embroidered Zari Jacquard shirt, paired with luxurious raw silk trousers and inner for a smooth, sophisticated feel. The Dhaka Pajama trouser style adds a traditional yet trendy twist, while the solid Zari Jacquard dupatta completes this stunning look. Perfect for festive occasions, this ensemble blends timeless craftsmanship with modern chic.\n\nSize And Fit:\nModel height is 5' 6'.\nModel is wearing Small size",
        images: ["./images/products/p3.png", "./images/products/p3a.webp", "./images/products/p3b.webp", "./images/products/p3c.webp"]
    },
    {
        id: 4,
        name: "3 Piece Zari Jacquard Embroidered Suit",
        price: 4000,
        descriptionHeading: 'Product Details',
        description: "Unveil timeless luxury with our Peach Zari Jacquard Embroidered Suit. Crafted from rich Zari Jacquard for the shirt and dupatta, this set is all about intricate detailing and sophisticated style. The wide-leg raw silk trousers and inner offer both comfort and elegance, while the solid dupatta completes the look with a touch of refinement. Perfect for special occasions, this suit brings together classic craftsmanship and modern flair.\n\nSize And Fit:\nModel height is 5' 6'.\nModel is wearing Small size",
        images: ["./images/products/p4.png", "./images/products/p4aa.webp", "./images/products/p4b.webp", "./images/products/p4c.webp"]
    },
    {
        id: 5,
        name: "Yarn Dyed Embroidered Co-Ord Set",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Ready to wear A chic burgundy kurta set with understated embroidery on the front and sleeves. The elegant straight-cut design is complemented by matching trousers, perfect for a sophisticated yet comfortable outfit.\n\nSize And Fit:\nModel height is 5' 8'.\nModel is wearing Small size",
        images: ["./images/products/na7.webp", "./images/products/na7a.webp", "./images/products/na7c.webp", "./images/products/na7b.webp"]
    },
    {
        id: 6,
        name: "3 Piece Lawn Gold And Lacquer Printed Suit",
        price: 4000,
        descriptionHeading: 'Product Details',
        description: "Step into a world of grace and sophistication with our Yellow & White Embroidered Pakistani Women’s Dress. Crafted from premium quality fabric, this beautiful ensemble combines tradition with modern style. The delicate embroidery on the shirt and dupatta creates a luxurious yet comfortable look, making it perfect for any festive occasion.\n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/na5.webp", "./images/products/na5a.webp", "./images/products/na5b.webp", "./images/products/na5c.webp"]
    },
    {
        id: 7,
        name: "Dyed Cambric Screen Print Shirt With Trouser",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Ready to wear Adorn this sky blue dyed cambric 2 PC suit featuring a round neck with buttoned down style, screen printing on the front and paired with a matching trouser to complete the final look\n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/p7.png", "./images/products/p7a.webp", "./images/products/p7b.webp", "./images/products/p7c.webp"]
    },
    {
        id: 8,
        name: "3 Piece Printed Suit",
        price: 4000,
        descriptionHeading: 'Product Details',
        description: "Elevate your wardrobe with the Plum Yarn Dyed Embroidered Suit! This luxurious set features an intricately embroidered shirt paired with tailored straight pants, all in a rich plum hue. Sophisticated and chic, it's perfect for making a statement with elegance!\n\nSize And Fit:\nModel height is 5' 6'.\nModel is wearing Small size",
        images: ["./images/products/p8.png", "./images/products/p8a.webp", "./images/products/p8b.webp", "./images/products/p8c.webp"]
    },
    {
        id: 9,
        name: "Dyed Cambric Screen Print Shirt With Trouser",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Ready to wear Adorn this sky blue dyed cambric 2 PC suit featuring a round neck with buttoned down style, screen printing on the front and paired with a matching trouser to complete the final look\n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/na1.webp", "./images/products/na1a.webp", "./images/products/na1b.webp", "./images/products/na1c.webp"]
    },
    {
        id: 10,
        name: "Yarn Dyed Embroidered Shirt And Dyed Trouser",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Turn heads with the Rust Yarn Dyed Embroidered Suit! This vibrant set showcases an exquisitely embroidered shirt and sleek straight pants in rich, yarn-dyed fabric. Effortlessly stylish, it’s your perfect choice for a bold yet elegant look!\n\nSize And Fit:\nModel height is 5' 6'.\nModel is wearing Small size",
        images: ["./images/products/na2.webp", "./images/products/na2a.webp", "./images/products/na2b.webp", "./images/products/na2c.webp"]
    },
    {
        id: 11,
        name: "Yarn Dyed Embroidered Shirt And Dyed Trouser",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Unleash elegance with the Purple Yarn Dyed Embroidered Suit! This set combines a beautifully embroidered shirt with sleek, straight pants in rich, yarn-dyed fabric. Sophisticated and vibrant, it's your go-to for timeless style!\n\nSize And Fit:\nModel height is 5' 6'.\nModel is wearing Small size",
        images: ["./images/products/na3.webp", "./images/products/na3a.webp", "./images/products/na3b.webp", "./images/products/./images/products/na3c.webp"]
    },
    {
        id: 12,
        name: "Yarn Dyed Embroidered Shirt And Dyed Trouser",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Make a statement with the Mustard Yarn Dyed Embroidered Suit! This stunning set features an intricately embroidered shirt paired with fashionable bell-bottom trousers, all in premium yarn-dyed fabric. Bold, stylish, and effortlessly chic – perfect for standing out!\n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/na4.webp", "./images/products/na4a.webp", "./images/products/na4b.webp", "./images/products/na4c.webp"]
    },
    {
        id: 13,
        name: "Piece Lawn Gold And Lacquer Printed Suit",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Step into a world of grace and sophistication with our Yellow & White Embroidered Pakistani Women’s Dress. Crafted from premium quality fabric, this beautiful ensemble combines tradition with modern style. The delicate embroidery on the shirt and dupatta creates a luxurious yet comfortable look, making it perfect for any festive occasion.\n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/na5.webp", "./images/products/na5a.webp", "./images/products/na5b.webp", "./images/products/na5c.webp"]
    },
    {
        id: 14,
        name: "Chambray Embroidered Shirt",
        price: 2000,
        descriptionHeading: 'Product Details',
        description: "Ready to wear  A sophisticated navy blue kurta with delicate embroidery and subtle motifs. It's flattering V-neckline and tailored fit make it versatile for both day and evening wear. \n\nSize And Fit:\nModel height is 5' 6'.\nModel is wearing Small size",
        images: ["./images/products/na6.webp", "./images/products/na6a.webp", "./images/products/na6b.webp", "./images/products/na6c.webp"]
    },
    {
        id: 15,
        name: "Chambray Embroidered Shirt",
        price: 2000,
        descriptionHeading: 'Product Details',
        description: "Ready to wear This dark green kurta features elaborate embroidery on the neckline and cuffs, offering a sophisticated, elegant look. Perfect for both formal and casual occasions.\n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/na10.webp", "./images/products/na10a.webp", "./images/products/na10b.webp"]
    },
    {
        id: 16,
        name: "Digital Printed Cambric Shirt",
        price: 2000,
        descriptionHeading: 'Product Details',
        description: "Multi-colored digitally printed cambric shirt featuring a unique neckline with lace detailing, straight sleeves with lace and a cutwork hem. \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/na8.webp", "./images/products/na8b.webp", "./images/products/na8a.webp"]
    },

    // --------------------------------------- TROUSERS --------------------------------------------------

    // --------------------------------------- TROUSERS --------------------------------------------------

    // --------------------------------------- TROUSERS --------------------------------------------------


    {
        id: 17,
        name: "Trouser",
        price: 2000,
        descriptionHeading: 'Product Details',
        description: "Basic Trouser With Elasticated Belt.\n\nSize And Fit:\nModel height is 5' 4'.\nRegular fit",
        images: ["./images/products/na18.webp", "./images/products/na18a.webp", "./images/products/na18b.webp"]
    },
    {
        id: 18,
        name: "Trouser",
        price: 2000,
        descriptionHeading: 'Product Details',
        description: "Mid Rise Textured Fabric Brown Trouser with Straight Fit\n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/na19.webp", "./images/products/na19b.webp", "./images/products/na19c.webp"]
    },
    {
        id: 19,
        name: "Basic Wide Leg Trouser ",
        price: 2000,
        descriptionHeading: 'Product Details',
        description: "Basic Wide Leg Trouser With Elasticated Waistband And Drawcord. \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/na20.webp", "./images/products/na20a.webp", "./images/products/na20b.webp", "./images/products/na20c.webp"]
    },
    {
        id: 20,
        name: "High Rise Straight Fit Trouser",
        price:  2000,
        descriptionHeading: 'Product Details',
        description: "High Rise Straight Fit Trouser \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/na21.webp", "./images/products/na21a.webp", "./images/products/na21b.webp", "./images/products/na21c.webp"]
    },
    {
        id: 21,
        name: "High Rise Straight Fit Trouser",
        price: 1500,
        descriptionHeading: 'Product Details',
        description: "High Rise Straight Fit Trouser \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/tr2.webp", "./images/products/tr2a.webp"]
    },
    {
        id: 22,
        name: "High Rise Straight Fit Trouser",
        price: 1500,
        descriptionHeading: 'Product Details',
        description: "High Rise Straight Fit Trouser \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/tr4.webp", "./images/products/tr4a.webp"]
    },
    {
        id: 23,
        name: "Black & Gold Printed Trouser",
        price: 1500,
        descriptionHeading: 'Product Details',
        description: "Beautiful Black trouser with Gold Patches Trouser \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/tr5.webp", "./images/products/tr5a.webp"]
    },
    {
        id: 24,
        name: "Green Leaf Printed Trouser",
        price: 1500,
        descriptionHeading: 'Product Details',
        description: "High Rise Straight Fit Trouser \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/tr6.webp", "./images/products/tr6a.webp"]
    },
    {
        id: 25,
        name: "Printed Flowers Trouser",
        price: "1500",
        descriptionHeading: 'Product Details',
        description: "High Rise Straight Fit Trouser \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/tr7.webp", "./images/products/tr7a.webp"]
    },
    {
        id: 26,
        name: "White Lining Trouser",
        price: 1500,
        descriptionHeading: 'Product Details',
        description: "High Rise Straight Fit Trouser \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/tr8.webp", "./images/products/tr8a.webp"]
    },
    {
        id: 27,
        name: "Plain White Trouser",
        price: 1500,
        descriptionHeading: 'Product Details',
        description: "High Rise Straight Fit Trouser \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/tr9.webp", "./images/products/tr9a.webp"]
    },
    {
        id: 28,
        name: "Plain Skin Trouser",
        price: 1500,
        descriptionHeading: 'Product Details',
        description: "High Rise Straight Fit Trouser \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/tr10.webp", "./images/products/tr10a.webp"]
    },

    // --------------------------------------- FOOTWEAR --------------------------------------------------

    // --------------------------------------- FOOTWEAR --------------------------------------------------

    // --------------------------------------- FOOTWEAR --------------------------------------------------

    {
        id: 29,
        name: "Beige Velvet Chappal",
        price: 2600,
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/footwear/1.webp", "./images/products/footwear/1a.webp", "./images/products/footwear/1b.webp"]
    },
    {
        id: 30,
        name: "Gold Khussa",
        price: 2600,
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. \n\nSize And Fit:\nModel height is 5' 4'.\nModel is wearing Small size",
        images: ["./images/products/footwear/2.webp", "./images/products/footwear/2a.webp", "./images/products/footwear/2b.webp"]
    },
    {
        id: 31,
        name: "Brown Jute Chappal",
        price: "PKR 3,690",
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe.",
        images: ["./images/products/footwear/3.webp", "./images/products/footwear/3a.webp", "./images/products/footwear/3b.webp"]
    },
    {
        id: 32,
        name: "Brown Sandals",
        price: "PKR 2,499",
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. ",
        images: ["./images/products/footwear/4.webp", "./images/products/footwear/4a.webp", "./images/products/footwear/4b.webp"]
    },
    {
        id: 33,
        name: "Maroon Velvet Chappal",
        price: "PKR 3,900",
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. ",
        images: ["./images/products/footwear/5.webp", "./images/products/footwear/5a.webp", "./images/products/footwear/5bb.webp"]
    },
    {
        id: 34,
        name: "Black Velvet Chappal",
        price: 1490,
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. ",
        images: ["./images/products/footwear/6.webp", "./images/products/footwear/6a.webp", "./images/products/footwear/6b.webp"]
    },
    {
        id: 35,
        name: "Navy Blue & Silver khussa",
        price:  2600,
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. ",
        images: ["./images/products/footwear/7.webp", "./images/products/footwear/7a.webp", "./images/products/footwear/7bb.webp"]
    },
    {
        id: 36,
        name: "Green Printed Khussa",
        price:  2600,
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. ",
        images: ["./images/products/footwear/8.webp", "./images/products/footwear/8a.webp", "./images/products/footwear/8b.webp"]
    },
    {
        id: 37,
        name: "Maroon Polyester khussa",
        price: 2600,
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. ",
        images: ["./images/products/footwear/9a.webp", "./images/products/footwear/9.webp", "./images/products/footwear/9b.webp"]
    },
    {
        id: 38,
        name: "Red Velvet Khussa",
        price:  2600,
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. ",
        images: ["./images/products/footwear/10.webp", "./images/products/footwear/10a.webp", "./images/products/footwear/10c.webp"]
    },
    {
        id: 39,
        name: "Off White Raw Silk Chappal",
        price: 4200,
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. ",
        images: ["./images/products/footwear/11.webp", "./images/products/footwear/11a.webp", "./images/products/footwear/11b.webp"]
    },
    {
        id: 40,
        name: "Blue Polyester Chappal",
        price: 3900,
        descriptionHeading: 'Product Details',
        description: "Our sandals combine fashion with functionality, designed to keep your feet comfortable and chic all day long. Perfect for casual outings, work, or special events, these sandals are crafted with care to suit any wardrobe. ",
        images: ["./images/products/footwear/12.webp", "./images/products/footwear/12a.webp", "./images/products/footwear/12b.webp"]
    },

    // --------------------------------------- BAGS --------------------------------------------------

    // --------------------------------------- BAGS --------------------------------------------------

    // --------------------------------------- BAGS --------------------------------------------------


    {
        id: 41,
        name: "Multicolor Tote Bag",
        price:  2890,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag1.webp", "./images/products/bag1a.webp"]
    },
    {
        id: 42,
        name: "Multicolor Velvet Tote Bag",
        price:  2990,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag2.webp", "./images/products/bag2a.webp", "./images/products/bag2b.webp"]
    },
    {
        id: 43,
        name: "Red Canvas Handbag",
        price:  3480,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag3.webp", "./images/products/bag3a.webp", "./images/products/bag3b.webp"]
    },
    {
        id: 44,
        name: "Blue Canvas Handbag",
        price:  3480,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag4.webp", "./images/products/bag4a.webp"]
    },
    {
        id: 45,
        name: "Black Cotton Hangbag",
        price:  3790,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag5.webp", "./images/products/bag5a.webp"]
    },
    {
        id: 46,
        name: "Pink Silk Handbag",
        price: 3280,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag6.webp", "./images/products/bag6a.webp"]
    },
    {
        id: 47,
        name: "Beige Rexine Handbag",
        price:  4190,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag7.webp", "./images/products/bag7a.webp"]
    },
    {
        id: 48,
        name: "Red Rexine Handbag",
        price: 3890,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag8.webp", "./images/products/bag8a.webp", "./images/products/bag8b.webp"]
    },
    {
        id: 49,
        name: "Black Handbag",
        price: 3000,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag9.webp", "./images/products/bag9a.webp"]
    },
    {
        id: 50,
        name: "Maroon Clutch Bag",
        price: 2999,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag10.webp", "./images/products/bag10a.webp", "./images/products/bag10b.webp"]
    },
    {
        id: 51,
        name: "Multicolor Velvet Side Bag",
        price: 3590,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag11.webp", "./images/products/bag11a.webp", "./images/products/bag11b.webp"]
    },
    {
        id: 52,
        name: "Golden Canvas Handbag",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Discover the perfect blend of fashion and utility with our stylish women's handbags. Designed to complement any outfit, these bags are ideal for daily use, work, or special occasions. ",
        images: ["./images/products/bag12.webp", "./images/products/bag12a.webp", "./images/products/bag12b.webp"]
    },

    // --------------------------------------- RINGS --------------------------------------------------

    // --------------------------------------- RINGS --------------------------------------------------

    // --------------------------------------- RINGS --------------------------------------------------


    {
        id: 53,
        name: "Multicolor Ring",
        price: 710,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring1.webp"]
    },
    {
        id: 54,
        name: "Multicolor Ring",
        price: 710,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring2.webp"]
    },
    {
        id: 55,
        name: "Multicolor Ring",
        price: 810,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring3.webp"]
    },
    {
        id: 56,
        name: "Multicolor Ring",
        price: 710,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring4.webp"]
    },
    {
        id: 57,
        name: "Multicolor Ring",
        price: 810,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring5.webp"]
    },
    {
        id: 58,
        name: "Multicolor Ring",
        price: 810,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring6.webp"]
    },
    {
        id: 59,
        name: "Multicolor Ring",
        price: 810,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring7.webp"]
    },
    {
        id: 60,
        name: "Multicolor Ring",
        price: 710,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring8.webp"]
    },
    {
        id: 61,
        name: "Multicolor Ring",
        price: 710,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring9.webp"]
    },
    {
        id: 62,
        name: "Multicolor Ring",
        price: 710,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring10.webp"]
    },
    {
        id: 63,
        name: "Multicolor Ring",
        price: 810,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring11.webp"]
    },
    {
        id: 64,
        name: "Multicolor Ring",
        price: 710,
        descriptionHeading: 'Product Details',
        description: "Discover our exquisite collection of women's rings, designed to add a touch of sophistication to any look. Perfect for daily wear, special occasions, or as a thoughtful gift. ",
        images: ["./images/products/jwellery/ring12.webp"]
    },

    
    // --------------------------------------- EARRINGS --------------------------------------------------

    // --------------------------------------- EARRINGS --------------------------------------------------

    // --------------------------------------- EARRINGS --------------------------------------------------
    
    {
        id: 65,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er1.webp"]
    },
    {
        id: 66,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er9.webp"]
    },
    {
        id: 67,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er2.webp"]
    },
    {
        id: 68,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er3.webp"]
    },
    {
        id: 69,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er4.webp"]
    },
    {
        id: 70,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er5.webp"]
    },
    {
        id: 71,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er6.webp"]
    },
    {
        id: 72,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er7.webp"]
    },
    {
        id: 73,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er8.webp"]
    },
    {
        id: 74,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er10.webp"]
    },
    {
        id: 75,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er11.webp"]
    },
    {
        id: 76,
        name: "Earring",
        price: 490,
        descriptionHeading: 'Product Details',
        description: "These elegant earrings combine timeless craftsmanship with intricate designs, perfect for adding a touch of tradition to any outfit. Featuring vibrant embellishments and delicate patterns, they are ideal for weddings, festivals, or special occasions. Lightweight and versatile, they bring grace and sophistication to every look. ",
        images: ["./images/products/jwellery/er12.webp"]
    },



    // --------------------------------------- NECKLACE --------------------------------------------------

    // --------------------------------------- NECKLACE --------------------------------------------------

    // --------------------------------------- NECKLACE --------------------------------------------------
  

    
    
    {
        id: 77,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck1.webp"]
    },
    {
        id: 78,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck2.webp"]
    },
    {
        id: 79,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck3.webp"]
    },
    {
        id: 80,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck4.webp"]
    },
    {
        id: 81,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck5.webp"]
    },
    {
        id: 82,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck6.webp"]
    },
    {
        id: 83,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck7.webp"]
    },
    {
        id: 84,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck8.webp"]
    },
    {
        id: 85,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck9.webp"]
    },
    {
        id: 86,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck10.webp"]
    },
    {
        id: 87,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck11.webp"]
    },
    {
        id: 88,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/neck12.webp"]
    },
    {
        id: 89,
        name: "Timeless Adorn Necklace",
        price: 1000,
        descriptionHeading: 'Product Details',
        description: "This stunning traditional necklace is a perfect blend of heritage and elegance. With intricate designs, vibrant stones, and a timeless finish, it complements any ethnic attire effortlessly. Ideal for weddings, festivals, or special occasions, this lightweight yet statement piece adds grace and charm to your look. ",
        images: ["./images/products/jwellery/ring12.webp"]
    },

    
    // --------------------------------------- NECKLACE --------------------------------------------------

    // --------------------------------------- NECKLACE --------------------------------------------------

    // --------------------------------------- NECKLACE --------------------------------------------------
  


    {
        id: 90,
        name: "Multicolor Bangles",
        price: 350,
        descriptionHeading: 'Product Details',
        description: "Add a touch of tradition and elegance to your look with these intricately designed bangles. Crafted with fine details and adorned with vibrant colors or shimmering embellishments, they are perfect for weddings, festivals, and special occasions. These lightweight and graceful bangles beautifully complement any ethnic attire, enhancing your style with timeless charm.",
        images: ["./images/products/jwellery/bang1.webp"]
    },
    {
        id: 91,
        name: "Multicolor Bangles",
        price: 350,
        descriptionHeading: 'Product Details',
        description: "Add a touch of tradition and elegance to your look with these intricately designed bangles. Crafted with fine details and adorned with vibrant colors or shimmering embellishments, they are perfect for weddings, festivals, and special occasions. These lightweight and graceful bangles beautifully complement any ethnic attire, enhancing your style with timeless charm. ",
        images: ["./images/products/jwellery/bang2.webp"]
    },
    {
        id: 92,
        name: "Multicolor Bangles",
        price: 350,
        descriptionHeading: 'Product Details',
        description: "Add a touch of tradition and elegance to your look with these intricately designed bangles. Crafted with fine details and adorned with vibrant colors or shimmering embellishments, they are perfect for weddings, festivals, and special occasions. These lightweight and graceful bangles beautifully complement any ethnic attire, enhancing your style with timeless charm. ",
        images: ["./images/products/jwellery/bang3.webp"]
    },
    {
        id: 93,
        name: "Multicolor Bangles",
        price: 350,
        descriptionHeading: 'Product Details',
        description: "Add a touch of tradition and elegance to your look with these intricately designed bangles. Crafted with fine details and adorned with vibrant colors or shimmering embellishments, they are perfect for weddings, festivals, and special occasions. These lightweight and graceful bangles beautifully complement any ethnic attire, enhancing your style with timeless charm. ",
        images: ["./images/products/jwellery/bang4.webp"]
    },
    {
        id: 94,
        name: "Multicolor Bangles",
        price: 350,
        descriptionHeading: 'Product Details',
        description: "Add a touch of tradition and elegance to your look with these intricately designed bangles. Crafted with fine details and adorned with vibrant colors or shimmering embellishments, they are perfect for weddings, festivals, and special occasions. These lightweight and graceful bangles beautifully complement any ethnic attire, enhancing your style with timeless charm. ",
        images: ["./images/products/jwellery/bang5.webp"]
    },
    {
        id: 95,
        name: "Multicolor Bangles",
        price: 350,
        descriptionHeading: 'Product Details',
        description: "Add a touch of tradition and elegance to your look with these intricately designed bangles. Crafted with fine details and adorned with vibrant colors or shimmering embellishments, they are perfect for weddings, festivals, and special occasions. These lightweight and graceful bangles beautifully complement any ethnic attire, enhancing your style with timeless charm. ",
        images: ["./images/products/jwellery/bang6.webp"]
    },
    {
        id: 96,
        name: "Multicolor Bangles",
        price: 350,
        descriptionHeading: 'Product Details',
        description: "Add a touch of tradition and elegance to your look with these intricately designed bangles. Crafted with fine details and adorned with vibrant colors or shimmering embellishments, they are perfect for weddings, festivals, and special occasions. These lightweight and graceful bangles beautifully complement any ethnic attire, enhancing your style with timeless charm. ",
        images: ["./images/products/jwellery/bang7.webp"]
    },
    {
        id: 97,
        name: "Multicolor Bangles",
        price: 350,
        descriptionHeading: 'Product Details',
        description: "Add a touch of tradition and elegance to your look with these intricately designed bangles. Crafted with fine details and adorned with vibrant colors or shimmering embellishments, they are perfect for weddings, festivals, and special occasions. These lightweight and graceful bangles beautifully complement any ethnic attire, enhancing your style with timeless charm. ",
        images: ["./images/products/jwellery/bang8.webp"]
    },

    
    // --------------------------------------- perfumes --------------------------------------------------

    // --------------------------------------- perfumes --------------------------------------------------

    // ---

    {
        id: 98,
        name: "Epic I Perfume",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Immerse yourself in the enchanting aromas of traditional women's perfumes. Inspired by timeless scents, these fragrances blend rich florals, warm spices, and exotic woods to create a captivating aura. Perfect for special occasions or everyday wear, these perfumes evoke elegance, grace, and a touch of heritage in every spritz. ",
        images: ["./images/products/fragrence/1a.webp", "./images/products/fragrence/1.webp"]
    },
    {
        id: 99,
        name: "Epic II Perfume",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Immerse yourself in the enchanting aromas of traditional women's perfumes. Inspired by timeless scents, these fragrances blend rich florals, warm spices, and exotic woods to create a captivating aura. Perfect for special occasions or everyday wear, these perfumes evoke elegance, grace, and a touch of heritage in every spritz. ",
        images: ["./images/products/fragrence/2a.webp", "./images/products/fragrence/2.webp"]   
    },
    {
        id: 100,
        name: "Epic III Perfume",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Immerse yourself in the enchanting aromas of traditional women's perfumes. Inspired by timeless scents, these fragrances blend rich florals, warm spices, and exotic woods to create a captivating aura. Perfect for special occasions or everyday wear, these perfumes evoke elegance, grace, and a touch of heritage in every spritz. ",
        images: ["./images/products/fragrence/3a.webp", "./images/products/fragrence/3.webp"]
    },
    {
        id: 101,
        name: "Epic IV Perfume",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Immerse yourself in the enchanting aromas of traditional women's perfumes. Inspired by timeless scents, these fragrances blend rich florals, warm spices, and exotic woods to create a captivating aura. Perfect for special occasions or everyday wear, these perfumes evoke elegance, grace, and a touch of heritage in every spritz. ",
        images: ["./images/products/fragrence/4a.webp", "./images/products/fragrence/4.webp"]  
    },
    {
        id: 102,
        name: "Epic V Perfume",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Immerse yourself in the enchanting aromas of traditional women's perfumes. Inspired by timeless scents, these fragrances blend rich florals, warm spices, and exotic woods to create a captivating aura. Perfect for special occasions or everyday wear, these perfumes evoke elegance, grace, and a touch of heritage in every spritz. ",
        images: ["./images/products/fragrence/5a.webp", "./images/products/fragrence/5.webp"]  
    },
    {
        id: 103,
        name: "Epic VI Perfume",
        price: 3500,
        descriptionHeading: 'Product Details',
        description: "Immerse yourself in the enchanting aromas of traditional women's perfumes. Inspired by timeless scents, these fragrances blend rich florals, warm spices, and exotic woods to create a captivating aura. Perfect for special occasions or everyday wear, these perfumes evoke elegance, grace, and a touch of heritage in every spritz. ",
        images: ["./images/products/fragrence/6a.webp", "./images/products/fragrence/6.webp"]  
    },
    {
        id: 104,
        name: "Mystic Perfume",
        price: 3000,
        descriptionHeading: 'Product Details',
        description: "Immerse yourself in the enchanting aromas of traditional women's perfumes. Inspired by timeless scents, these fragrances blend rich florals, warm spices, and exotic woods to create a captivating aura. Perfect for special occasions or everyday wear, these perfumes evoke elegance, grace, and a touch of heritage in every spritz. ",
        images: ["./images/products/fragrence/7a.webp", "./images/products/fragrence/7.webp"] 
    },
    {
        id: 105,
        name: "Liquid Gold Perfume",
        price: 4000,
        descriptionHeading: 'Product Details',
        description: "Immerse yourself in the enchanting aromas of traditional women's perfumes. Inspired by timeless scents, these fragrances blend rich florals, warm spices, and exotic woods to create a captivating aura. Perfect for special occasions or everyday wear, these perfumes evoke elegance, grace, and a touch of heritage in every spritz. ",
        images: ["./images/products/fragrence/8a.webp", "./images/products/fragrence/8.webp"]  
    },

    // ---------------------------------- UPCOMING ------------------------------------
    // ---------------------------------- UPCOMING ------------------------------------
    // ---------------------------------- UPCOMING ------------------------------------

    
    {
        id: 106,
        name: "Black Leather Jacket",
        price: 4000,
        descriptionHeading: 'Product Details',
        description: "Elevate your wardrobe with our collection of stylish women's jackets. From cozy and casual to sleek and sophisticated, each jacket is crafted to offer comfort, warmth, and effortless style. Perfect for layering over any outfit, these jackets are designed with attention to detail, featuring quality materials and versatile cuts that complement every season. Whether you're braving the cold or adding a chic finishing touch, our jackets are the perfect blend of fashion and function. ",
        images: ["./images/products/winter collection/1.webp", "./images/products/winter collection/1a.webp"]  
    },
    {
        id: 107,
        name: "White Leather Jacket",
        price: 4000,
        descriptionHeading: 'Product Details',
        description: "Elevate your wardrobe with our collection of stylish women's jackets. From cozy and casual to sleek and sophisticated, each jacket is crafted to offer comfort, warmth, and effortless style. Perfect for layering over any outfit, these jackets are designed with attention to detail, featuring quality materials and versatile cuts that complement every season. Whether you're braving the cold or adding a chic finishing touch, our jackets are the perfect blend of fashion and function.",
        images: ["./images/products/winter collection/2.webp", "./images/products/winter collection/2b.webp"]  
    },
    {
        id: 108,
        name: "Black Parachute Coat",
        price: 3790,
        descriptionHeading: 'Product Details',
        description: "Elevate your wardrobe with our collection of stylish women's jackets. From cozy and casual to sleek and sophisticated, each jacket is crafted to offer comfort, warmth, and effortless style. Perfect for layering over any outfit, these jackets are designed with attention to detail, featuring quality materials and versatile cuts that complement every season. Whether you're braving the cold or adding a chic finishing touch, our jackets are the perfect blend of fashion and function. ",
        images: ["./images/products/winter collection/3.webp", "./images/products/winter collection/3a.webp"]  
    },
    {
        id: 109,
        name: "Printed Long Coat",
        price: 5000,
        descriptionHeading: 'Product Details',
        description: "Embrace elegance and warmth with our collection of women's long coats. Designed to provide both comfort and style, these coats feature luxurious fabrics, tailored fits, and timeless silhouettes. Perfect for colder weather, they offer full coverage while enhancing your look with sophistication. Whether paired with casual or formal attire, our long coats are the ideal choice for staying stylish and cozy all season long.",
        images: ["./images/products/winter collection/4.webp", "./images/products/winter collection/4a.webp"]  
    },
    {
        id: 110,
        name: "Maroon Long Coat",
        price: 5000,
        descriptionHeading: 'Product Details',
        description: "Embrace elegance and warmth with our collection of women's long coats. Designed to provide both comfort and style, these coats feature luxurious fabrics, tailored fits, and timeless silhouettes. Perfect for colder weather, they offer full coverage while enhancing your look with sophistication. Whether paired with casual or formal attire, our long coats are the ideal choice for staying stylish and cozy all season long. ",
        images: ["./images/products/winter collection/5.webp", "./images/products/winter collection/5a.webp"]  
    },
    {
        id: 111,
        name: "White Sweater",
        price: 2700,
        descriptionHeading: 'Product Details',
        description: "Stay cozy and chic with our collection of women's sweaters. Crafted from soft, high-quality fabrics, these sweaters offer both warmth and style for every occasion. From casual outings to layering over your favorite outfits, each piece is designed with comfort and fashion in mind. Available in a variety of styles, including classic knits and modern designs, our sweaters are perfect for adding a touch of warmth and elegance to your wardrobe. ",
        images: ["./images/products/winter collection/6.webp", "./images/products/winter collection/6a.webp"]  
    },
    {
        id: 112,
        name: "Black Sweater",
        price: 2700,
        descriptionHeading: 'Product Details',
        description: "Stay cozy and chic with our collection of women's sweaters. Crafted from soft, high-quality fabrics, these sweaters offer both warmth and style for every occasion. From casual outings to layering over your favorite outfits, each piece is designed with comfort and fashion in mind. Available in a variety of styles, including classic knits and modern designs, our sweaters are perfect for adding a touch of warmth and elegance to your wardrobe. ",
        images: ["./images/products/winter collection/11.webp", "./images/products/winter collection/11a.webp"]  
    },
    {
        id: 113,
        name: "4 Tone Long Coat",
        price: 5000,
        descriptionHeading: 'Product Details',
        description: "Embrace elegance and warmth with our collection of women's long coats. Designed to provide both comfort and style, these coats feature luxurious fabrics, tailored fits, and timeless silhouettes. Perfect for colder weather, they offer full coverage while enhancing your look with sophistication. Whether paired with casual or formal attire, our long coats are the ideal choice for staying stylish and cozy all season long. ",
        images: ["./images/products/winter collection/12.webp", "./images/products/winter collection/12a.webp"]  
    },
    {
        id: 114,
        name: "Shawl",
        price: 3000,
        descriptionHeading: 'Product Details',
        description: "Wrap yourself in warmth and elegance with our collection of women's shawls. Made from soft, luxurious fabrics, these shawls add a sophisticated layer to any outfit. Whether draped over your shoulders for a cozy evening or worn as a statement piece at special events, they offer both comfort and style. Available in various colors and patterns, our shawls are the perfect accessory to elevate your look and keep you stylishly warm.",
        images: ["./images/products/winter collection/9.webp", "./images/products/winter collection/9a.webp"]  
    },
    {
        id: 115,
        name: "Shawl",
        price: 3000,
        descriptionHeading: 'Product Details',
        description: "Wrap yourself in warmth and elegance with our collection of women's shawls. Made from soft, luxurious fabrics, these shawls add a sophisticated layer to any outfit. Whether draped over your shoulders for a cozy evening or worn as a statement piece at special events, they offer both comfort and style. Available in various colors and patterns, our shawls are the perfect accessory to elevate your look and keep you stylishly warm. ",
        images: ["./images/products/winter collection/10.webp", "./images/products/winter collection/10a.webp"]  
    },
    {
        id: 116,
        name: "Shawl",
        price: 3000,
        descriptionHeading: 'Product Details',
        description: "Wrap yourself in warmth and elegance with our collection of women's shawls. Made from soft, luxurious fabrics, these shawls add a sophisticated layer to any outfit. Whether draped over your shoulders for a cozy evening or worn as a statement piece at special events, they offer both comfort and style. Available in various colors and patterns, our shawls are the perfect accessory to elevate your look and keep you stylishly warm. ",
        images: ["./images/products/winter collection/7.webp", "./images/products/winter collection/7a.webp"]  
    },
    {
        id: 117,
        name: "Shawl",
        price: 3000,
        descriptionHeading: 'Product Details',
        description: "Wrap yourself in warmth and elegance with our collection of women's shawls. Made from soft, luxurious fabrics, these shawls add a sophisticated layer to any outfit. Whether draped over your shoulders for a cozy evening or worn as a statement piece at special events, they offer both comfort and style. Available in various colors and patterns, our shawls are the perfect accessory to elevate your look and keep you stylishly warm.",
        images: ["./images/products/winter collection/8.webp", "./images/products/winter collection/8a.webp"]  
    },




];

// Get product ID from the URL
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get('id')); // Get product ID from query string

// Find the product by ID
const product = products.find(p => p.id === productId);

if (product) {
    // Update product details
    document.getElementById('productName').innerText = product.name;
    document.getElementById('productPrice').innerText = `Price: PKR ${product.price}`;
    document.getElementById('productDescription').innerText = product.description;

    // Set the main image to the first image
    document.getElementById('mainImage').src = product.images[0];

    // Dynamically generate thumbnails
    const thumbnailsContainer = document.getElementById('thumbnails');
    thumbnailsContainer.innerHTML = ""; // Clear any existing thumbnails

    product.images.forEach((image, index) => {
        const thumbnail = document.createElement('img');
        thumbnail.src = image;
        thumbnail.alt = `Thumbnail ${index + 1}`;
        thumbnail.classList.add('thumbnail');
        thumbnail.onclick = () => changeImage(image); // Change main image on click
        thumbnailsContainer.appendChild(thumbnail);
    });

    // Add to Cart functionality
    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
        addToCart(product);
    });
} else {
    console.error("Product not found!");
}

// Function to change the main image
function changeImage(imageUrl) {
    document.getElementById('mainImage').src = imageUrl;
}


// Function to add product to cart (with size and quantity)
function addToCart(product) {
    const size = document.getElementById('size').value; // Get selected size
    const quantity = parseInt(document.getElementById('quantity').value); // Get selected quantity

    // Validate quantity
    if (quantity < 1 || isNaN(quantity)) {
        alert("Please select a valid quantity.");
        return;
    }

    // Add to cart with size, quantity, and image
    const cart = JSON.parse(localStorage.getItem('cart')) || []; // Retrieve the cart from Local Storage
    const existingProduct = cart.find(item => item.id === product.id && item.size === size);

    if (existingProduct) {
        existingProduct.quantity += quantity; // Increment quantity if product already exists in the cart
    } else {
        // Add new product to cart with the image URL
        cart.push({ 
            ...product, 
            quantity, 
            size, 
            image: product.images[0] // Use the first image from the array of images
        });
    }

    // Save updated cart to Local Storage
    localStorage.setItem('cart', JSON.stringify(cart)); 
    alert(`${product.name} (Size: ${size}, Quantity: ${quantity}) has been added to your cart!`);
}

// sliding bar functionality

const bar = document.getElementById('bar');
const mobileNav = document.getElementById('mobile-nav');

// Toggle mobile navigation
bar.addEventListener('click', () => {
    const isOpen = mobileNav.style.right === "0px";
    mobileNav.style.right = isOpen ? "-100%" : "0px";
});
