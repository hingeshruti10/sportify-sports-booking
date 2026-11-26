
import React, { useState } from "react";

const sports = [
  {
    name: "Football",
    icon: "bi-dribbble",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700"
  },
  {
    name: "Cricket",
    icon: "bi-trophy",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=700"
  },
  {
    name: "Badminton",
    icon: "bi-lightning",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=700"
  },
  {
    name: "Basketball",
    icon: "bi-basket2",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700"
  }
];

const venues = [
  {
    name: "Green Arena Turf",
    location: "Nagpur, Maharashtra",
    sport: "Football",
    price: 800,
    rating: "4.8",
    image: sports[0].image
  },
  {
    name: "Champions Cricket Ground",
    location: "Nagpur, Maharashtra",
    sport: "Cricket",
    price: 1200,
    rating: "4.7",
    image: sports[1].image
  },
  {
    name: "Smash Badminton Club",
    location: "Nagpur, Maharashtra",
    sport: "Badminton",
    price: 500,
    rating: "4.9",
    image: sports[2].image
  },
  {
    name: "City Basketball Court",
    location: "Nagpur, Maharashtra",
    sport: "Basketball",
    price: 600,
    rating: "4.6",
    image: sports[3].image
  }
];

const emptyBooking = {
  name: "",
  phone: "",
  date: "",
  time: ""
};

const emptyOwner = {
  owner: "",
  venue: "",
  phone: "",
  location: "",
  sport: ""
};

