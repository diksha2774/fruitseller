/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== SHADOW HEADER ===============*/
const shadowHeader = () =>{
    const header = document.getElementById('header')
    // When the scroll is greater than 50 viewport height, add the shadow-header class to the header tag
    this.scrollY >= 50 ? header.classList.add('shadow-header') 
                        : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () =>{
	const scrollUp = document.getElementById('scroll-up')
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
	this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						: scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')
    
const scrollActive = () =>{
  	const scrollY = window.pageYOffset

	sections.forEach(current =>{
		const sectionHeight = current.offsetHeight,
			  sectionTop = current.offsetTop - 58,
			  sectionId = current.getAttribute('id'),
			  sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

		if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
			sectionsClass.classList.add('active-link')
		}else{
			sectionsClass.classList.remove('active-link')
		}						
	})
}
window.addEventListener('scroll', scrollActive)

/*=============== DARK LIGHT THEME ===============*/ 
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

// We validate if the user previously chose a topic
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
if(themeButton){
    themeButton.addEventListener('click', () => {
        // Add or remove the dark / icon theme
        document.body.classList.toggle(darkTheme)
        themeButton.classList.toggle(iconTheme)
        // We save the theme and the current icon that the user chose
        localStorage.setItem('selected-theme', getCurrentTheme())
        localStorage.setItem('selected-icon', getCurrentIcon())
    })
}

/*=============== LOGIN FUNCTIONALITY ===============*/
const loginButton = document.getElementById('login-button')
const loginModal = document.getElementById('login-modal')
const registerModal = document.getElementById('register-modal')
const loginClose = document.getElementById('login-close')
const registerClose = document.getElementById('register-close')
const showRegister = document.getElementById('show-register')
const showLogin = document.getElementById('show-login')
const loginForm = document.getElementById('login-form')
const registerForm = document.getElementById('register-form')

// Show login modal
if(loginButton){
    loginButton.addEventListener('click', () => {
        if(isUserLoggedIn()){
            logout()
        } else {
            loginModal.classList.add('show-modal')
        }
    })
}

// Close modals
if(loginClose){
    loginClose.addEventListener('click', () => {
        loginModal.classList.remove('show-modal')
    })
}

if(registerClose){
    registerClose.addEventListener('click', () => {
        registerModal.classList.remove('show-modal')
    })
}

// Switch between login and register
if(showRegister){
    showRegister.addEventListener('click', (e) => {
        e.preventDefault()
        loginModal.classList.remove('show-modal')
        registerModal.classList.add('show-modal')
    })
}

if(showLogin){
    showLogin.addEventListener('click', (e) => {
        e.preventDefault()
        registerModal.classList.remove('show-modal')
        loginModal.classList.add('show-modal')
    })
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if(e.target === loginModal){
        loginModal.classList.remove('show-modal')
    }
    if(e.target === registerModal){
        registerModal.classList.remove('show-modal')
    }
    if(e.target === cartModal){
        cartModal.classList.remove('show-modal')
    }
})

// Login form submission
if(loginForm){
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault()
        const email = document.getElementById('login-email').value
        const password = document.getElementById('login-password').value
        
        if(login(email, password)){
            loginModal.classList.remove('show-modal')
            showSuccessMessage('Login successful!')
            updateLoginButton()
        } else {
            showErrorMessage('Invalid email or password!')
        }
    })
}

// Register form submission
if(registerForm){
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault()
        const name = document.getElementById('register-name').value
        const email = document.getElementById('register-email').value
        const password = document.getElementById('register-password').value
        const confirmPassword = document.getElementById('register-confirm').value
        
        if(password !== confirmPassword){
            showErrorMessage('Passwords do not match!')
            return
        }
        
        if(register(name, email, password)){
            registerModal.classList.remove('show-modal')
            showSuccessMessage('Registration successful! Please login.')
        } else {
            showErrorMessage('Email already exists!')
        }
    })
}

// User management functions
function register(name, email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    // Check if user already exists
    if(users.find(user => user.email === email)){
        return false
    }
    
    // Add new user
    users.push({
        id: Date.now(),
        name: name,
        email: email,
        password: password // In real app, this should be hashed
    })
    
    localStorage.setItem('users', JSON.stringify(users))
    return true
}

function login(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => u.email === email && u.password === password)
    
    if(user){
        localStorage.setItem('currentUser', JSON.stringify(user))
        return true
    }
    
    return false
}

function logout() {
    localStorage.removeItem('currentUser')
    updateLoginButton()
    // Clear cart on logout
    localStorage.removeItem('cart')
    updateCartCount()
    updateCartDisplay()
    showSuccessMessage('Logged out successfully!')
}

function isUserLoggedIn() {
    return localStorage.getItem('currentUser') !== null
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'))
}

function updateLoginButton() {
    const loginButton = document.getElementById('login-button')
    const icon = loginButton.querySelector('i')
    
    if(isUserLoggedIn()){
        const user = getCurrentUser()
        icon.className = 'ri-user-fill'
        loginButton.title = `Logged in as ${user.name} - Click to logout`
    } else {
        icon.className = 'ri-user-line'
        loginButton.title = 'Login'
    }
}

