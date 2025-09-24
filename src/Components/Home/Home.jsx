import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Banner from '../Banner/Banner'
import Products from '../Products/Products'
import Cart from '../Cart/Cart'
import Wishlisht from '../Wishlisht/Wishlisht'
import OrderSummary from '../OrderSummary/OrderSummary'
import OrderPlace from '../OrderPlace/OrderPlace'

const Home = () => {

  const [searchTerm, setSearchTerm] = useState('')
  const [isScrolled, setIsScrolled] = useState('')
  const [activePanel, setActivePanel] = useState(false)
  const [orderSummary, setOrderSummary] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])

  // SUB CALCULATION
  const subTotal = cart.reduce((acc, item)=> acc + item.price * item.quantity,0)
  const totalItem = cart.reduce((acc, item)=> acc + item.quantity,0)
  const shippingFee = totalItem * 2
  const orderTotal = subTotal + shippingFee

  // NAVBAR SHADOW EFFECT
  useEffect(() => {
    const changeNavbar = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', changeNavbar);
  
    return () => {
      window.removeEventListener('scroll', changeNavbar);
    };
  }, []);
  

  // INPUT FOCUS SCROLL
  const handleScroll = () => {
    const section = document.getElementById('product-section')
    if (section) {
      section.scrollIntoView({behavior:"smooth"})
    }
  }

  // CART & WISHLIST SHOW FUNCTION
  const handlePanel = (tabName) => {
    setActivePanel(prev=>(
       prev === tabName ? null : tabName
    ))
  }

  // CART CLOSE FUNCTION
  const closePanel = () => setActivePanel(null)

  // ADD TO CART
  const addToCart = (curElem) => {
    const alreadyAdded = cart.find(item => item.id === curElem.id);
    if (alreadyAdded) {
      alert('Item Already Added in Cart');
      return; // ✅ Don't add duplicate
    }
  
    setCart([...cart, {...curElem, quantity: 1}]);
  };

  // REMOVE CART ITEMS
  const removeItems = (curElem) => {
    setCart(cart.filter(item => item.id !== curElem.id))
  }

  // PROUCT INCREAMENT
  const quantityInc = (curElem) => {
    setCart(cart.map(item =>
       item.id === curElem.id ? {...item, quantity: item.quantity + 1} : item
      ))
  }

  const quantityDec = (curElem) => {
    setCart(cart.map(item =>
       item.id === curElem.id && item.quantity > 1 ?
       {...item, quantity: item.quantity - 1} : item
      ))
  }

  // ADD TO WHISHLIST
  const addToWishlist = (curElem) => {
     setWishlist([...wishlist, curElem])
  }


  return (
    <>
     <Navbar 
      handleScroll={handleScroll} 
      setSearchTerm={setSearchTerm} 
      isScrolled={isScrolled}
      handlePanel={handlePanel}
      totalItem={totalItem}
      />

     <Banner />

     <Products 
      searchTerm={searchTerm} 
      addToCart={addToCart}
      addToWishlist={addToWishlist}
      />

     <Cart 
      activePanel={activePanel} 
      closePanel={closePanel} 
      cart={cart}
      removeItems={removeItems}
      quantityInc={quantityInc}
      quantityDec={quantityDec}
      subTotal={subTotal}
      shippingFee={shippingFee}
      orderTotal={orderTotal}
      setOrderSummary={setOrderSummary}
      />

     <Wishlisht 
      activePanel={activePanel} 
      closePanel={closePanel}
      wishlist={wishlist}
      />

      {
      orderSummary &&
      <OrderSummary 
      cart={cart}
      setCart={setCart}
      subTotal={subTotal}
      shippingFee={shippingFee}
      orderTotal={orderTotal}
      setOrderPlaced={setOrderPlaced}
      setOrderSummary={setOrderSummary}
      />
      }

      {
      orderPlaced && 
      <OrderPlace 
      setOrderPlaced={setOrderPlaced}
      />
      }
    </>
  )
}

export default Home