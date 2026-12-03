import customCookies from "@/assets/cookie-assortment-antonio.png";
import cupcakes from "@/assets/cupcakes.jpg";
import cheesecakeCupcakes from "@/assets/cheesecake-cupcakes.jpg";
import cake from "@/assets/custom-cake-antonio.png";
import cheesecake from "@/assets/cheesecake.jpg";
import macarons from "@/assets/macarons.jpg";
import pies from "@/assets/pies.jpg";
import fruitTart from "@/assets/my-fruit-tart.jpg";
import bananaBread from "@/assets/banana-bread.jpg";
import brownies from "@/assets/brownies.jpg";

export type Product = {
  id: string;
  name: string;
  category:
    | "Custom Cookies"
    | "Cupcakes"
    | "Cheesecake Cupcakes"
    | "Cakes"
    | "Cheesecakes"
    | "Macarons"
    | "Pies"
    | "Fruit Tart"
    | "Banana Bread"
    | "Brownies";
  description: string;
  price: string;
  image: string;
  tag?: string;
};

export const products: Product[] = [
  {
    id: "custom-cookies",
    name: "Custom Cookies",
    category: "Custom Cookies",
    description:
      "Build-your-own half-dozen of our signature stuffed cookies — chocolate chip, s'mores, Biscoff caramel, cookies 'n' cream, and rotating specials. Mix and match any flavors you'd like.",
    price: "starting at $18 / half-dozen",
    image: customCookies,
    tag: "Best seller",
  },
  {
    id: "cupcakes",
    name: "Buttercream Cupcakes",
    category: "Cupcakes",
    description:
      "Tender cupcakes topped with silky Swiss-meringue buttercream. Choose from vanilla, chocolate, red velvet, lemon, funfetti, strawberry, and seasonal flavors.",
    price: "from $18",
    image: cupcakes,
  },
  {
    id: "cheesecake-cupcakes",
    name: "Cheesecake Cupcakes",
    category: "Cheesecake Cupcakes",
    description:
      "Creamy mini cheesecakes on a graham crust with a variety of toppings — fresh strawberry, blueberry, salted caramel, chocolate drizzle, Oreo, and more.",
    price: "starting at $24",
    image: cheesecakeCupcakes,
    tag: "New",
  },
  {
    id: "cakes",
    name: "Custom Cakes",
    category: "Cakes",
    description:
      "Layered celebration cakes made to order. Choose your flavor, filling, and finish — from classic vanilla and chocolate ganache to red velvet, carrot, and beyond. Minimum 8\".",
    price: "from $35",
    image: cake,
  },
  {
    id: "cheesecakes",
    name: "Cheesecakes",
    category: "Cheesecakes",
    description:
      "Rich, creamy New York-style cheesecakes on a golden graham-cracker crust, with seasonal fruit, caramel, or chocolate toppings. Minimum 8\".",
    price: "from $45",
    image: cheesecake,
  },
  {
    id: "macarons",
    name: "Assorted Macarons",
    category: "Macarons",
    description:
      "Hand-piped French almond meringue shells with buttercream and ganache fillings — an assorted mix in every dozen.",
    price: "from $18 / dozen",
    image: macarons,
  },
  {
    id: "pies",
    name: "Homemade Pies",
    category: "Pies",
    description:
      "Classic from-scratch pies with buttery flaky crusts. Choose blueberry, pecan, or apple.",
    price: "$25",
    image: pies,
  },
  {
    id: "fruit-tart",
    name: "Fresh Fruit Tart",
    category: "Fruit Tart",
    description:
      "Buttery shortbread crust filled with vanilla pastry cream and topped with a colorful arrangement of glazed seasonal fruit.",
    price: "$35",
    image: fruitTart,
  },
  {
    id: "banana-bread",
    name: "Chocolate Chip Banana Bread",
    category: "Banana Bread",
    description:
      "Moist, ripe-banana loaf studded with melty chocolate chips — baked fresh and sold whole.",
    price: "$13.50",
    image: bananaBread,
  },
  {
    id: "brownies",
    name: "Fudgy Brownies",
    category: "Brownies",
    description:
      "Deep, fudgy chocolate brownies with crackly tops and gooey centers. Sold by the tray.",
    price: "$23",
    image: brownies,
  },
];

export const categories = [
  "Custom Cookies",
  "Cupcakes",
  "Cheesecake Cupcakes",
  "Cakes",
  "Cheesecakes",
  "Macarons",
  "Pies",
  "Fruit Tart",
  "Banana Bread",
  "Brownies",
] as const;
