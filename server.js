const express = require('express');
const bodyParser = require('body-parser');
const multer = require('multer');

const app = express();
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

const upload = multer({ dest: 'public/uploads/' });

let isLogin = false;
let cart = [];
let wishlist = [];

let products = [
  {
    id: 1,
    name: "Áo thun nam Classic",
    category: "nam",
    price: 149000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
    description: "Áo thun cotton mềm, màu trắng, dễ phối đồ hàng ngày."
  },
  {
    id: 2,
    name: "Sơ mi nam Oxford",
    category: "nam",
    price: 349000,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
    description: "Sơ mi đứng form, phù hợp công sở và gặp gỡ."
  },
  {
    id: 3,
    name: "Quần jeans nam rách gối",
    category: "nam",
    price: 439000,
    image: "https://images.unsplash.com/photo-1542080353-2c4c264351ce?auto=format&fit=crop&w=600&q=80",
    description: "Quần jeans xanh rách gối, regular fit, phong cách trẻ trung."
  },
  {
    id: 4,
    name: "Áo khoác bomber nam",
    category: "nam",
    price: 520000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    description: "Áo khoác bomber chất liệu dù, chống gió, phối đa dạng."
  },
  {
    id: 5,
    name: "Áo len nam gân",
    category: "nam",
    price: 389000,
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?auto=format&fit=crop&w=600&q=80",
    description: "Áo len gân dày vừa, ấm áp, thích hợp mùa thu đông."
  },
  {
    id: 6,
    name: "Đầm suông nữ",
    category: "nu",
    price: 299000,
    image: "https://images.unsplash.com/photo-1595777707802-52d37a7c0b2b?auto=format&fit=crop&w=600&q=80",
    description: "Đầm suông nhẹ màu pastel, mặc thoải mái cả ngày."
  },
  {
    id: 7,
    name: "Áo blouse nữ tay bồng",
    category: "nu",
    price: 269000,
    image: "https://images.unsplash.com/photo-1612336307429-8a88e8d08823?auto=format&fit=crop&w=600&q=80",
    description: "Áo blouse dịu dàng tay bồng, dùng cho đi làm và đi chơi."
  },
  {
    id: 8,
    name: "Chân váy chữ A",
    category: "nu",
    price: 239000,
    image: "https://images.unsplash.com/photo-1598869203837-41634788d0cc?auto=format&fit=crop&w=600&q=80",
    description: "Chân váy A-line vải cotton, dễ đi lại, tôn dáng."
  },
  {
    id: 9,
    name: "Áo khoác denim nữ",
    category: "nu",
    price: 459000,
    image: "https://images.unsplash.com/photo-1551033406-611cf9a28f29?auto=format&fit=crop&w=600&q=80",
    description: "Áo khoác denim (jean) nữ phong cách, phối layer hay phối váy."
  },
  {
    id: 10,
    name: "Quần ống rộng nữ",
    category: "nu",
    price: 319000,
    image: "https://images.unsplash.com/photo-1548883329-8f97e5ed7cb3?auto=format&fit=crop&w=600&q=80",
    description: "Quần ống rộng suông nữ tính, phù hợp thời trang công sở."
  }
];

// ================= USER =================

app.get('/', (req, res) => {
  res.render('index', { products, cart, wishlist });
});

app.get('/product/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  res.render('detail', { product, cart, wishlist });
});

// CART
app.get('/add-to-cart/:id', (req, res) => {
  const p = products.find(x => x.id == req.params.id);
  if (p && !cart.some(item => item.id == p.id)) {
    cart.push(p);
  }
  res.redirect('/');
});

app.get('/remove-from-cart/:id', (req, res) => {
  cart = cart.filter(item => item.id != req.params.id);
  res.redirect('/cart');
});

app.get('/cart', (req, res) => {
  res.render('cart', { cart, wishlist });
});

// WISHLIST
app.get('/wishlist/:id', (req, res) => {
  const p = products.find(x => x.id == req.params.id);
  if (p && !wishlist.some(item => item.id == p.id)) {
    wishlist.push(p);
  }
  res.redirect('/');
});

app.get('/remove-from-wishlist/:id', (req, res) => {
  wishlist = wishlist.filter(item => item.id != req.params.id);
  res.redirect('/wishlist');
});

