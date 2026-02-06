import { useState, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef } from "react";

interface FormData {
  name: string;
  phone: string;
  message: string;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  time: string;
  review: string;
  highlight: string;
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  isPopular: boolean;
  image: string;
}

const App = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    message: "",
  });

  const [activeGallery, setActiveGallery] = useState("All");
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref);

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", phone: "", message: "" });
  };

  const reviews: Review[] = [
    {
      id: 1,
      name: "Daniel T.",
      rating: 5,
      time: "1 week ago",
      review:
        "Very good, the meat taste is one of the best in Addis, fair prices, big portions.",
      highlight: "Best Meat in Addis",
    },
    {
      id: 2,
      name: "Eleni M.",
      rating: 5,
      time: "3 days ago",
      review:
        "Delicious food with excellent service, best place around Saris for smoothies, shakes, and burgers. Clean and safe food.",
      highlight: "Excellent Service",
    },
    {
      id: 3,
      name: "Samuel K.",
      rating: 5,
      time: "2 weeks ago",
      review:
        "Very delicious food, clean environment, and friendly staff. Highly recommended!",
      highlight: "Clean Environment",
    },
    {
      id: 4,
      name: "Tigist A.",
      rating: 5,
      time: "1 month ago",
      review:
        "The burgers are amazing! Fresh ingredients and perfect seasoning every time.",
      highlight: "Amazing Burgers",
    },
    {
      id: 5,
      name: "Michael G.",
      rating: 5,
      time: "2 days ago",
      review:
        "Great value for money. Portions are huge and everything tastes fresh.",
      highlight: "Great Value",
    },
    {
      id: 6,
      name: "Ruth B.",
      rating: 5,
      time: "3 weeks ago",
      review:
        "My family's favorite spot! The kids love the milkshakes and fries.",
      highlight: "Family Favorite",
    },
  ];

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Special Burger with French Fries",
      description:
        "Juicy beef patty with special sauce, fresh vegetables, served with golden crispy fries",
      price: "ETB 320",
      category: "Burgers",
      isPopular: true,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      name: "Club Sandwich with French Fries",
      description:
        "Triple-decker sandwich with turkey, bacon, lettuce, tomato, and mayo, served with fries",
      price: "ETB 280",
      category: "Sandwiches",
      isPopular: true,
      image:
        "https://images.unsplash.com/photo-1512158162824-d5b2d66b3bad?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 3,
      name: "Creamy Milkshakes",
      description:
        "Rich, creamy milkshakes in chocolate, vanilla, strawberry, and caramel flavors",
      price: "ETB 150",
      category: "Drinks",
      isPopular: true,
      image:
        "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 4,
      name: "Pepperoni Pizza",
      description:
        "Classic pizza with spicy pepperoni, mozzarella, and our signature tomato sauce",
      price: "ETB 350",
      category: "Pizza",
      isPopular: true,
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 5,
      name: "Crispy Chicken Burger",
      description:
        "Crispy fried chicken fillet with coleslaw and special burger sauce",
      price: "ETB 290",
      category: "Burgers",
      isPopular: false,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 6,
      name: "Loaded Fries",
      description:
        "Golden fries loaded with cheese, bacon bits, and our special seasoning",
      price: "ETB 180",
      category: "Sides",
      isPopular: true,
      image:
        "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 7,
      name: "BBQ Chicken Pizza",
      description:
        "Grilled chicken, red onions, bell peppers with smoky BBQ sauce",
      price: "ETB 380",
      category: "Pizza",
      isPopular: false,
      image:
        "https://images.unsplash.com/photo-1593246049226-ded77bf90326?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 8,
      name: "Fresh Fruit Smoothies",
      description: "Blended seasonal fruits with yogurt or ice cream",
      price: "ETB 160",
      category: "Drinks",
      isPopular: false,
      image:
        "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=800&auto=format&fit=crop&q=80",
    },
  ];

  const galleryItems = [
    {
      id: 1,
      category: "Food & Drink",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=60",
      title: "Signature Pizza",
    },
    {
      id: 2,
      category: "Food & Drink",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=60",
      title: "Premium Burger",
    },
    {
      id: 3,
      category: "Vibe",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=60",
      title: "Restaurant Interior",
    },
    {
      id: 4,
      category: "French Fries",
      image:
        "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=600&auto=format&fit=crop&q=60",
      title: "Crispy Fries",
    },
    {
      id: 5,
      category: "Food & Drink",
      image:
        "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=60",
      title: "Creamy Milkshake",
    },
    {
      id: 6,
      category: "Vibe",
      image:
        "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&auto=format&fit=crop&q=60",
      title: "Cozy Atmosphere",
    },
    {
      id: 7,
      category: "French Fries",
      image:
        "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&auto=format&fit=crop&q=60",
      title: "Loaded Fries",
    },
    {
      id: 8,
      category: "Food & Drink",
      image:
        "https://images.unsplash.com/photo-1512158162824-d5b2d66b3bad?w=600&auto=format&fit=crop&q=60",
      title: "Club Sandwich",
    },
  ];

  const galleryCategories = ["All", "Food & Drink", "Vibe", "French Fries"];
  const services = ["Dine-in", "Takeaway"];

  const filteredGalleryItems =
    activeGallery === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeGallery);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Animated Pizza Slices Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute opacity-5"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${60 + Math.random() * 60}px`,
            }}
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="text-4xl">🍕</div>
          </motion.div>
        ))}
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-orange-100"
      >
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              className="flex items-center group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">P</span>
                </div>
                <motion.div
                  className="absolute -inset-2 border border-orange-300 rounded-xl"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </div>
              <div className="ml-4">
                <h1 className="text-xl font-bold bg-gradient-to-r from-red-700 to-orange-600 bg-clip-text text-transparent">
                  Paradise Pizzeria
                </h1>
                <p className="text-xs text-orange-600">& Burger | Saris</p>
              </div>
            </motion.div>

            <div className="hidden md:flex space-x-6">
              {["Home", "About", "Menu", "Reviews", "Gallery", "Contact"].map(
                (item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="relative text-gray-700 hover:text-red-600 font-medium group"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -2 }}
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-full transition-all duration-300"></span>
                  </motion.a>
                ),
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden text-red-600"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/80 via-orange-900/70 to-red-800/60 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80')",
          }}
        ></div>

        <div className="container mx-auto px-4 sm:px-6 text-center relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-8"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <motion.svg
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: i * 0.1, type: "spring" }}
                    className="w-6 h-6 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </div>
              <span className="text-white font-bold text-lg">
                5.0 • 8 Reviews
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight"
            >
              <span className="block">Paradise</span>
              <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mt-4 tracking-wider">
                Pizzeria & Burger
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="text-xl sm:text-2xl text-orange-100 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              ፓራዳይዝ ፒዛና በርገር | ስሪስ
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="text-lg sm:text-xl text-orange-50 mb-12 max-w-xl mx-auto leading-relaxed"
            >
              Where every bite feels like paradise
            </motion.p>

            {/* Services Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              {services.map((service, index) => (
                <motion.span
                  key={service}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="px-4 py-2 bg-white/30 backdrop-blur-sm rounded-full text-white text-sm font-medium"
                >
                  {service}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 sm:px-12 py-3 sm:py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-bold text-lg overflow-hidden shadow-2xl"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                  View Menu
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-700 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 sm:px-12 py-3 sm:py-4 bg-transparent border-2 border-white/80 text-white rounded-full font-bold text-lg overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                  Get Directions
                </span>
                <div className="absolute inset-0 bg-white/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          >
            <div className="w-8 h-14 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-orange-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-16 sm:py-20 relative overflow-hidden bg-white"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-800 mb-4">
              Welcome to <span className="text-orange-600">Paradise</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&auto=format&fit=crop&q=60"
                  alt="Paradise Pizzeria Interior"
                  className="w-full h-[400px] sm:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-2xl"
              >
                <div className="text-center">
                  <div className="text-2xl font-black text-red-800">5.0★</div>
                  <div className="text-sm text-orange-600">Customer Rating</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
                Your Favorite Spot Around{" "}
                <span className="text-red-600">Saris</span>
              </h3>

              <p className="text-gray-600 mb-6 leading-relaxed">
                At Paradise Pizzeria & Burger, we're committed to serving
                delicious food in a clean and safe environment with friendly
                service that makes you feel right at home.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full mr-4">
                    <svg
                      className="w-5 h-5 text-red-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Delicious Food</h4>
                    <p className="text-gray-600">
                      Fresh ingredients, perfect seasoning every time
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-orange-100 p-2 rounded-full mr-4">
                    <svg
                      className="w-5 h-5 text-orange-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">
                      Clean & Safe Environment
                    </h4>
                    <p className="text-gray-600">
                      Spotless kitchen, comfortable dining area
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-yellow-100 p-2 rounded-full mr-4">
                    <svg
                      className="w-5 h-5 text-yellow-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">
                      Friendly Service
                    </h4>
                    <p className="text-gray-600">
                      Warm hospitality and attentive staff
                    </p>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
              >
                Visit Us Today
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section
        id="menu"
        className="py-16 sm:py-20 bg-gradient-to-b from-orange-50 to-white"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-800 mb-4">
              Menu <span className="text-orange-600">Highlights</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-4">
              Discover our most popular dishes that keep customers coming back
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-orange-100"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.isPopular && (
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg">
                        POPULAR
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 rounded-full text-xs font-bold bg-white/90 text-red-800 shadow-md">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-gray-800 group-hover:text-red-600 transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    <span className="text-lg font-black bg-gradient-to-r from-red-700 to-orange-600 bg-clip-text text-transparent">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {item.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-red-600 to-orange-500 text-white hover:shadow-lg transition-all"
                  >
                    Order Now
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-3 bg-gradient-to-r from-red-700 to-orange-600 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              View Full Menu
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-orange-50 px-6 py-3 rounded-full shadow-lg mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-yellow-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-2xl font-black text-red-800">5.0</span>
              <span className="text-orange-600">(8 reviews)</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-800 mb-6">
              What Our <span className="text-orange-600">Customers</span> Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied
              customers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 border border-orange-100"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-orange-500 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-md mr-4">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{review.name}</h4>
                    <div className="flex items-center">
                      {[...Array(review.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-yellow-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="text-gray-500 text-sm ml-2">
                        {review.time}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700 mb-3">
                    {review.highlight}
                  </span>
                  <p className="text-gray-700 italic">"{review.review}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="py-16 sm:py-20 bg-gradient-to-b from-orange-50 to-white"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-800 mb-4">
              Our <span className="text-orange-600">Gallery</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-4">
              A glimpse into the Paradise experience
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
          </motion.div>

          {/* Gallery Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {galleryCategories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveGallery(category)}
                className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeGallery === category
                    ? "bg-gradient-to-r from-red-700 to-orange-600 text-white shadow-lg"
                    : "bg-white text-gray-700 shadow-md hover:shadow-lg border border-orange-100"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredGalleryItems.slice(0, 8).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white border border-orange-100">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90" />

                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-orange-700 shadow">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="backdrop-blur-sm bg-white/15 border border-white/20 rounded-xl p-3 text-white">
                      <p className="text-sm uppercase tracking-wider text-white/80">
                        Paradise Moment
                      </p>
                      <p className="text-lg font-semibold leading-tight">
                        {item.title}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-2 text-xs text-white/80">
                          <span className="w-2 h-2 rounded-full bg-teal-400" />
                          <span>Fresh • Crafted</span>
                        </div>
                        <button className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/90 text-orange-700 hover:bg-white transition">
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <button className="text-red-700 hover:text-red-800 font-medium flex items-center justify-center mx-auto space-x-2">
              <span>View More Photos</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Location Info */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-red-800 mb-6">
                Find <span className="text-orange-600">Our Restaurant</span>
              </h2>

              <div className="bg-orange-50 rounded-xl p-6 shadow-lg mb-6">
                <div className="space-y-5">
                  <div className="flex items-start">
                    <div className="bg-red-100 p-3 rounded-full mr-4">
                      <svg
                        className="w-5 h-5 text-red-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-lg mb-1">
                        Address
                      </h4>
                      <p className="text-gray-700">
                        XQ36+2P3, Unnamed Road, Addis Ababa
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Near Saris area
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-orange-100 p-3 rounded-full mr-4">
                      <svg
                        className="w-5 h-5 text-orange-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-lg mb-1">
                        Opening Hours
                      </h4>
                      <p className="text-gray-700">Open · Closes at 9:00 PM</p>
                      <p className="text-sm text-gray-500 mt-1">Every day</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-yellow-100 p-3 rounded-full mr-4">
                      <svg
                        className="w-5 h-5 text-yellow-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-lg mb-1">
                        Phone Number
                      </h4>
                      <p className="text-2xl font-black text-red-800">
                        091 131 4944
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Call for orders & reservations
                      </p>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  Get Directions
                </motion.button>
              </div>

              {/* Map */}
              <div className="rounded-xl overflow-hidden shadow-lg border border-teal-200 bg-teal-900/5">
                <div className="aspect-[4/3] relative">
                  <iframe
                    title="Paradise Pizzeria Location"
                    className="absolute inset-0 w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15764.851556241832!2d38.742742287158194!3d8.952521100000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b83d8eacf0f33%3A0x490c96d4db17ff86!2zUGFyYWRpc2UgUGl6emVyaWEgJiBCdXJnZXIgfCBTYXJpcyB8IOGNk-GIq-GLs-GLreGLnSDhjZLhi5vhipMg4Ymg4Yit4YyI4YitIHwg4Yi14Yiq4Yi1!5e0!3m2!1sen!2set!4v1770382756872!5m2!1sen!2set"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute inset-0 bg-teal-500/20 mix-blend-multiply pointer-events-none" />
                  <div className="absolute bottom-4 left-4 bg-teal-900/80 text-white text-xs sm:text-sm px-3 py-2 rounded-lg backdrop-blur">
                    Paradise Pizzeria · Saris, Addis Ababa
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-red-800 mb-2">
                Contact Us
              </h3>
              <p className="text-gray-600 mb-6">We'd love to hear from you</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-orange-50 border border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-orange-50 border border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                    placeholder="Your phone number"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-orange-50 border border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
                    placeholder="Your message"
                    required
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-gradient-to-r from-red-700 to-orange-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  Send Message
                </motion.button>
              </form>

              <div className="mt-6 pt-6 border-t border-orange-200">
                <p className="text-center text-gray-600">
                  📞 Call us at{" "}
                  <span className="font-bold text-red-700">091 131 4944</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-red-900 to-orange-800 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold">P</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold">Paradise Pizzeria</h2>
                  <p className="text-sm text-orange-200">& Burger | Saris</p>
                </div>
              </div>
              <p className="text-orange-100 text-sm leading-relaxed">
                ፓራዳይዝ ፒዛና በርገር | ስሪስ
              </p>
              <p className="text-orange-100 text-sm mt-2">
                Where every bite feels like paradise
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold mb-4">Contact Info</h3>
              <div className="space-y-3">
                <p className="flex items-center">
                  <span className="mr-2">📍</span>
                  XQ36+2P3, Unnamed Road, Addis Ababa
                </p>
                <p className="flex items-center">
                  <span className="mr-2">📞</span>
                  091 131 4944
                </p>
                <p className="flex items-center">
                  <span className="mr-2">⏰</span>
                  Open · Closes 9:00 PM
                </p>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-bold mb-4">Services</h3>
              <div className="space-y-2">
                {services.map((service) => (
                  <div key={service} className="flex items-center">
                    <div className="w-2 h-2 bg-orange-400 rounded-full mr-2"></div>
                    <span>{service}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <div className="flex items-center">
                  <div className="flex mr-2">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm">5.0 (8 reviews)</span>
                </div>
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-lg font-bold mb-4">Follow Us</h3>
              <div className="flex space-x-3">
                {["Instagram", "Facebook", "Telegram"].map((social) => (
                  <div
                    key={social}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <span className="font-bold text-sm">
                      {social.charAt(0)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6 text-center">
            <p className="text-orange-100">
              © {new Date().getFullYear()} Paradise Pizzeria & Burger | Saris.
              All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
