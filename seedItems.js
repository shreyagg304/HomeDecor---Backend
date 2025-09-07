const mongoose = require('mongoose');
const Item = require('./models/Item');
require('dotenv').config();

const items = [
  { "name":"Ceramic Vase","category":"decor","price":799,"description":"White ceramic vase for flowers","image":"https://m.media-amazon.com/images/I/916jqCudJ7L.jpg" },
  { "name":"Table Lamp","category":"lighting","price":1499,"description":"Modern table lamp with soft light","image":"https://m.media-amazon.com/images/I/71D2YNJoNNL._UF1000,1000_QL80_.jpg" },
  { "name":"Wall Clock","category":"decor","price":699,"description":"Minimalist wooden wall clock","image":"https://ddassstore.com/cdn/shop/files/12_Decorative_Handpainted_Antique_Wooden_Wall_Clock_for_Home_Office_Inauguration_Gift.png?v=1741153540" },
  { "name":"Photo Frame Set","category":"decor","price":999,"description":"Set of 3 wooden photo frames","image":"https://www.ecraftindia.com/cdn/shop/products/CPFS187_main_hd1.jpg?v=1603093907" },
  { "name":"Indoor Plant Pot","category":"decor","price":599,"description":"Ceramic pot for indoor plants","image":"https://www.palasa.co.in/cdn/shop/files/Ammo-hm-LS.jpg?v=1693986700&width=533" },
  { "name":"Decorative Cushion","category":"soft_furnishing","price":499,"description":"Cotton cushion with print","image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUc8y5JY2d6mC_i1c5gV8-0lFH-zjTX1tSHA&s" },
  { "name":"Floor Rug","category":"soft_furnishing","price":1999,"description":"Handwoven floor rug","image":"https://shop.gkwretail.com/cdn/shop/products/HandwovenNaturalFibresJuteandCottonRoundFloorMats1.jpg?v=1679991699" },
  { "name":"Hanging Pendant Light","category":"lighting","price":2499,"description":"Modern hanging pendant light","image":"https://m.media-amazon.com/images/I/71ePeFJhoHL.jpg" },
  { "name":"Wall Art Canvas","category":"decor","price":1299,"description":"Abstract art canvas print","image":"https://kotart.in/cdn/shop/files/CanvasCS2569.jpg?v=1698337887" },
  { "name":"Bookshelf","category":"furniture","price":3499,"description":"Small wooden bookshelf","image":"https://cdn.shopaccino.com/plusone/products/354197_l.jpg?v=585" },
  { "name":"Candle Holder","category":"decor","price":399,"description":"Metal candle holder for table","image":"https://nestasia.in/cdn/shop/files/candlestand_1_210f0b03-fba3-4f3d-8bec-3dbc9928b26f.jpg?v=1700977393" },
  { "name":"Wall Mirror","category":"decor","price":1799,"description":"Round decorative wall mirror","image":"https://m.media-amazon.com/images/I/81J0uIqthUL.jpg" },
  { "name":"Desk Organizer","category":"decor","price":599,"description":"Wooden organizer for desk","image":"https://www.aboutspace.in/cdn/shop/files/51uqk9EQ1iL.jpg?v=1736917325" },
  { "name":"Decorative Tray","category":"decor","price":699,"description":"Metal serving tray","image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6lO43PYKsQgCzPHPLIdKBYMWSiz44AzBOaQ&s" },
  { "name":"Table Runner","category":"soft_furnishing","price":499,"description":"Cotton table runner with print","image":"https://assets.ajio.com/medias/sys_master/root/20230623/wNeH/64959333a9b42d15c9c3c5d9/-473Wx593H-464946789-blue-MODEL.jpg" },
  { "name":"Floor Lamp","category":"lighting","price":2999,"description":"Standing floor lamp for living room","image":"https://m.media-amazon.com/images/I/71qQN910DoL._UF1000,1000_QL80_.jpg" },
  { "name":"Wall Shelf","category":"furniture","price":999,"description":"Small wooden wall shelf","image":"https://m.media-amazon.com/images/I/51f8w7lJFGL._UF894,1000_QL80_.jpg" },
  { "name":"Ceramic Planter","category":"decor","price":699,"description":"Handmade ceramic planter","image":"https://5.imimg.com/data5/IOS/Default/2023/9/346948876/TU/WH/YW/1598037/product-jpeg-500x500.png" },
  { "name":"Jewelry Holder","category":"decor","price":499,"description":"Metal tree-shaped jewelry holder","image":"https://m.media-amazon.com/images/I/616rkE-mvgL.jpg" },
  { "name":"Decorative Bowl","category":"decor","price":599,"description":"Wooden bowl for living room","image":"https://images.stockcake.com/public/4/0/b/40b2c49c-1518-4654-88cc-57a27a85c032_large/decorative-candy-bowl-stockcake.jpg" },
  { "name":"Wall Hanging Tapestry","category":"decor","price":1499,"description":"Boho-style fabric wall hanging","image":"https://m.media-amazon.com/images/I/71hnuvqbOZL.jpg" },
  { "name":"Scented Candles Set","category":"decor","price":799,"description":"Set of 3 scented candles","image":"https://www.thengacoco.com/cdn/shop/files/307.jpg?v=1728555252" },
  { "name":"Coasters Set","category":"decor","price":299,"description":"Wooden coasters (set of 4)","image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSStV2vaSW4yH7F3Mm65QYzL4Ch2YJhq0ZudA&s" },
  { "name":"Decorative Lantern","category":"decor","price":999,"description":"Metal lantern for candles","image":"https://rusticreach.com/cdn/shop/products/metal-lantern-candle-holder-rusticreach-437942.jpg?v=1562296093&width=500" },
  { "name":"Tabletop Fountain","category":"decor","price":3499,"description":"Small indoor water fountain","image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDqt-zLE25ajnEG_8AFEbAs4Z79wyIkKcS9Q&s" }
];

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  console.log('MongoDB connected');
  await Item.deleteMany({}); // optional: clear old items
  await Item.insertMany(items);
  console.log('Items added successfully');
  mongoose.disconnect();
}).catch(err => console.log(err));
