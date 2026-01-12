export const restaurantInfo = {
  name: "Hot Yummy Pizza Bite",
  tagline: "Delicious Pizza & More",
  description: "Fresh ingredients, authentic flavors, and unbeatable taste in every bite"
};

export const menuCategories = [
  {
    id: 1,
    name: "VEG SINGLE",
    image: "https://img.freepik.com/free-photo/top-view-pizza-with-chopped-vegetables-mushrooms-sausages_140725-12434.jpg",
    items: [
      {
        id: 1,
        name: "Onion Pizza",
        description: "Fresh onions with cheese and tomato base",
        prices: { regular: 70, medium: 100, large: 150 }
      },
      {
        id: 2,
        name: "Capsicum Pizza",
        description: "Bell peppers with cheese and herbs",
        prices: { regular: 70, medium: 100, large: 150 }
      },
      {
        id: 3,
        name: "Corn Pizza",
        description: "Sweet corn kernels with cheese",
        prices: { regular: 70, medium: 100, large: 150 }
      },
      {
        id: 4,
        name: "Tomato Pizza",
        description: "Fresh tomatoes with Italian herbs",
        prices: { regular: 70, medium: 100, large: 150 }
      }
    ]
  },
  {
    id: 2,
    name: "VEG DOUBLE",
    image: "./assets/Images/double-pizza.png",
    items: [
      {
        id: 5,
        name: "Onion + Capsicum",
        description: "Perfect combination of onions and bell peppers",
        prices: { regular: 90, medium: 150, large: 200 }
      },
      {
        id: 6,
        name: "Capsicum + Corn",
        description: "Bell peppers with sweet corn",
        prices: { regular: 90, medium: 150, large: 200 }
      },
      {
        id: 7,
        name: "Corn + Onion",
        description: "Sweet corn with fresh onions",
        prices: { regular: 90, medium: 150, large: 200 }
      },
      {
        id: 8,
        name: "Capsicum Paneer",
        description: "Bell peppers with cottage cheese cubes",
        prices: { regular: 100, medium: 170, large: 240 }
      },
      {
        id: 9,
        name: "Corn + Paneer",
        description: "Sweet corn with cottage cheese",
        prices: { regular: 100, medium: 170, large: 240 }
      },
      {
        id: 10,
        name: "Onion + Paneer",
        description: "Fresh onions with cottage cheese",
        prices: { regular: 100, medium: 170, large: 240 }
      }
    ]
  },
  {
    id: 3,
    name: "NEWLY LAUNCH",
    image: "https://img.freepik.com/free-photo/large-mixed-pizza-with-meat_140725-1274.jpg?t=st=1768192851~exp=1768196451~hmac=2cef6e47a459507fdbbd0f87845a713810df63eba52acd8d1ff4b842002887c5&w=2000",
    items: [
      {
        id: 11,
        name: "Cheese Onion Pizza",
        description: "Extra cheese with caramelized onions",
        prices: { regular: 100, medium: 200, large: 300 }
      },
      {
        id: 12,
        name: "Cheese Capsicum Pizza",
        description: "Double cheese with bell peppers",
        prices: { regular: 100, medium: 200, large: 300 }
      },
      {
        id: 13,
        name: "Marguerite Pizza",
        description: "Classic Italian with tomato, mozzarella, and basil",
        prices: { regular: 100, medium: 200, large: 300 }
      },
      {
        id: 14,
        name: "Cheese Corn",
        description: "Sweet corn with extra cheese",
        prices: { regular: 100, medium: 200, large: 300 }
      },
      {
        id: 15,
        name: "Double Cheese Pizza",
        description: "Loaded with mozzarella and cheddar cheese",
        prices: { regular: 150, medium: 220, large: 310 }
      },
      {
        id: 16,
        name: "Farm House Pizza",
        description: "Mixed vegetables with herbs and cheese",
        prices: { regular: 150, medium: 220, large: 310 }
      },
      {
        id: 17,
        name: "Delight Pizza",
        description: "Chef's special with premium toppings",
        prices: { regular: 150, medium: 220, large: 310 }
      },
      {
        id: 18,
        name: "Cheese Mushroom",
        description: "Fresh mushrooms with melted cheese",
        prices: { regular: 150, medium: 220, large: 310 }
      }
    ]
  },
  {
    id: 4,
    name: "MEXICAN PIZZA",
    image: "https://img.freepik.com/free-photo/mix-pizza-with-tomato-slices-mushroom-olive_140725-185.jpg?t=st=1768192962~exp=1768196562~hmac=ec1e6b0473b1e33fef49889275d6ee004eecc11529b49634412e8499c7db51c7&w=2000",
    items: [
      {
        id: 19,
        name: "Mexican Pizza",
        description: "Capsicum, corn, jalapeño olives with spicy sauce",
        prices: { regular: 190, medium: 250, large: 350 }
      },
      {
        id: 20,
        name: "Spicy Paneer Pizza",
        description: "Capsicum, red paprika, paneer with spicy marinade",
        prices: { regular: 190, medium: 250, large: 350 }
      },
      {
        id: 21,
        name: "Veg Deluxe",
        description: "Onion, capsicum, mushroom, corn, paneer",
        prices: { regular: 190, medium: 250, large: 350 }
      },
      {
        id: 22,
        name: "Veg Heaven",
        description: "Onion, tomato, jalapeño olives with herbs",
        prices: { regular: 190, medium: 250, large: 350 }
      },
      {
        id: 23,
        name: "Tandoori Pizza",
        description: "Capsicum, onion, corn, mushroom, paneer with tandoori sauce",
        prices: { regular: 190, medium: 250, large: 350 }
      }
    ]
  },
  {
    id: 5,
    name: "KULHAD PIZZA",
    image: "https://i.pinimg.com/736x/79/31/e8/7931e81d02df8b5e8788c20ddd20793f.jpg",
    items: [
      {
        id: 24,
        name: "Veg Kulhad Pizza",
        description: "Traditional clay pot pizza with vegetables",
        price: 80
      },
      {
        id: 25,
        name: "Cheese Paneer Kulhad Pizza",
        description: "Clay pot pizza with cheese and paneer",
        price: 100
      }
    ]
  },
  {
    id: 6,
    name: "SANDWICHES",
    image: "./assets/Images/sandwich.png",
    items: [
      {
        id: 26,
        name: "Grilled Sandwich",
        description: "Toasted bread with vegetables and cheese",
        price: 70
      },
      {
        id: 27,
        name: "Cheesy Paneer Sandwich",
        description: "Grilled sandwich with paneer and cheese",
        price: 80
      },
      {
        id: 28,
        name: "Paneer Tikka Sandwich",
        description: "Spiced paneer tikka in grilled bread",
        price: 90
      },
      {
        id: 29,
        name: "Pasta Sandwich",
        description: "Unique pasta filling in toasted bread",
        price: 90
      },
      {
        id: 30,
        name: "Pizza Sandwich",
        description: "Pizza flavors in sandwich form",
        price: 100
      }
    ]
  },
  {
    id: 7,
    name: "BURGERS",
    image: "https://img.freepik.com/free-photo/big-sandwich-hamburger-burger-with-beef-red-onion-tomato-fried-bacon_2829-5398.jpg?t=st=1768195043~exp=1768198643~hmac=967a8982ca02ec50c36900a858834e878f2074ec30c689c73eb5339a4a20f8f1&w=2000",
    items: [
      {
        id: 31,
        name: "Macaroni Burger",
        description: "Crispy macaroni patty with fresh vegetables",
        price: 30
      },
      {
        id: 32,
        name: "Noodles Burger",
        description: "Noodles patty with special sauce",
        price: 30
      },
      {
        id: 33,
        name: "Double Decker Burger",
        description: "Two-layer burger with double patty",
        price: 40
      },
      {
        id: 34,
        name: "Double Tikki Burger",
        description: "Double potato tikki with vegetables",
        price: 40
      },
      {
        id: 35,
        name: "Cheese Macaroni Burger",
        description: "Macaroni patty with melted cheese",
        price: 50
      },
      {
        id: 36,
        name: "Cheese Noodles Burger",
        description: "Noodles patty with cheese and sauce",
        price: 50
      },
      {
        id: 37,
        name: "Paneer Zinger Burger",
        description: "Spicy paneer patty with zinger sauce",
        price: 70
      },
      {
        id: 38,
        name: "Mushroom Burger",
        description: "Grilled mushroom with herbs and cheese",
        price: 70
      }
    ]
  },
  {
    id: 8,
    name: "PASTA",
    image: "https://img.freepik.com/free-photo/top-view-delicious-pasta-arrangement_23-2150690747.jpg?t=st=1768193909~exp=1768197509~hmac=fec9fc3c590743dd6d2a26bdad2421a8e6a816433889c0f6aeb69d40263e2be7&w=2000",
    items: [
      {
        id: 39,
        name: "Red Sauce Pasta",
        description: "Penne pasta in tangy tomato sauce",
        price: 70
      },
      {
        id: 40,
        name: "White Sauce Pasta",
        description: "Creamy white sauce with herbs",
        price: 80
      },
      {
        id: 41,
        name: "Cheese Cream Pasta",
        description: "Rich cheese cream sauce pasta",
        price: 90
      },
      {
        id: 42,
        name: "Mix Sauce Pasta",
        description: "Combination of red and white sauce",
        price: 100
      }
    ]
  },
  {
    id: 9,
    name: "NOODLES",
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600&h=600&fit=crop",
    items: [
      {
        id: 43,
        name: "Veg Noodles",
        description: "Stir-fried vegetables with noodles",
        portionPrices: { half: 40, full: 60 }
      },
      {
        id: 44,
        name: "Hakka Noodles",
        description: "Indo-Chinese style hakka noodles",
        portionPrices: { half: 50, full: 90 }
      }
    ]
  },
  {
    id: 10,
    name: "SNACKS",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=600&fit=crop",
    items: [
      {
        id: 47,
        name: "Spring Roll",
        description: "Crispy vegetable spring rolls",
        price: 50
      },
      {
        id: 48,
        name: "Veg Kurkure Spring Roll",
        description: "Crunchy kurkure coated spring roll",
        price: 60
      },
      {
        id: 49,
        name: "French Fries",
        description: "Golden crispy potato fries",
        price: 70
      },
      {
        id: 50,
        name: "Peri Peri French Fries",
        description: "Spicy peri peri seasoned fries",
        price: 80
      }
    ]
  },
  {
    id: 11,
    name: "WRAPS",
    image: "./assets/Images/wrap.png",
    items: [
      {
        id: 51,
        name: "Veg Wrap",
        description: "Fresh vegetables wrapped in soft tortilla",
        price: 50
      },
      {
        id: 52,
        name: "Aloo Tikki Wrap",
        description: "Spiced potato tikki in wrap",
        price: 60
      },
      {
        id: 53,
        name: "Cheese Paneer Wrap",
        description: "Paneer and cheese in soft wrap",
        price: 70
      },
      {
        id: 54,
        name: "Paneer Tikka Wrap",
        description: "Marinated paneer tikka wrap",
        price: 80
      }
    ]
  },
  {
    id: 12,
    name: "MOMOS",
    image: "https://img.freepik.com/free-photo/traditional-georgian-khinkali-top-view_140725-403.jpg",
    items: [
      {
        id: 55,
        name: "Steam Momo",
        description: "Steamed vegetable dumplings",
        piecePrices: { small: { pieces: 10, price: 50 }, large: { pieces: 15, price: 70 } }
      },
      {
        id: 56,
        name: "Kurkure Momo",
        description: "Crispy kurkure coated momos",
        piecePrices: { small: { pieces: 10, price: 50 }, large: { pieces: 15, price: 80 } }
      }
    ]
  },
  {
    id: 13,
    name: "COMBOS",
    image: "https://img.freepik.com/free-photo/side-view-pizza-with-chicken-mushrooms-served-with-sauce-vegetables-salad-wooden-plate_140725-12017.jpg?t=st=1768194743~exp=1768198343~hmac=6644feb1fed8180ee38ee778e8beed3bb3b94bf43ca810857e4baf40b3421d26&w=2000",
    items: [
      {
        id: 59,
        name: "Pizza + Burger + Cold Drink",
        description: "Complete meal combo with pizza, burger and beverage - Choose any One @ Rs.110/-",
        price: 110
      },
      {
        id: 60,
        name: "Momos + Spring Roll + Cold Drink",
        description: "Snack combo with momos, spring roll and drink - Choose any One @ Rs.110/-",
        price: 110
      },
      {
        id: 61,
        name: "French Fries + Sandwich + Cold Drink",
        description: "Combo meal with fries, sandwich and beverage - Choose any One @ Rs.110/-",
        price: 110
      }
    ]
  }
];
