import MenuItem from './components/MenuItem.jsx'

function App() {
  // Main course items
  const mainCourses = [
    {
      id: 1,
      name: 'Paneer Butter Masala',
      category: 'Main Course',
      price: 260,
      description: 'Cottage cheese cubes simmered in rich tomato & butter gravy.',
      isVegetarian: true,
    },
    {
      id: 2,
      name: 'Chicken Biryani',
      category: 'Main Course',
      price: 320,
      description: 'Fragrant basmati rice cooked with spiced chicken and herbs.',
      isVegetarian: false,
    },
    {
      id: 3,
      name: 'Veg Fried Rice',
      category: 'Main Course',
      price: 220,
      description: 'Stir-fried rice tossed with seasonal veggies and soy sauce.',
      isVegetarian: true,
    },
    {
      id: 4,
      name: 'Butter Chicken',
      category: 'Main Course',
      price: 340,
      description: 'Creamy tomato gravy with tandoori chicken pieces.',
      isVegetarian: false,
    },
  ]

  // Dessert items
  const desserts = [
    {
      id: 5,
      name: 'Gulab Jamun',
      category: 'Dessert',
      price: 120,
      description: 'Soft milk dumplings soaked in cardamom sugar syrup.',
      isVegetarian: true,
    },
    {
      id: 6,
      name: 'Chocolate Brownie',
      category: 'Dessert',
      price: 180,
      description: 'Rich chocolate brownie served warm with chocolate sauce.',
      isVegetarian: true,
    },
    {
      id: 7,
      name: 'Matka Kulfi',
      category: 'Dessert',
      price: 150,
      description: 'Traditional Indian kulfi served in an earthen pot.',
      isVegetarian: true,
    },
  ]

  const totalItems = mainCourses.length + desserts.length
  const currentYear = new Date().getFullYear()

  return (
    <div className="app">
      {/* Header Section */}
      <header className="header">
        <h1 className="restaurant-name">Spice Garden Restaurant</h1>
        <p className="restaurant-tagline">Delicious Food, Made Fresh Daily</p>
      </header>

      <main className="content">
        {/* Menu Lists Section */}
        <section className="menu-section">
          <h2 className="section-title">Main Courses</h2>
          <div className="menu-grid">
            {mainCourses.map((item) => (
              <MenuItem
                key={item.id}
                name={item.name}
                category={item.category}
                price={item.price}
                description={item.description}
                isVegetarian={item.isVegetarian}
              />
            ))}
          </div>
        </section>

        <section className="menu-section">
          <h2 className="section-title">Desserts</h2>
          <div className="menu-grid">
            {desserts.map((item) => (
              <MenuItem
                key={item.id}
                name={item.name}
                category={item.category}
                price={item.price}
                description={item.description}
                isVegetarian={item.isVegetarian}
              />
            ))}
          </div>
        </section>

        {/* Restaurant Info Section */}
        <section className="info-section">
          <h2 className="section-title">Restaurant Info</h2>
          <p>Total items on the menu: <strong>{totalItems}</strong></p>
          <p>Hours: <strong>Open Daily: 11 AM - 10 PM</strong></p>
          <p>Contact: <strong>+91-98765-43210</strong></p>
          <p>Address: 123 MG Road, Bengaluru, India</p>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="footer">
        <p>Spice Garden Restaurant</p>
        <p>
          Email:{' '}
          <a href="mailto:contact@spicegardenrestaurant.com">
            contact@spicegardenrestaurant.com
          </a>
        </p>
        <p>© {currentYear} Spice Garden Restaurant</p>
      </footer>
    </div>
  )
}

export default App
