/* ============================================================
   TIPIDOO MENU DATA  (edit this file to change brands, menus, prices)
   IMPORTANT: Item names are from general knowledge and the PRICES ARE ESTIMATES.
   Verify every price against the brand's current menu before showing it to anyone.
   Item format: [category, "Item name", price in pesos, pieces, "what is included"]
   - pieces: number of pieces (use 1 if not applicable)
   - included: words separated by spaces, e.g. "rice gravy" or "fries drink" (or "")
   Logos: put PNG files in assets/brands/ using the file names below.
   ============================================================ */
const B={
 j:{n:"Jollibee",c:"#e0242b",f:"jollibee.png",i:"J"},
 m:{n:"McDonald’s",c:"#e8a800",f:"mcdonalds.png",i:"M"},
 c:{n:"24 Chicken",c:"#f06a1c",f:"24chicken.png",i:"24"},
 k:{n:"Chowking",c:"#b22a2a",f:"chowking.png",i:"CK"},
 f:{n:"KFC",c:"#8d1b2c",f:"kfc.png",i:"K"},
 i:{n:"Mang Inasal",c:"#3a8a2e",f:"manginasal.png",i:"MI"}};
const CATS=[["Chicken","🍗"],["Burgers","🍔"],["Rice Meals","🍚"],["Noodles & Pasta","🍜"],["Sides","🍟"],["Drinks","🥤"],["Desserts","🍨"],["Bundles","🎁"]];
const MENU={
 j:[
  ["Chicken","Chickenjoy, 1 pc",62,1,"gravy"],["Chicken","Chickenjoy, 2 pcs",119,2,"gravy"],["Chicken","Spicy Chickenjoy, 1 pc",66,1,"gravy"],
  ["Burgers","Yumburger",49,1,""],["Burgers","Cheesy Yumburger",65,1,""],["Burgers","Champ Burger",125,1,""],
  ["Rice Meals","Chickenjoy Solo with Rice, 1 pc",76,1,"rice gravy"],["Rice Meals","Burger Steak with Rice",64,1,"rice gravy"],
  ["Noodles & Pasta","Jolly Spaghetti, solo",60,1,""],["Noodles & Pasta","Palabok Fiesta, solo",90,1,""],
  ["Sides","Crispy Fries, regular",55,1,""],["Sides","Crispy Fries, large",75,1,""],
  ["Drinks","Coke Float",55,1,""],["Drinks","Iced Tea, regular",39,1,""],
  ["Desserts","Peach Mango Pie",45,1,""],["Desserts","Chocolate Sundae",39,1,""],
  ["Bundles","Chickenjoy Bucket, 4 pcs",338,4,"gravy"],["Bundles","Chickenjoy Solo with Rice ×4",304,4,"rice gravy"],["Bundles","Chickenjoy Bucket, 6 pcs",459,6,"gravy"]],
 m:[
  ["Chicken","McCrispy Chicken, 1 pc",79,1,""],["Chicken","McCrispy Chicken, 2 pcs",149,2,""],["Chicken","Chicken McNuggets, 6 pcs",119,6,""],
  ["Burgers","Burger McDo",49,1,""],["Burgers","Cheeseburger",62,1,""],["Burgers","McChicken",110,1,""],["Burgers","Big Mac",135,1,""],
  ["Rice Meals","Chicken McDo with Rice, 1 pc",85,1,"rice gravy"],["Rice Meals","Burger McDo with Rice",70,1,"rice gravy"],
  ["Noodles & Pasta","McSpaghetti",59,1,""],
  ["Sides","Fries, medium",65,1,""],["Sides","Fries, large",79,1,""],
  ["Drinks","Coke McFloat",55,1,""],["Drinks","Iced Coffee",65,1,""],
  ["Desserts","McFlurry Oreo",75,1,""],["Desserts","Hot Fudge Sundae",45,1,""],["Desserts","Apple Pie",45,1,""],
  ["Bundles","McCrispy Bucket, 4 pcs",329,4,""],["Bundles","Chicken McDo with Rice ×4",316,4,"rice gravy"],["Bundles","McCrispy Bucket, 6 pcs",479,6,""]],
 c:[
  ["Chicken","Soy Garlic Wings, 4 pcs",209,4,""],["Chicken","Soy Garlic Wings, 6 pcs",299,6,""],["Chicken","Hot and Spicy Wings, 4 pcs",209,4,""],
  ["Burgers","Chicken Burger",109,1,""],
  ["Rice Meals","Wings with Rice, 3 pcs",129,3,"rice"],["Rice Meals","Wings with Rice, 4 pcs",239,4,"rice"],
  ["Sides","Fries",69,1,""],["Sides","Cheese Fries",89,1,""],
  ["Drinks","Iced Tea",45,1,""],
  ["Bundles","Wings Box, 12 pcs",449,12,""]],
 k:[
  ["Chicken","Chinese-style Fried Chicken, 1 pc",85,1,""],["Chicken","Chinese-style Fried Chicken, 2 pcs",159,2,""],
  ["Rice Meals","Fried Chicken with Rice, 1 pc",99,1,"rice"],["Rice Meals","Chao Fan with Chicken",109,1,"rice"],["Rice Meals","Sweet and Sour Pork with Rice",115,1,"rice"],
  ["Noodles & Pasta","Beef Mami",109,1,""],["Noodles & Pasta","Pancit Canton",99,1,""],["Noodles & Pasta","Beef Wanton Noodles",119,1,""],
  ["Sides","Pork Siomai, 4 pcs",59,4,""],["Sides","Lumpiang Shanghai, 5 pcs",79,5,""],["Sides","Siopao Asado",59,1,""],
  ["Drinks","Iced Tea",45,1,""],
  ["Desserts","Halo-Halo",99,1,""],["Desserts","Buchi, 3 pcs",45,3,""],
  ["Bundles","Fried Chicken with Rice ×4",312,4,"rice"]],
 f:[
  ["Chicken","Original Recipe, 1 pc",89,1,"gravy"],["Chicken","Original Recipe, 2 pcs",165,2,"gravy"],["Chicken","Hot Wings, 4 pcs",139,4,""],
  ["Burgers","Zinger Burger",125,1,""],["Burgers","Twister",115,1,""],
  ["Rice Meals","Rice Meal, 1 pc",84,1,"rice gravy"],["Rice Meals","Rice Meal, 2 pcs",159,2,"rice gravy"],["Rice Meals","Famous Bowl",129,1,"rice gravy"],
  ["Sides","Fries",65,1,""],["Sides","Coleslaw",45,1,""],["Sides","Mashed Potato",40,1,""],
  ["Drinks","Iced Tea",45,1,""],["Drinks","Krusher",89,1,""],
  ["Desserts","Sundae",49,1,""],
  ["Bundles","Bucket, 4 pcs",349,4,"gravy"],["Bundles","Rice Meal ×4",336,4,"rice gravy"],["Bundles","Bucket, 8 pcs",649,8,"gravy"]],
 i:[
  ["Chicken","Chicken Inasal Paa, 1 pc",99,1,""],["Chicken","Chicken Inasal Pecho, 1 pc",109,1,""],
  ["Rice Meals","Paa with Unli Rice",119,1,"unli-rice"],["Rice Meals","Pecho with Unli Rice",129,1,"unli-rice"],["Rice Meals","Pork Sisig with Unli Rice",119,1,"unli-rice"],["Rice Meals","Pork BBQ, 2 sticks, with Unli Rice",99,2,"unli-rice"],
  ["Noodles & Pasta","Palabok",79,1,""],
  ["Sides","Chicken Skin",49,1,""],
  ["Drinks","Iced Tea",39,1,""],["Drinks","Sago’t Gulaman",39,1,""],
  ["Desserts","Halo-Halo",85,1,""],
  ["Bundles","Paa with Unli Rice ×4",332,4,"unli-rice"]]
};
