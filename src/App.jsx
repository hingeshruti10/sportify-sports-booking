
import React, { useState } from "react";

const sports = [
  { name: "Football", icon: "bi-dribbble", image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700" },
  { name: "Cricket", icon: "bi-trophy", image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=700" },
  { name: "Badminton", icon: "bi-lightning", image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=700" },
  { name: "Basketball", icon: "bi-basket2", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700" }
];

const venues = [
  {
    name: "Green Arena Turf",
    location: "Nagpur, Maharashtra",
    sport: "Football",
    price: 800,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700"
  },
  {
    name: "Champions Cricket Ground",
    location: "Nagpur, Maharashtra",
    sport: "Cricket",
    price: 1200,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=700"
  },
  {
    name: "Smash Badminton Club",
    location: "Nagpur, Maharashtra",
    sport: "Badminton",
    price: 500,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=700"
  }
];

function App() {
  const [selectedSport, setSelectedSport] = useState("All");
  const [search, setSearch] = useState("");
  const [booking, setBooking] = useState(null);

  const [bookingData, setBookingData] = useState({
    name: "",
    phone: "",
    date: "",
    time: ""
  });

  const [ownerData, setOwnerData] = useState({
    owner: "",
    venue: "",
    phone: "",
    location: "",
    sport: ""
  });

  const [message, setMessage] = useState("");

  const filteredVenues = venues.filter((venue) => {
    const matchesSport =
      selectedSport === "All" || venue.sport === selectedSport;

    const matchesSearch =
      venue.name.toLowerCase().includes(search.toLowerCase()) ||
      venue.location.toLowerCase().includes(search.toLowerCase());

    return matchesSport && matchesSearch;
  });

  const handleBooking = (e) => {
    e.preventDefault();

    if (!booking) return;

    setMessage(
      `Booking request submitted for ${booking.name}. This is a demo confirmation.`
    );

    setBooking(null);
    setBookingData({
      name: "",
      phone: "",
      date: "",
      time: ""
    });
  };

  const handleOwnerSubmit = (e) => {
    e.preventDefault();

    setMessage(
      `Thank you ${ownerData.owner}! Your venue registration request has been received in this demo.`
    );

    setOwnerData({
      owner: "",
      venue: "",
      phone: "",
      location: "",
      sport: ""
    });
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark fixed-top sport-navbar">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">
            <span className="brand-icon">S</span> SPORTIFY
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#sports">Sports</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#venues">Explore Venues</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#owners">For Owners</a>
              </li>
              <li className="nav-item">
                <a className="btn btn-green" href="#venues">
                  Book Now
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <span className="hero-label">
                <i className="bi bi-lightning-charge-fill"></i>
                YOUR GAME. YOUR GROUND.
              </span>

              <h1>
                Find Your Game.
                <br />
                <span>Book Your Turf.</span>
              </h1>

              <p className="hero-text">
                Discover the best sports venues around you.
                Book your favourite turf, court or ground
                and make every match unforgettable.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <a href="#venues" className="btn btn-green btn-lg">
                  Explore Venues <i className="bi bi-arrow-right"></i>
                </a>

                <a href="#owners" className="btn btn-outline-light btn-lg">
                  List Your Turf
                </a>
              </div>

              <div className="hero-stats">
                <div>
                  <h3>Multiple</h3>
                  <p>Sports Categories</p>
                </div>
                <div>
                  <h3>Easy</h3>
                  <p>Booking Process</p>
                </div>
                <div>
                  <h3>One</h3>
                  <p>Sports Platform</p>
                </div>
              </div>
            </div>

            <div className="col-lg-5 mt-5 mt-lg-0">
              <div className="hero-image">
                <img
                  src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1000"
                  alt="Football turf"
                />
                <div className="image-tag">
                  <i className="bi bi-geo-alt-fill"></i>
                  Find Your Playing Ground
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="search-section">
        <div className="container">
          <div className="search-box">
            <div className="row g-3 align-items-end">
              <div className="col-md-6">
                <label>Search Location or Venue</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-geo-alt"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter city or venue name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-md-4">
                <label>Select Sport</label>
                <select
                  className="form-select"
                  value={selectedSport}
                  onChange={(e) => setSelectedSport(e.target.value)}
                >
                  <option value="All">All Sports</option>
                  {sports.map((sport) => (
                    <option key={sport.name} value={sport.name}>
                      {sport.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-2">
                <a href="#venues" className="btn btn-green w-100">
                  Search
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPORTS SECTION */}
      <section className="section-padding" id="sports">
        <div className="container">
          <div className="section-heading">
            <span>CHOOSE YOUR SPORT</span>
            <h2>Explore Sports</h2>
            <p>Whatever your game, find the perfect place to play.</p>
          </div>

          <div className="row g-4">
            {sports.map((sport) => (
              <div className="col-6 col-md-3" key={sport.name}>
                <div
                  className="sport-card"
                  onClick={() => {
                    setSelectedSport(sport.name);
                    document.getElementById("venues").scrollIntoView({
                      behavior: "smooth"
                    });
                  }}
                >
                  <img src={sport.image} alt={sport.name} />
                  <div className="sport-overlay">
                    <i className={`bi ${sport.icon}`}></i>
                    <h5>{sport.name}</h5>
                    <span>Explore Now →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VENUES SECTION */}
      <section className="section-padding venues-section" id="venues">
        <div className="container">
          <div className="section-heading">
            <span>FIND YOUR PLAYING SPOT</span>
            <h2>Popular Sports Venues</h2>
            <p>Discover venues and send your booking request.</p>
          </div>

          <div className="row g-4">
            {filteredVenues.length > 0 ? (
              filteredVenues.map((venue) => (
                <div className="col-md-4" key={venue.name}>
                  <div className="venue-card">
                    <div className="venue-image">
                      <img src={venue.image} alt={venue.name} />
                      <span className="rating">
                        <i className="bi bi-star-fill"></i> {venue.rating}
                      </span>
                    </div>

                    <div className="venue-content">
                      <span className="sport-badge">{venue.sport}</span>
                      <h4>{venue.name}</h4>
                      <p>
                        <i className="bi bi-geo-alt"></i>{" "}
                        {venue.location}
                      </p>

                      <div className="venue-bottom">
                        <div>
                          <h5>₹{venue.price}</h5>
                          <small>Starting price / hour</small>
                        </div>

                        <button
                          className="btn btn-green"
                          onClick={() => {
                            setBooking(venue);
                            setMessage("");
                          }}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <p>No venues found. Try another search.</p>
                <button
                  className="btn btn-green"
                  onClick={() => {
                    setSearch("");
                    setSelectedSport("All");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-padding">
        <div className="container">
          <div className="section-heading">
            <span>SIMPLE PROCESS</span>
            <h2>How SPORTIFY Works</h2>
          </div>

          <div className="row g-4">
            {[
              ["01", "Find a Venue", "Explore sports venues near your location.", "bi-search"],
              ["02", "Choose Your Slot", "Select your preferred date and time.", "bi-calendar-check"],
              ["03", "Send Booking Request", "Submit your details to the venue.", "bi-check-circle"]
            ].map((item) => (
              <div className="col-md-4" key={item[0]}>
                <div className="step-card">
                  <span className="step-number">{item[0]}</span>
                  <i className={`bi ${item[3]}`}></i>
                  <h4>{item[1]}</h4>
                  <p>{item[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TURF OWNER SECTION */}
      <section className="owner-section section-padding" id="owners">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="owner-label">FOR TURF & SPORTS OWNERS</span>
              <h2>
                Own a Turf?
                <br />
                <span>Let's Grow Together.</span>
              </h2>

              <p>
                Bring your sports venue to SPORTIFY. Connect with
                players, showcase your facilities and receive
                booking enquiries through one platform.
              </p>

              <ul className="owner-list">
                <li><i className="bi bi-check-circle-fill"></i> Showcase your venue online</li>
                <li><i className="bi bi-check-circle-fill"></i> Reach more sports players</li>
                <li><i className="bi bi-check-circle-fill"></i> Receive booking enquiries</li>
                <li><i className="bi bi-check-circle-fill"></i> Promote your sports facilities</li>
              </ul>

              <a href="#owner-form" className="btn btn-green btn-lg">
                Register Your Venue
              </a>
            </div>

            <div className="col-lg-6" id="owner-form">
              <div className="owner-form">
                <h3>List Your Sports Venue</h3>
                <p>Submit your venue details to get started.</p>

                <form onSubmit={handleOwnerSubmit}>
                  <input
                    className="form-control mb-3"
                    placeholder="Owner Name"
                    required
                    value={ownerData.owner}
                    onChange={(e) => setOwnerData({...ownerData, owner: e.target.value})}
                  />

                  <input
                    className="form-control mb-3"
                    placeholder="Venue / Turf Name"
                    required
                    value={ownerData.venue}
                    onChange={(e) => setOwnerData({...ownerData, venue: e.target.value})}
                  />

                  <input
                    className="form-control mb-3"
                    placeholder="Contact Number"
                    type="tel"
                    required
                    value={ownerData.phone}
                    onChange={(e) => setOwnerData({...ownerData, phone: e.target.value})}
                  />

                  <input
                    className="form-control mb-3"
                    placeholder="Venue Location"
                    required
                    value={ownerData.location}
                    onChange={(e) => setOwnerData({...ownerData, location: e.target.value})}
                  />

                  <select
                    className="form-select mb-3"
                    required
                    value={ownerData.sport}
                    onChange={(e) => setOwnerData({...ownerData, sport: e.target.value})}
                  >
                    <option value="">Select Sport Facility</option>
                    {sports.map((sport) => (
                      <option key={sport.name}>{sport.name}</option>
                    ))}
                    <option>Multiple Sports</option>
                  </select>

                  <button className="btn btn-green w-100">
                    Submit Registration
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      {booking && (
        <div className="booking-overlay">
          <div className="booking-modal">
            <button
              className="close-btn"
              onClick={() => setBooking(null)}
              aria-label="Close booking form"
            >
              &times;
            </button>

            <h3>Book Your Venue</h3>
            <p>{booking.name} · ₹{booking.price}/hour</p>

            <form onSubmit={handleBooking}>
              <label>Your Name</label>
              <input
                className="form-control mb-3"
                required
                value={bookingData.name}
                onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                placeholder="Enter your name"
              />

              <label>Contact Number</label>
              <input
                className="form-control mb-3"
                type="tel"
                required
                value={bookingData.phone}
                onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                placeholder="Enter contact number"
              />

              <label>Booking Date</label>
              <input
                className="form-control mb-3"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                required
                value={bookingData.date}
                onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
              />

              <label>Preferred Time</label>
              <input
                className="form-control mb-3"
                type="time"
                required
                value={bookingData.time}
                onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
              />

              <button className="btn btn-green w-100">
                Submit Booking Request
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FEEDBACK MESSAGE */}
      {message && (
        <div className="alert alert-success alert-dismissible fade show message-alert">
          {message}
          <button
            type="button"
            className="btn-close"
            onClick={() => setMessage("")}
          ></button>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-5">
              <h3><span className="brand-icon">S</span> SPORTIFY</h3>
              <p>
                Your game deserves the perfect ground.
                Discover, connect and book sports venues
                with SPORTIFY.
              </p>
            </div>

            <div className="col-md-3">
              <h5>Quick Links</h5>
              <a href="#home">Home</a>
              <a href="#sports">Sports</a>
              <a href="#venues">Explore Venues</a>
              <a href="#owners">For Owners</a>
            </div>

            <div className="col-md-4">
              <h5>Contact Us</h5>
              <p><i className="bi bi-envelope"></i> hello@sportify.com</p>
              <p><i className="bi bi-geo-alt"></i> Nagpur, Maharashtra</p>
            </div>
          </div>

          <hr />

          <div className="text-center">
            <p>© 2026 SPORTIFY. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