function getToday() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${today.getFullYear()}-${month}-${day}`;
}

function validateName(value) {
  if (!value.trim()) {
    return "Please enter your name.";
  }

  if (value.trim().length < 3) {
    return "Name must contain at least 3 characters.";
  }

  return "";
}

function validatePhone(value) {
  if (!value.trim()) {
    return "Please enter your contact number.";
  }

  if (!/^\d{10}$/.test(value.trim())) {
    return "Enter a valid 10-digit mobile number.";
  }

  return "";
}

function App() {
  const [selectedSport, setSelectedSport] = useState("All");
  const [search, setSearch] = useState("");

  const [booking, setBooking] = useState(null);

  const [bookingData, setBookingData] = useState(emptyBooking);
  const [ownerData, setOwnerData] = useState(emptyOwner);

  const [bookingErrors, setBookingErrors] = useState({});
  const [ownerErrors, setOwnerErrors] = useState({});

  const [message, setMessage] = useState("");

  // FILTER VENUES
  const filteredVenues = venues.filter((venue) => {
    const matchesSport =
      selectedSport === "All" || venue.sport === selectedSport;

    const query = search.trim().toLowerCase();

    const matchesSearch =
      venue.name.toLowerCase().includes(query) ||
      venue.location.toLowerCase().includes(query);

    return matchesSport && matchesSearch;
  });

  // BOOKING VALIDATION
  const validateBooking = () => {
    const errors = {
      name: validateName(bookingData.name),

      phone: validatePhone(bookingData.phone),

      date: !bookingData.date
        ? "Please select a booking date."
        : bookingData.date < getToday()
        ? "Booking date cannot be in the past."
        : "",

      time: !bookingData.time
        ? "Please select a preferred time."
        : ""
    };

    setBookingErrors(errors);

    return Object.values(errors).every((error) => !error);
  };

  // OWNER FORM VALIDATION
  const validateOwner = () => {
    const errors = {
      owner: validateName(ownerData.owner),

      venue: !ownerData.venue.trim()
        ? "Please enter the venue name."
        : ownerData.venue.trim().length < 3
        ? "Venue name must contain at least 3 characters."
        : "",

      phone: validatePhone(ownerData.phone),

      location: !ownerData.location.trim()
        ? "Please enter the venue location."
        : ownerData.location.trim().length < 3
        ? "Location must contain at least 3 characters."
        : "",

      sport: !ownerData.sport
        ? "Please select a sport facility."
        : ""
    };

    setOwnerErrors(errors);

    return Object.values(errors).every((error) => !error);
  };

  // UPDATE BOOKING FIELD
  const updateBookingField = (field, value) => {
    setBookingData((previous) => ({
      ...previous,
      [field]: value
    }));

    setBookingErrors((previous) => ({
      ...previous,
      [field]: ""
    }));
  };

  // UPDATE OWNER FIELD
  const updateOwnerField = (field, value) => {
    setOwnerData((previous) => ({
      ...previous,
      [field]: value
    }));

    setOwnerErrors((previous) => ({
      ...previous,
      [field]: ""
    }));
  };

  // BOOKING SUBMIT
  const handleBooking = (event) => {
    event.preventDefault();

    if (!booking || !validateBooking()) {
      return;
    }

    setMessage(
      `Booking request submitted for ${bookingData.name.trim()}. This is a demo confirmation only.`
    );

    setBooking(null);
    setBookingData(emptyBooking);
    setBookingErrors({});
  };

  // OWNER SUBMIT
  const handleOwnerSubmit = (event) => {
    event.preventDefault();

    if (!validateOwner()) {
      return;
    }

    setMessage(
      `Thank you ${ownerData.owner.trim()}! Your venue registration request has been received in this demo.`
    );

    setOwnerData(emptyOwner);
    setOwnerErrors({});
  };

  // OPEN BOOKING MODAL
  const openBooking = (venue) => {
    setBooking(venue);
    setBookingData(emptyBooking);
    setBookingErrors({});
    setMessage("");
  };

  // CLOSE BOOKING MODAL
  const closeBooking = () => {
    setBooking(null);
    setBookingData(emptyBooking);
    setBookingErrors({});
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
            aria-label="Toggle navigation"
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
                <a className="btn btn-green" href="#venues">Book Now</a>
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
                <label htmlFor="venueSearch">
                  Search Location or Venue
                </label>

                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-geo-alt"></i>
                  </span>

                  <input
                    id="venueSearch"
                    type="text"
                    className="form-control"
                    placeholder="Enter city or venue name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-md-4">
                <label htmlFor="sportFilter">Select Sport</label>

                <select
                  id="sportFilter"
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
                <button
                  type="button"
                  className="sport-card border-0 p-0 w-100 text-start"
                  onClick={() => {
                    setSelectedSport(sport.name);
                    document.getElementById("venues")?.scrollIntoView({
                      behavior: "smooth"
                    });
                  }}
                >
                  <img src={sport.image} alt={sport.name} />

                  <span className="sport-overlay">
                    <i className={`bi ${sport.icon}`}></i>
                    <h5>{sport.name}</h5>
                    <span>Explore Now →</span>
                  </span>
                </button>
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
                        <i className="bi bi-star-fill"></i>
                        {" "}{venue.rating}
                      </span>
                    </div>

                    <div className="venue-content">
                      <span className="sport-badge">{venue.sport}</span>

                      <h4>{venue.name}</h4>

                      <p>
                        <i className="bi bi-geo-alt"></i>
                        {" "}{venue.location}
                      </p>

                      <div className="venue-bottom">
                        <div>
                          <h5>₹{venue.price}</h5>
                          <small>Starting price / hour</small>
                        </div>

                        <button
                          type="button"
                          className="btn btn-green"
                          onClick={() => openBooking(venue)}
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
                  type="button"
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
              <span className="owner-label">
                FOR TURF & SPORTS OWNERS
              </span>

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

            {/* OWNER FORM */}
            <div className="col-lg-6" id="owner-form">
              <div className="owner-form">
                <h3>List Your Sports Venue</h3>
                <p>Submit your venue details to get started.</p>

                <form noValidate onSubmit={handleOwnerSubmit}>

                  <input
                    className={`form-control mb-3 ${ownerErrors.owner ? "is-invalid" : ""}`}
                    placeholder="Owner Name"
                    value={ownerData.owner}
                    onChange={(e) => updateOwnerField("owner", e.target.value)}
                    aria-label="Owner Name"
                  />
                  {ownerErrors.owner && (
                    <div className="invalid-feedback">{ownerErrors.owner}</div>
                  )}

                  <input
                    className={`form-control mb-3 ${ownerErrors.venue ? "is-invalid" : ""}`}
                    placeholder="Venue / Turf Name"
                    value={ownerData.venue}
                    onChange={(e) => updateOwnerField("venue", e.target.value)}
                    aria-label="Venue / Turf Name"
                  />
                  {ownerErrors.venue && (
                    <div className="invalid-feedback">{ownerErrors.venue}</div>
                  )}

                  <input
                    className={`form-control mb-3 ${ownerErrors.phone ? "is-invalid" : ""}`}
                    type="tel"
                    inputMode="numeric"
                    maxLength="10"
                    placeholder="Contact Number (10 digits)"
                    value={ownerData.phone}
                    onChange={(e) => updateOwnerField(
                      "phone",
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )}
                    aria-label="Contact Number"
                  />
                  {ownerErrors.phone && (
                    <div className="invalid-feedback">{ownerErrors.phone}</div>
                  )}

                  <input
                    className={`form-control mb-3 ${ownerErrors.location ? "is-invalid" : ""}`}
                    placeholder="Venue Location"
                    value={ownerData.location}
                    onChange={(e) => updateOwnerField("location", e.target.value)}
                    aria-label="Venue Location"
                  />
                  {ownerErrors.location && (
                    <div className="invalid-feedback">{ownerErrors.location}</div>
                  )}

                  <select
                    className={`form-select mb-3 ${ownerErrors.sport ? "is-invalid" : ""}`}
                    value={ownerData.sport}
                    onChange={(e) => updateOwnerField("sport", e.target.value)}
                    aria-label="Select Sport Facility"
                  >
                    <option value="">Select Sport Facility</option>

                    {sports.map((sport) => (
                      <option key={sport.name} value={sport.name}>
                        {sport.name}
                      </option>
                    ))}

                    <option value="Multiple Sports">Multiple Sports</option>
                  </select>

                  {ownerErrors.sport && (
                    <div className="invalid-feedback">{ownerErrors.sport}</div>
                  )}

                  <button type="submit" className="btn btn-green w-100">
                    Submit Registration
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BOOKING MODAL */}
      {booking && (
        <div
          className="booking-overlay"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeBooking();
          }}
        >
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bookingTitle"
          >
            <button
              type="button"
              className="close-btn"
              onClick={closeBooking}
              aria-label="Close booking form"
            >
              &times;
            </button>

            <h3 id="bookingTitle">Book Your Venue</h3>

            <p>
              {booking.name} · ₹{booking.price}/hour
            </p>

            <form noValidate onSubmit={handleBooking}>

              <label htmlFor="bookingName">Your Name</label>

              <input
                id="bookingName"
                className={`form-control mb-3 ${bookingErrors.name ? "is-invalid" : ""}`}
                value={bookingData.name}
                onChange={(e) => updateBookingField("name", e.target.value)}
                placeholder="Enter your name"
              />
              {bookingErrors.name && (
                <div className="invalid-feedback">{bookingErrors.name}</div>
              )}

              <label htmlFor="bookingPhone">Contact Number</label>

              <input
                id="bookingPhone"
                className={`form-control mb-3 ${bookingErrors.phone ? "is-invalid" : ""}`}
                type="tel"
                inputMode="numeric"
                maxLength="10"
                value={bookingData.phone}
                onChange={(e) => updateBookingField(
                  "phone",
                  e.target.value.replace(/\D/g, "").slice(0, 10)
                )}
                placeholder="Enter 10-digit contact number"
              />
              {bookingErrors.phone && (
                <div className="invalid-feedback">{bookingErrors.phone}</div>
              )}

              <label htmlFor="bookingDate">Booking Date</label>

              <input
                id="bookingDate"
                className={`form-control mb-3 ${bookingErrors.date ? "is-invalid" : ""}`}
                type="date"
                min={getToday()}
                value={bookingData.date}
                onChange={(e) => updateBookingField("date", e.target.value)}
              />
              {bookingErrors.date && (
                <div className="invalid-feedback">{bookingErrors.date}</div>
              )}

              <label htmlFor="bookingTime">Preferred Time</label>

              <input
                id="bookingTime"
                className={`form-control mb-3 ${bookingErrors.time ? "is-invalid" : ""}`}
                type="time"
                value={bookingData.time}
                onChange={(e) => updateBookingField("time", e.target.value)}
              />
              {bookingErrors.time && (
                <div className="invalid-feedback">{bookingErrors.time}</div>
              )}

              <button type="submit" className="btn btn-green w-100">
                Submit Booking Request
              </button>

            </form>
          </div>
        </div>
      )}

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="alert alert-success alert-dismissible fade show message-alert" role="status">
          {message}

          <button
            type="button"
            className="btn-close"
            onClick={() => setMessage("")}
            aria-label="Close message"
          ></button>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">

          <div className="row g-4">

            <div className="col-md-5">
              <h3>
                <span className="brand-icon">S</span> SPORTIFY
              </h3>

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
              <p>
                <i className="bi bi-envelope"></i>
                {" "}hello@sportify.com
              </p>

              <p>
                <i className="bi bi-geo-alt"></i>
                {" "}Nagpur, Maharashtra
              </p>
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
