/* MenuItem.jsx
 * Reusable component to display individual menu items
 * Props:
 * - name (string)
 * - category (string)
 * - price (string or number)
 * - description (string)
 * - isVegetarian (boolean)
 */

function MenuItem({ name, category, price, description, isVegetarian }) {
  return (
    <div className="menu-item-card">
      <div className="menu-item-header">
        <div>
          <h3 className="menu-item-name">{name}</h3>
          <p className="menu-item-category">{category}</p>
        </div>
        <p className="menu-item-price">₹{price}</p>
      </div>

      <p className="menu-item-description">{description}</p>

      {isVegetarian && (
        <span className="veg-badge" aria-label="Vegetarian dish">
          Vegetarian
        </span>
      )}
    </div>
  )
}

export default MenuItem