app.get('/wishlist', (req, res) => {
  res.render('wishlist', { wishlist, cart });
});

// LOGOUT
app.get('/logout', (req, res) => {
  isLogin = false;
  res.redirect('/');
});

// ================= LOGIN =================

app.get('/login', (req, res) => res.render('login'));

app.post('/login', (req, res) => {
  if (req.body.user === 'admin' && req.body.pass === '123') {
    isLogin = true;
    res.redirect('/admin');
  } else {
    res.send('Sai tài khoản');
  }
});

// ================= ADMIN =================

app.get('/admin', (req, res) => {
  if (!isLogin) return res.redirect('/login');
  res.render('admin', { products, cart, wishlist });
});

// ADD
app.post('/add', upload.single('file'), (req, res) => {
  let img = req.body.image;
  if (req.file) img = '/uploads/' + req.file.filename;

  products.push({
    id: Date.now(),
    name: req.body.name,
    category: req.body.category,
    price: req.body.price,
    image: img,
    description: req.body.description
  });

  res.redirect('/admin');
});

// DELETE
app.post('/delete/:id', (req, res) => {
  products = products.filter(p => p.id != req.params.id);
  res.redirect('/admin');
});

// UPDATE
app.post('/update/:id', upload.single('file'), (req, res) => {
  const p = products.find(p => p.id == req.params.id);
  if (!p) return res.status(404).send('Sản phẩm không tìm thấy');
  p.name = req.body.name || p.name;
  p.price = req.body.price || p.price;
  p.category = req.body.category || p.category;
  
  // Xử lý ảnh: nếu upload file mới thì dùng file, không thì dùng URL từ input
  if (req.file) {
    p.image = '/uploads/' + req.file.filename;
  } else if (req.body.image) {
    p.image = req.body.image;
  }
  
  p.description = req.body.description || p.description;
  res.redirect('/admin');
});

// SEARCH
app.get('/search', (req, res) => {
  const k = req.query.keyword.toLowerCase();
  const result = products.filter(p => p.name.toLowerCase().includes(k));
  res.render('admin', { products: result });
});

// ================= API =================

app.use(express.json());
app.use(bodyParser.json());

// Products
app.get('/api/products', (req, res) => res.json(products));
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});
app.post('/api/products', (req, res) => {
  const { name, category, price, image, description } = req.body;
  if (!name || !category || !price) return res.status(400).json({ error: 'name, category, price required' });
  const newProduct = {
    id: Date.now(),
    name,
    category,
    price,
    image: image || 'https://i.imgur.com/3ZQ3ZQk.jpg',
    description: description || ''
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  Object.assign(product, req.body);
  res.json(product);
});
app.delete('/api/products/:id', (req, res) => {
  const originalLength = products.length;
  products = products.filter(p => p.id != req.params.id);
  if (products.length === originalLength) return res.status(404).json({ error: 'Product not found' });
  cart = cart.filter(item => item.id != req.params.id);
  wishlist = wishlist.filter(item => item.id != req.params.id);
  res.json({ success: true });
});

// Cart
app.get('/api/cart', (req, res) => res.json(cart));
app.post('/api/cart', (req, res) => {
  const { id } = req.body;
  const product = products.find(p => p.id == id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  if (!cart.some(item => item.id == id)) cart.push(product);
  res.json(cart);
});
app.delete('/api/cart/:id', (req, res) => {
  cart = cart.filter(item => item.id != req.params.id);
  res.json(cart);
});

// Wishlist
app.get('/api/wishlist', (req, res) => res.json(wishlist));
app.post('/api/wishlist', (req, res) => {
  const { id } = req.body;
  const product = products.find(p => p.id == id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  if (!wishlist.some(item => item.id == id)) wishlist.push(product);
  res.json(wishlist);
});
app.delete('/api/wishlist/:id', (req, res) => {
  wishlist = wishlist.filter(item => item.id != req.params.id);
  res.json(wishlist);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server chạy ${PORT}`));
app.use('/uploads', express.static('public/uploads'));
// check : docker-compose down
// netstat -ano | findstr :3000 
// hiện vd: LISTENING    12345
// thì taskkill /PID 12345 /F
// hủy docker cũ: docker ps
// docker-compose up --build
// http://localhost:3000/
