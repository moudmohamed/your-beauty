body {
  font-family: Tahoma, sans-serif;
  margin: 0;
  background: #fff;
  color: #333;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(90deg, #ff99cc, #ff66b2);
  color: #fff;
  padding: 10px 20px;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px,1fr));
  gap: 15px;
  padding: 20px;
}

.product-card {
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 10px;
  text-align: center;
  background: #fff;
}

.product-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.btn {
  background: #ff66b2;
  color: white;
  border: none;
  padding: 5px 10px;
  margin-top: 8px;
  cursor: pointer;
}

#cart, #checkout {
  position: fixed;
  top: 10%;
  left: 50%;
  transform: translateX(-50%);
  background: #fff;
  padding: 15px;
  border: 1px solid #ccc;
  max-width: 400px;
  z-index: 10;
}

.hidden {
  display: none;
}

footer {
  text-align: center;
  padding: 10px;
  background: #f7f7f7;
  margin-top: 20px;
}
