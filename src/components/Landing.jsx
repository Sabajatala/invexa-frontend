import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to PocketStock</h1>
          <p className="subtitle">
            Effortlessly manage your inventory, track sales, and grow your small business with our simple yet powerful web app.
          </p>
          <div className="cta-buttons">
            <Link to="/login" className="cta-button primary">Login</Link>
            <Link to="/signup" className="cta-button secondary">Sign Up Free</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Powerful Features for Your Business</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>📊 Real-Time Dashboard</h3>
            <p>Get instant overview of stock value, sales, purchases, and low stock alerts.</p>
          </div>
          <div className="feature-card">
            <h3>🔍 Barcode Scanning</h3>
            <p>Scan products instantly with your phone or tablet camera for fast sales and stock updates.</p>
          </div>
          <div className="feature-card">
            <h3>🧾 Sales & Invoices</h3>
            <p>Quick checkout, credit sales, customer history, and printable receipts.</p>
          </div>
          <div className="feature-card">
            <h3>📈 Reports & Profit</h3>
            <p>Daily/monthly reports, customer/supplier insights, and automatic profit/loss calculation.</p>
          </div>
          <div className="feature-card">
            <h3>👥 Multi-User Roles</h3>
            <p>Owner, Staff, and Accountant roles with secure access control.</p>
          </div>
          <div className="feature-card">
            <h3>📱 Works on Any Device</h3>
            <p>Fully responsive – use on mobile, tablet, or desktop.</p>
          </div>
        </div>
      </section>

      {/* Visual Section */}
      <section className="visuals">
        <h2>See PocketStock in Action</h2>
        <div className="image-gallery">

<grok-card data-id="a068fd" data-type="image_card"  data-arg-size="LARGE" ></grok-card>



<grok-card data-id="556941" data-type="image_card"  data-arg-size="LARGE" ></grok-card>



<grok-card data-id="67e38a" data-type="image_card"  data-arg-size="LARGE" ></grok-card>



<grok-card data-id="a8789e" data-type="image_card"  data-arg-size="LARGE" ></grok-card>



<grok-card data-id="85feef" data-type="image_card"  data-arg-size="LARGE" ></grok-card>



<grok-card data-id="a82004" data-type="image_card"  data-arg-size="LARGE" ></grok-card>



<grok-card data-id="7f7d41" data-type="image_card"  data-arg-size="LARGE" ></grok-card>



<grok-card data-id="3a9e50" data-type="image_card"  data-arg-size="LARGE" ></grok-card>



<grok-card data-id="412264" data-type="image_card"  data-arg-size="LARGE" ></grok-card>

        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <h2>Ready to Simplify Your Inventory?</h2>
        <p>Join thousands of small businesses using PocketStock today.</p>
        <Link to="/signup" className="cta-button primary large">Get Started Free</Link>
      </section>
    </div>
  );
};

export default Landing;