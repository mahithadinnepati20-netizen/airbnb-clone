import { useState } from "react";
import "./App.css";

function App() {
  const [favorites, setFavorites] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showTrips, setShowTrips] = useState(false);
  const [savedBooking, setSavedBooking] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showExperiences, setShowExperiences] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [experienceBooked, setExperienceBooked] = useState(false);
  const [bookingReference, setBookingReference] = useState("");
  const [experienceDate, setExperienceDate] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [loginInput, setLoginInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  // Date states
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  // Guest states
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [showGuests, setShowGuests] = useState(false);

  const listings = [
    {
      id: 0,
      title: "Beautiful Beach House",
      location: "Goa, India",
      price: 5500,
      rating: 4.9,
      category: "Beach",
      image:
        "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=800&q=80",
      alt: "Beach house",
    },
    {
      id: 1,
      title: "Mountain View Cabin",
      location: "Manali, India",
      price: 4200,
      rating: 4.8,
      category: "Mountains",
      image:
        "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=800&q=80",
      alt: "Mountain cabin",
    },
    {
      id: 2,
      title: "Modern City Apartment",
      location: "Hyderabad, India",
      price: 3800,
      rating: 4.7,
      category: "Cities",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
      alt: "Modern apartment",
    },
    {
      id: 3,
      title: "Luxury Tropical Villa",
      location: "Kerala, India",
      price: 7000,
      rating: 4.9,
      category: "Pools",
      image:
        "https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=800&q=80",
      alt: "Tropical villa",
    },
  ];
  const experiences = [
  {
    id: 1,
    title: "Sunset Beach Photography",
    location: "Goa, India",
    price: 1500,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    id: 2,
    title: "Mountain Trekking Adventure",
    location: "Manali, India",
    price: 2000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
  },
  {
    id: 3,
    title: "Traditional Cooking Class",
    location: "Hyderabad, India",
    price: 1200,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d"
  }
];

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const filteredListings = listings.filter((listing) => {
  const matchesSearch =
    listing.location.toLowerCase().includes(search.toLowerCase()) ||
    listing.title.toLowerCase().includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    listing.category === selectedCategory;

  const matchesFavorites =
    !showFavorites || favorites.includes(listing.id);

  return matchesSearch && matchesCategory && matchesFavorites;
});

  const handleSearch = () => {
    console.log("Destination:", search);
    console.log("Check in:", checkIn);
    console.log("Check out:", checkOut);
  };
  const calculateNights = () => {
  if (!checkIn || !checkOut) {
    return 0;
  }

  const start = new Date(checkIn);
  const end = new Date(checkOut);

  const difference = end - start;

  return Math.ceil(difference / (1000 * 60 * 60 * 24));
};

  return (
    <div className="app">
      {showLogin && (
  <div className="login-overlay">
    <div className="login-box">
      <button
        className="close-login"
        onClick={() => setShowLogin(false)}
      >
        ×
      </button>

      <h2>Log in or sign up</h2>

      <p>Welcome to Airbnb Clone</p>

      <input
  type="text"
  placeholder="Email or phone number"
  value={loginInput}
  onChange={(e) => {
    setLoginInput(e.target.value);
    setLoginError("");
  }}
/>{loginError && (
  <p className="login-error">{loginError}</p>
)}

      <button
  className="continue-login"
  onClick={() => {
    if (!loginInput.trim()) {
      setLoginError("Please enter your email or phone number.");
      return;
    }

    setLoggedIn(true);
    setShowLogin(false);
    setLoginInput("");
  }}
>
  Continue
</button>

      <div className="login-divider">
        <span>or</span>
      </div>

      <button className="social-login">
        🔵 Continue with Google
      </button>

      <button className="social-login">
        📘 Continue with Facebook
      </button>
    </div>
  </div>
)}

      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">airbnb</div>

        <nav>
          <a
  href="#stays"
  onClick={() => {
    setSelectedCategory("All");
    setShowFavorites(false);
    setSelectedListing(null);
    setShowExperiences(false);
  }}
>
  Stays
</a>

<a
  href="#experiences"
  onClick={() => {
    setShowExperiences(true);
    setSelectedListing(null);
  }}
>
  Experiences
</a>
        </nav>

        <div className="right-nav">
          <button
  className="host-button"
  onClick={() => alert("Welcome to Airbnb Hosting!")}
>
  🏠 Become a Host
</button>
  <button
  onClick={() => alert("List your home on Airbnb!")}
>
  Airbnb your home
  </button>

  <button
  onClick={() => alert("Language: English")}
>
  🌐
</button>

  <button
    className="menu"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    ☰
  </button>

  {menuOpen && (
    <div className="menu-dropdown">
      <button
  onClick={() => {
    setShowFavorites(true);
    setMenuOpen(false);
    setSelectedListing(null);
  }}
>
  ❤️ Favorites
</button>
      <button
  onClick={() => {
    setShowTrips(true);
    setShowFavorites(false);
    setSelectedListing(null);
    setShowExperiences(false);
    setMenuOpen(false);
  }}
>
  🧳 My Trips
</button>
      {loggedIn ? (
  <>
    <button>
      👤 Logged in
    </button>

    <button
      onClick={() => {
        setLoggedIn(false);
        setMenuOpen(false);
      }}
    >
      🚪 Logout
    </button>
  </>
) : (
  <button
    onClick={() => {
      setShowLogin(true);
      setMenuOpen(false);
    }}
  >
    👤 Login / Sign up
  </button>
)}
      <button>🏠 Airbnb your home</button>
    </div>
  )}
</div>
      </header>

      {/* SEARCH BAR */}
      <section className="search-bar">

        {/* WHERE */}
        <div>
          <span>Where</span>

          <input
            type="text"
            placeholder="Search destinations"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* CHECK IN */}
        <div>
          <span>Check in</span>

          <input
            type="date"
            value={checkIn}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => {
              setCheckIn(e.target.value);

              // Clear checkout if it is before the new check-in
              if (checkOut && e.target.value >= checkOut) {
                setCheckOut("");
              }
            }}
          />
        </div>

        {/* CHECK OUT */}
        <div>
          <span>Check out</span>

          <input
            type="date"
            value={checkOut}
            min={checkIn || new Date().toISOString().split("T")[0]}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>

        {/* GUESTS */}
