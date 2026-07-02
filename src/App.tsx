import { useState, useEffect } from "react";
import Navbar from "./navbar";
import MenuSection from "./Menusection";
import Hero from "./Hero";
import ContactForm from "./ContactForm";
import DailySpecials from "./DailySpecial";
import Events from "./Events";
import Footer from "./Footer";
import Gallery from "./Gallery";
import NewsletterLoyalty from "./NewsLetterLoyality";
import Reservation from "./Reservation";
import SocialMedia from "./SocialMedia";
import Testimonials from "./Testimonial";
import AboutUs from "./About";
import Special from "./special";
import MobileNavbar from "./MobileNavbar";
import Signin from "./signin";
import Signup from "./Signup";
import UserProfile from "./Profile";
import OrderCart from "./OrderCart";
import { saveOrder, getOrders } from "./api/orderApi";

export default function App() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignup] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [user, setUser] = useState({ name: "", email: "" });

  const [orders, setOrders] = useState<any[]>([]);
  const [reservations, setReservations] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [favourites, setFavourites] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [newsletter, setNewsletter] = useState(false);
  const [activeMenuCat, setActiveMenuCat] = useState(0);
  const [showCart, setShowCart] = useState(false);
const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  // ========================
  // 🔥 LOAD DATA (ON START)
  // ========================
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    const savedReservations = localStorage.getItem("reservations");
    const savedOrders = localStorage.getItem("orders");

      // ✅ Auto Login
  if (token && savedUser) {
    setUser(JSON.parse(savedUser));
  }

if (savedOrders) {
  setOrders(JSON.parse(savedOrders));
}

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      
    }

    if (savedReservations) {
      setReservations(JSON.parse(savedReservations));
    }
  }, []);
  

  // ========================
  // 🔥 SAVE USER
  // ========================
  useEffect(() => {
    if (user?.email) {
      localStorage.setItem("user", JSON.stringify(user));
    }
  }, [user]);

  // ========================
  // 🔥 SAVE RESERVATIONS
  // ========================
  useEffect(() => {
    localStorage.setItem("reservations", JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
  localStorage.setItem("orders", JSON.stringify(orders));
}, [orders]);

  // ========================
  // 🔥 ADD RESERVATION
  // ========================
  const addReservation = (reservation: any) => {
    setReservations((prev) => [...prev, reservation]);
  };

 // ✅ ADD TO CART
const addToCart = (name: string) => {
  setAddedItems((prev) => ({
    ...prev,
    [name]: true,
  }));
};

// ✅ ORDER HANDLER
const addOrder = async (order: any) => {
  try {
    await saveOrder(order);

    setOrders((prev) => [...prev, order]);

    localStorage.setItem(
      "orders",
      JSON.stringify([...orders, order])
    );

  } catch (error) {
    console.log(error);
    alert("Unable to save order.");
  }
};

getOrders()
  .then((data) => {
    setOrders(data);
  })
  .catch((err) => console.log(err));


const removeOrder = (index: number) => {
  const updated = orders.filter((_, i) => i !== index);

  setOrders(updated);
  localStorage.setItem("orders", JSON.stringify(updated));
};

const placeOrder = () => {
  alert("🎉 Thank you! Your order has been placed.");

  setOrders([]);
  localStorage.removeItem("orders");

  setShowCart(false);
};
  return (
    <div>
      {/* NAVBAR */}
      <div className="desktop-only">
        <Navbar
  user={user}
  onProfile={() => setShowProfile(true)}
  onSignIn={() => setShowSignIn(true)}
  onSignup={() => setShowSignup(true)}
/>
      </div>

      <div className="mobile-only">
        <MobileNavbar
          onSignIn={() => setShowSignIn(true)}
          onSignup={() => setShowSignup(true)}
        />
      </div>

      {/* HERO */}
      <Hero
        heroLoaded={true}
        scrollTo={(id) =>
          document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
          })
        }
        onVideoOpen={() => alert("Video Coming Soon!")}
      />

      <DailySpecials />
      <Events
  scrollTo={(id) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    })
  }
/>
      <Gallery />
      <NewsletterLoyalty />

      <Reservation onReserve={addReservation} />

      <Testimonials />

      <MenuSection
  activeMenuCat={activeMenuCat}
  setActiveMenuCat={setActiveMenuCat}
  addedItems={addedItems}
  addToCart={addToCart}
  onOrder={addOrder}
  onOrderClick={() => setShowCart(true)}
/>

      <Special />
      <AboutUs />
      <ContactForm />
      <SocialMedia />

      <Footer
        scrollTo={(id) =>
          document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
          })
        }
      />

      {/* SIGN IN */}
      {showSignIn && (
        <Signin
          onClose={() => setShowSignIn(false)}
          onSignup={() => {
            setShowSignIn(false);
            setShowSignup(true);
          }}
          onLogin={(loggedUser: any) => {
            setUser(loggedUser);
            setShowSignIn(false);
          }}
        />
      )}

      {/* SIGN UP */}
      {showSignUp && (
        <Signup
          onClose={() => setShowSignup(false)}
          onSignin={() => {
            setShowSignup(false);
            setShowSignIn(true);
          }}
        />
      )}

      {/* PROFILE */}
      {showProfile && (
      <UserProfile
  user={user}
  reservations={reservations}
  orders={orders}
  reviews={reviews}
  favourites={favourites}
  newsletter={newsletter}
  messages={messages}
  onClose={() => setShowProfile(false)}
  onLogout={() => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser({
      name: "",
      email: "",
    });

    setShowProfile(false);
  }}
/>
      )}

      {showCart && (
  <OrderCart
    orders={orders}
    onClose={() => setShowCart(false)}
    onRemove={removeOrder}
    onPlaceOrder={placeOrder}
  />
)}
    </div>
  );
}