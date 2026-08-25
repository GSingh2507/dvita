import React, { createContext, useContext, useState, useEffect } from 'react';
import { getFullCatalog } from '../data/productsData';
import { EDITORIAL_COLLECTIONS } from '../data/collectionsData';
import { STORES_DATA } from '../data/storesData';

const DvitaContext = createContext();

export const DvitaProvider = ({ children }) => {
  const [products] = useState(getFullCatalog());
  const [collections] = useState(EDITORIAL_COLLECTIONS);
  const [stores] = useState(STORES_DATA);

  // Portal view mode: 'storefront' | 'admin' | 'smartMirror'
  const [activeView, setActiveView] = useState('storefront');

  // Active Modals: null | 'search' | 'aiStylist' | 'virtualTryOn' | 'faceShape' | 'filter' | 'compare' | 'pdp' | 'cart' | 'checkout' | 'orderTracker' | 'storeLocator' | 'qrScanner' | 'customerDashboard' | 'askFriend'
  const [activeModal, setActiveModal] = useState(null);

  // Currently selected product for PDP or TryOn
  const [selectedProduct, setSelectedProduct] = useState(products[0]);

  // Cart state
  const [cart, setCart] = useState([
    {
      id: "cart-item-1",
      product: products[0], // DVITA Sorrento Aviator
      selectedColor: products[0].colors[0],
      quantity: 1,
      lensType: "Prescription Blue Protect",
      prescription: { SPH: "-1.50", CYL: "-0.50", AXIS: "90", PD: "63 mm" },
      price: products[0].price + 1200 // frame + lens upgrade
    }
  ]);

  // Wishlist state (array of product IDs)
  const [wishlist, setWishlist] = useState(["dv-sun-001", "dv-sun-002", "dv-eye-001"]);

  // Compare drawer (up to 3 frame objects)
  const [compareList, setCompareList] = useState([products[0], products[1]]);

  // Customer Prescription Vault
  const [userPrescription, setUserPrescription] = useState({
    patientName: "Aarav Sharma",
    doctorName: "Dr. Meera Nambiar (Optometrist)",
    sphRight: "-1.50",
    cylRight: "-0.50",
    axisRight: "90°",
    sphLeft: "-1.25",
    cylLeft: "-0.25",
    axisLeft: "85°",
    pd: "63 mm",
    lastTested: "2026-06-15",
    expiryDate: "2027-06-15"
  });

  // Active Orders history
  const [orders, setOrders] = useState([
    {
      id: "ORD-DV-8842",
      date: "2026-08-22",
      status: "FRAME_ASSEMBLY", // ORDER_PLACED -> PRESCRIPTION_VERIFIED -> LENS_PREPARATION -> FRAME_ASSEMBLY -> QUALITY_CHECK -> SHIPPED -> DELIVERED
      items: [
        { product: products[0], color: "Champagne Gold", price: 4690 }
      ],
      totalAmount: 4690,
      shippingAddress: "Flat 402, Royale Palms, Bandra West, Mumbai 400050",
      trackingNumber: "DV-EXP-992014"
    }
  ]);

  // DVITA Circle Loyalty Profile
  const [userProfile, setUserProfile] = useState({
    name: "Aarav Sharma",
    email: "aarav.sharma@dvita.com",
    phone: "+91 98201 44890",
    circleTier: "DVITA Gold Member",
    rewardPoints: 650,
    faceShape: "Oval",
    stylePreference: "Minimalist Classic",
    savedSizes: "Medium (138-142 mm)"
  });

  // Filter state for catalog listing
  const [filters, setFilters] = useState({
    category: "ALL", // ALL, Sunglasses, Eyeglasses, Kids, Premium
    gender: "ALL",
    shape: "ALL",
    faceShape: "ALL",
    material: "ALL",
    priceMax: 15000,
    polarisedOnly: false,
    uvOnly: false,
    searchQuery: ""
  });

  // Helper Cart actions
  const addToCart = (product, selectedColor, lensType = "Zero Power", lensCost = 0) => {
    const newItem = {
      id: `cart-${Date.now()}`,
      product,
      selectedColor: selectedColor || product.colors[0],
      quantity: 1,
      lensType,
      prescription: lensType.includes("Prescription") ? userPrescription : null,
      price: product.price + lensCost
    };
    setCart(prev => [...prev, newItem]);
    setActiveModal('cart');
  };

  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  // Helper Wishlist actions
  const toggleWishlist = (productId) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Helper Compare actions
  const toggleCompare = (product) => {
    setCompareList(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.filter(p => p.id !== product.id);
      if (prev.length >= 3) return [prev[1], prev[2], product]; // max 3
      return [...prev, product];
    });
  };

  // Open Product Detail Modal
  const openPdp = (product) => {
    setSelectedProduct(product);
    setActiveModal('pdp');
  };

  // Open Virtual Try-On Modal
  const openVirtualTryOn = (product) => {
    setSelectedProduct(product || products[0]);
    setActiveModal('virtualTryOn');
  };

  // Place New Order
  const createOrder = (cartItems, total) => {
    const newOrder = {
      id: `ORD-DV-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().substring(0, 10),
      status: "ORDER_PLACED",
      items: cartItems,
      totalAmount: total,
      shippingAddress: "Flat 402, Royale Palms, Bandra West, Mumbai 400050",
      trackingNumber: `DV-EXP-${Math.floor(100000 + Math.random() * 900000)}`
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setActiveModal('orderTracker');
  };

  return (
    <DvitaContext.Provider value={{
      products,
      collections,
      stores,
      activeView,
      setActiveView,
      activeModal,
      setActiveModal,
      selectedProduct,
      setSelectedProduct,
      cart,
      addToCart,
      removeFromCart,
      wishlist,
      toggleWishlist,
      compareList,
      toggleCompare,
      userPrescription,
      setUserPrescription,
      orders,
      createOrder,
      userProfile,
      setUserProfile,
      filters,
      setFilters,
      openPdp,
      openVirtualTryOn
    }}>
      {children}
    </DvitaContext.Provider>
  );
};

export const useDvita = () => useContext(DvitaContext);