<div
  className="guests-box"
  onClick={() => setShowGuests(!showGuests)}
>
  <span>Guests</span>

  <strong>
    {adults + children > 0
      ? `${adults + children} guests`
      : "Add guests"}
  </strong>

  {showGuests && (
    <div
      className="guest-menu"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Adults */}
      <div className="guest-row">
        <div>
          <strong>Adults</strong>
          <small>Ages 13 or above</small>
        </div>

        <div className="counter">
          <button
            onClick={() =>
              setAdults(Math.max(1, adults - 1))
            }
          >
            −
          </button>

          <span>{adults}</span>

          <button
            onClick={() => setAdults(adults + 1)}
          >
            +
          </button>
        </div>
      </div>

      {/* Children */}
      <div className="guest-row">
        <div>
          <strong>Children</strong>
          <small>Ages 2–12</small>
        </div>

        <div className="counter">
          <button
            onClick={() =>
              setChildren(Math.max(0, children - 1))
            }
          >
            −
          </button>

          <span>{children}</span>

          <button
            onClick={() => setChildren(children + 1)}
          >
            +
          </button>
        </div>
      </div>

      {/* Infants */}
      <div className="guest-row">
        <div>
          <strong>Infants</strong>
          <small>Under 2</small>
        </div>

        <div className="counter">
          <button
            onClick={() =>
              setInfants(Math.max(0, infants - 1))
            }
          >
            −
          </button>

          <span>{infants}</span>

          <button
            onClick={() => setInfants(infants + 1)}
          >
            +
          </button>
        </div>
      </div>

      {/* Done */}
      <button
        className="done-button"
        onClick={() => setShowGuests(false)}
      >
        Done
      </button>
    </div>
  )}