/*=============== CART FUNCTIONALITY ===============*/
const cartButton = document.getElementById('cart-button')
const cartModal = document.getElementById('cart-modal')
const cartClose = document.getElementById('cart-close')
const addToCartButtons = document.querySelectorAll('.add-to-cart')
const cartCount = document.getElementById('cart-count')
const cartItems = document.getElementById('cart-items')
const cartEmpty = document.getElementById('cart-empty')
const cartFooter = document.getElementById('cart-footer')
const cartTotal = document.getElementById('cart-total')

// Show cart modal
if(cartButton){
    cartButton.addEventListener('click', () => {
        cartModal.classList.add('show-modal')
        updateCartDisplay()
    })
}

// Close cart modal
if(cartClose){
    cartClose.addEventListener('click', () => {
        cartModal.classList.remove('show-modal')
    })
}

// Add to cart functionality
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        if(!isUserLoggedIn()){
            showErrorMessage('Please login to add items to cart!')
            loginModal.classList.add('show-modal')
            return
        }
        
        const name = button.getAttribute('data-name')
        const price = parseFloat(button.getAttribute('data-price'))
        const image = button.getAttribute('data-image')
        
        addToCart({
            id: Date.now(),
            name: name,
            price: price,
            image: image,
            quantity: 1
        })
        
        showSuccessMessage(`${name} added to cart!`)
    })
})

// Cart management functions
function addToCart(item) {
    let cart = getCart()
    
    // Check if item already exists in cart
    const existingItem = cart.find(cartItem => cartItem.name === item.name)
    
    if(existingItem){
        existingItem.quantity += 1
    } else {
        cart.push(item)
    }
    
    saveCart(cart)
    updateCartCount()
}

function removeFromCart(itemName) {
    let cart = getCart()
    cart = cart.filter(item => item.name !== itemName)
    saveCart(cart)
    updateCartCount()
    updateCartDisplay()
}

function updateQuantity(itemName, newQuantity) {
    if(newQuantity <= 0){
        removeFromCart(itemName)
        return
    }
    
    let cart = getCart()
    const item = cart.find(cartItem => cartItem.name === itemName)
    
    if(item){
        item.quantity = newQuantity
        saveCart(cart)
        updateCartCount()
        updateCartDisplay()
    }
}

function getCart() {
    if(!isUserLoggedIn()) return []
    const user = getCurrentUser()
    return JSON.parse(localStorage.getItem(`cart_${user.id}`) || '[]')
}

function saveCart(cart) {
    if(!isUserLoggedIn()) return
    const user = getCurrentUser()
    localStorage.setItem(`cart_${user.id}`, JSON.stringify(cart))
}

function updateCartCount() {
    const cart = getCart()
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    cartCount.textContent = totalItems
}

function updateCartDisplay() {
    const cart = getCart()
    
    if(cart.length === 0){
        cartEmpty.style.display = 'block'
        cartFooter.style.display = 'none'
        cartItems.innerHTML = ''
        return
    }
    
    cartEmpty.style.display = 'none'
    cartFooter.style.display = 'block'
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart__item">
            <img src="${item.image}" alt="${item.name}" class="cart__img">
            <div class="cart__details">
                <h4>${item.name}</h4>
                <span>$${item.price.toFixed(2)}</span>
            </div>
            <div class="cart__quantity">
                <button class="cart__quantity-btn" onclick="updateQuantity('${item.name}', ${item.quantity - 1})">
                    <i class="ri-subtract-line"></i>
                </button>
                <span class="cart__quantity-number">${item.quantity}</span>
                <button class="cart__quantity-btn" onclick="updateQuantity('${item.name}', ${item.quantity + 1})">
                    <i class="ri-add-line"></i>
                </button>
            </div>
            <button class="cart__remove" onclick="removeFromCart('${item.name}')">
                <i class="ri-close-line"></i>
            </button>
        </div>
    `).join('')
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    cartTotal.textContent = total.toFixed(2)
}

// Checkout functionality
const checkoutButton = document.querySelector('.cart__checkout')
if(checkoutButton){
    checkoutButton.addEventListener('click', () => {
        const cart = getCart()
        if(cart.length === 0) return
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        
        // In a real app, this would redirect to payment page
        alert(`Order placed successfully!\nTotal: $${total.toFixed(2)}\nThank you for your purchase!`)
        
        // Clear cart after checkout
        saveCart([])
        updateCartCount()
        updateCartDisplay()
        cartModal.classList.remove('show-modal')
    })
}

// Utility functions
function showSuccessMessage(message) {
    // Create a simple toast notification
    const toast = document.createElement('div')
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, var(--first-color), var(--first-color-alt));
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 10000;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `
    toast.textContent = message
    document.body.appendChild(toast)
    
    setTimeout(() => {
        toast.remove()
    }, 3000)
}

function showErrorMessage(message) {
    const toast = document.createElement('div')
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff4757;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 10000;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `
    toast.textContent = message
    document.body.appendChild(toast)
    
    setTimeout(() => {
        toast.remove()
    }, 3000)
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    updateLoginButton()
    updateCartCount()
})

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
})

sr.reveal('.home__data, .enjoy__container, .about__data, .join__content')
sr.reveal('.home__img', {delay: 600, origin: 'bottom'})
sr.reveal('.enjoy__card, .popular__card', {interval: 100})
sr.reveal('.about__img', {origin: 'right'})