</div>
        <button className="search-button" onClick={handleSearch}>
          🔍
        </button>

      </section>
    

      {/* MAIN */}
      <main>
       {showTrips ? (
  <section className="trips-section">
    <button
      className="back-button"
      onClick={() => setShowTrips(false)}
    >
      ← Back to stays
    </button>

    <h1>🧳 My Trips</h1>

    {savedBooking ? (
      <div className="booking-card">
        <h2>🎉 Your trip is confirmed!</h2>

        <img
          src={savedBooking.listing.image}
          alt={savedBooking.listing.title}
        />

        <h2>{savedBooking.listing.title}</h2>

        <p>📍 {savedBooking.listing.location}</p>

        <p>
          🔖 Booking Reference:
          <strong> {savedBooking.reference}</strong>
        </p>

        <p>
          📅 {savedBooking.checkIn} → {savedBooking.checkOut}
        </p>

        <p>
          👥 {savedBooking.adults + savedBooking.children} guests
        </p>

        <h3>
          💰 Total paid: ₹{savedBooking.total.toLocaleString()}
        </h3>
      </div>
    ) : (
      <div className="no-results">
        <h2>No trips yet 🏠</h2>
        <p>Your confirmed bookings will appear here.</p>
      </div>
    )}
  </section>
) : (
  <div>
    <h1>
      {showFavorites ? "Your Favorites ❤️" : "Explore stays"}
    </h1>

        {selectedExperience && (
          <div className="property-details">
             <button
                className="back-button"
                onClick={() => setSelectedExperience(null)}
    >
      ← Back to experiences
    </button>

    <img
      src={selectedExperience.image}
      alt={selectedExperience.title}
    />

    <div className="details-info">
      <h2>{selectedExperience.title}</h2>

      <p>📍 {selectedExperience.location}</p>

      <p>⭐ {selectedExperience.rating} rating</p>

      <h3>
        ₹{selectedExperience.price.toLocaleString()} / person
      </h3>
      <label>
  📅 Choose a date:
  <input
  type="date"
  value={experienceDate}
  min={new Date().toISOString().split("T")[0]}
  onChange={(e) => setExperienceDate(e.target.value)}
/>
</label>

      <p>
        Enjoy a unique experience hosted by a local expert.
      </p>
      {experienceBooked && (
  <div className="confirmation-box">
    <h2>🎉 Experience booked!</h2>
    <h3>Booking Summary</h3>

    <p>
      Your experience at{" "}
      <strong>{selectedExperience.title}</strong> has been booked successfully.
    </p>
   <p>
  👥 {adults + children}{" "}
  {adults + children === 1 ? "guest" : "guests"}
</p>
<p>
 <p>
  📅 Date: {new Date(experienceDate + "T00:00:00").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })}
</p>
</p>
<p>
  💰 Total: ₹{(selectedExperience.price * (adults + children)).toLocaleString()}
</p>
    <button
  className="back-button"
  onClick={() => {
    setExperienceBooked(false);
    setSelectedExperience(null);
  }}
>
  ← Back to experiences
</button>

    <p>📍 {selectedExperience.location}</p>

    <p>
      💰 ₹{selectedExperience.price.toLocaleString()} / person
    </p>
  </div>
)}

     {!experienceBooked && (
       <button
  className="reserve-button"
  onClick={() => {
  if (!experienceDate) {
    alert("Please select an experience date first.");
    return;
  }
 const reference =
  "STAY-" + Math.floor(100000 + Math.random() * 900000);

setBookingReference(reference);

setSavedBooking({
  reference,
  listing: selectedListing,
  checkIn,
  checkOut,
  adults,
  children,
  infants,
  total:
    selectedListing.price * calculateNights() + 500 + 1000,
});

setBookingConfirmed(true);

  setExperienceBooked(true);
}}
>
  Book Experience for {adults + children} guests
</button>
)}
    </div>
  </div>
)} 
{selectedListing && (
  <div className="property-details">

    <button
      className="back-button"
      onClick={() => setSelectedListing(null)}
    >
      ← Back to stays
    </button>

    <img
      src={selectedListing.image}
      alt={selectedListing.alt}
    />

    <div className="details-info">
      <h2>{selectedListing.title}</h2>

      <p>📍 {selectedListing.location}</p>

      <p>★ {selectedListing.rating} rating</p>

      <h3>
        ₹{selectedListing.price.toLocaleString()} / night
      </h3>
      <div className="booking-summary">
  <h3>Booking summary</h3>
  <p>
  🔖 Booking Reference: <strong>{bookingReference}</strong>
</p>

  <p>
    ₹{selectedListing.price.toLocaleString()} ×{" "}
    {calculateNights()} nights
  </p>

  <p>
    Cleaning fee: ₹500
  </p>

  <p>
    Service fee: ₹1,000
  </p>

  <hr />

  <h3>
    Total: ₹
    {(
      selectedListing.price * calculateNights() +
      500 +
      1000
    ).toLocaleString()}
  </h3>
</div>

      <p>
        Enjoy a comfortable and relaxing stay at this
        beautiful property.
      </p>

      {bookingConfirmed ? (
  <div className="confirmation-box">
    <h2>🎉 Booking confirmed!</h2>

    <p>
      Your stay at <strong>{selectedListing.title}</strong> has
      been reserved.
    </p>

    <p>
      📍 {selectedListing.location}
    </p>

    <p>
      📅 {checkIn} → {checkOut}
    </p>

    <p>
      👥 {adults + children} guests
      {infants > 0 ? ` + ${infants} infant` : ""}
    </p>

    <h3>
      Total paid: ₹
      {(
        selectedListing.price * calculateNights() +
        500 +
        1000
      ).toLocaleString()}
    </h3>

    <button
      className="back-button"
      onClick={() => setBookingConfirmed(false)}
    >
      ← Back
    </button>
  </div>
) : (
  <button
  className="reserve-button"
  onClick={() => {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates first.");
      return;
    }

    if (calculateNights() <= 0) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    const reference =
  "STAY-" + Math.floor(100000 + Math.random() * 900000);

setBookingReference(reference);

setSavedBooking({
  reference: reference,
  listing: selectedListing,
  checkIn: checkIn,
  checkOut: checkOut,
  adults: adults,
  children: children,
  infants: infants,
  total:
    selectedListing.price * calculateNights() + 500 + 1000,
});

setBookingConfirmed(true);
  }}
>
  Reserve
</button>
)}
    </div>

  </div>
)}

        {/* CATEGORIES */}
        <div className="categories">

          <button
            className={
              selectedCategory === "All" ? "active-category" : ""
            }
            onClick={() => setSelectedCategory("All")}
          >
            🏠 All
          </button>

          <button
            className={
              selectedCategory === "Beach" ? "active-category" : ""
            }
            onClick={() => setSelectedCategory("Beach")}
          >
            🏖️ Beach
          </button>

          <button
            className={
              selectedCategory === "Mountains"
                ? "active-category"
                : ""
            }
            onClick={() => setSelectedCategory("Mountains")}
          >
            🏔️ Mountains
          </button>

          <button
            className={
              selectedCategory === "Pools" ? "active-category" : ""
            }
            onClick={() => setSelectedCategory("Pools")}
          >
            🏊 Pools
          </button>

          <button
            className={
              selectedCategory === "Cities" ? "active-category" : ""
            }
            onClick={() => setSelectedCategory("Cities")}
          >
            🏙️ Cities
          </button>

          <button
            className={
              selectedCategory === "Countryside"
                ? "active-category"
                : ""
            }
            onClick={() => setSelectedCategory("Countryside")}
          >
            🌳 Countryside
          </button>

        </div>

        {/* LISTINGS */}
        {showExperiences && (
         <section className="experiences-section">
           <h2>Airbnb Experiences</h2>
           <p>Discover unique things to do with local hosts.</p>

    <div className="listings-grid">
      {experiences.map((experience) => (
        <article
  className="card"
  key={experience.id}
  onClick={() => {
  setSelectedExperience(experience);
  window.scrollTo(0, 0);
}}
>
          <img src={experience.image} alt={experience.title} />

          <div className="property-info">
            <h3>{experience.title}</h3>
            <p>{experience.location}</p>
            <p>⭐ {experience.rating}</p>
            <strong>₹{experience.price} / person</strong>
          </div>
          </article>
      ))}
    </div>
  </section>
)}
        {/* LISTINGS */}
{!showExperiences && (
  <section className="listings">

          {filteredListings.length > 0 ? (

            filteredListings.map((listing) => (

              <article
  className="card"
  key={listing.id}
  onClick={() => setSelectedListing(listing)}
>
                <button
 className={`favorite ${favorites.includes(listing.id) ? "active" : ""}`}
  onClick={(e) => {
    e.stopPropagation();
    toggleFavorite(listing.id);
  }}
>
                  {favorites.includes(listing.id) ? "♥" : "♡"}
                </button>

                <img
                  src={listing.image}
                  alt={listing.alt}
                />

                <h2>{listing.title}</h2>

                <p>{listing.location}</p>

                <p>
                  ★ {listing.rating} · ₹
                  {listing.price.toLocaleString()} night
                </p>

              </article>

            ))

          ) : (

            <div className="no-results">

              <h2>No stays found</h2>

              <p>
                Try another destination or category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
              >
                Show all stays
              </button>

            </div>

          )}

             </section>
    )}
    </div>
  )}
  </main>

</div>
);
}

export default App;