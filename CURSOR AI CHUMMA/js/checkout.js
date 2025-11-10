// Checkout Process Management

let currentStep = 1;
const totalSteps = 3;

// Initialize checkout page
function initCheckout() {
    const cart = getCart();
    
    // Redirect to cart if empty
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    updateOrderSummary();
    setupCheckoutForm();
    updateStepDisplay();
}

// Setup checkout form handlers
function setupCheckoutForm() {
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (validateCurrentStep()) {
                goToNextStep();
            }
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToPreviousStep();
        });
    }
    
    if (submitBtn) {
        submitBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (validateCurrentStep()) {
                submitOrder();
            }
        });
    }
    
    // Payment method change handler
    paymentMethods.forEach(method => {
        method.addEventListener('change', (e) => {
            updatePaymentDetails(e.target.value);
        });
    });
    
    // Format card number input
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', formatCardNumber);
    }
    
    // Format expiry date input
    const expiryDate = document.getElementById('expiryDate');
    if (expiryDate) {
        expiryDate.addEventListener('input', formatExpiryDate);
    }
    
    // Format CVV input
    const cvv = document.getElementById('cvv');
    if (cvv) {
        cvv.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
}

// Format card number with spaces
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
}

// Format expiry date as MM/YY
function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
}

// Update payment details display
function updatePaymentDetails(method) {
    const paymentDetails = document.getElementById('paymentDetails');
    if (!paymentDetails) return;
    
    if (method === 'creditCard') {
        paymentDetails.style.display = 'block';
        // Make card fields required
        const cardFields = paymentDetails.querySelectorAll('input');
        cardFields.forEach(field => field.required = true);
    } else {
        paymentDetails.style.display = 'none';
        // Remove required from card fields
        const cardFields = paymentDetails.querySelectorAll('input');
        cardFields.forEach(field => field.required = false);
    }
}

// Validate current step
function validateCurrentStep() {
    const currentStepContent = document.getElementById(`step${currentStep}`);
    if (!currentStepContent) return false;
    
    const inputs = currentStepContent.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        const errorMsg = input.parentElement.querySelector('.error-message');
        
        // Clear previous errors
        input.classList.remove('error');
        if (errorMsg) {
            errorMsg.textContent = '';
        }
        
        // Validate input
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            if (errorMsg) {
                errorMsg.textContent = 'This field is required';
            }
        } else {
            // Additional validations
            if (input.type === 'email' && !isValidEmail(input.value)) {
                isValid = false;
                input.classList.add('error');
                if (errorMsg) {
                    errorMsg.textContent = 'Please enter a valid email address';
                }
            }
            
            if (input.type === 'tel' && !isValidPhone(input.value)) {
                isValid = false;
                input.classList.add('error');
                if (errorMsg) {
                    errorMsg.textContent = 'Please enter a valid phone number';
                }
            }
            
            if (input.id === 'cardNumber' && !isValidCardNumber(input.value)) {
                isValid = false;
                input.classList.add('error');
                if (errorMsg) {
                    errorMsg.textContent = 'Please enter a valid card number';
                }
            }
            
            if (input.id === 'expiryDate' && !isValidExpiryDate(input.value)) {
                isValid = false;
                input.classList.add('error');
                if (errorMsg) {
                    errorMsg.textContent = 'Please enter a valid expiry date (MM/YY)';
                }
            }
            
            if (input.id === 'cvv' && !isValidCVV(input.value)) {
                isValid = false;
                input.classList.add('error');
                if (errorMsg) {
                    errorMsg.textContent = 'Please enter a valid CVV';
                }
            }
        }
    });
    
    return isValid;
}

// Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Phone validation
function isValidPhone(phone) {
    return /^[\d\s\-\+\(\)]+$/.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Card number validation (Luhn algorithm)
function isValidCardNumber(cardNumber) {
    const digits = cardNumber.replace(/\s/g, '');
    if (digits.length < 13 || digits.length > 19) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = digits.length - 1; i >= 0; i--) {
        let digit = parseInt(digits[i]);
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

// Expiry date validation
function isValidExpiryDate(date) {
    if (!/^\d{2}\/\d{2}$/.test(date)) return false;
    
    const [month, year] = date.split('/').map(Number);
    if (month < 1 || month > 12) return false;
    
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;
    
    return true;
}

// CVV validation
function isValidCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
}

// Go to next step
function goToNextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        updateStepDisplay();
    }
}

// Go to previous step
function goToPreviousStep() {
    if (currentStep > 1) {
        currentStep--;
        updateStepDisplay();
    }
}

// Update step display
function updateStepDisplay() {
    // Update step indicators
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        const stepNum = index + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNum < currentStep) {
            step.classList.add('completed');
        } else if (stepNum === currentStep) {
            step.classList.add('active');
        }
    });
    
    // Update step content
    for (let i = 1; i <= totalSteps; i++) {
        const stepContent = document.getElementById(`step${i}`);
        if (stepContent) {
            stepContent.classList.remove('active');
            if (i === currentStep) {
                stepContent.classList.add('active');
            }
        }
    }
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (prevBtn) {
        prevBtn.style.display = currentStep > 1 ? 'block' : 'none';
    }
    
    if (nextBtn) {
        nextBtn.style.display = currentStep < totalSteps ? 'block' : 'none';
    }
    
    if (submitBtn) {
        submitBtn.style.display = currentStep === totalSteps ? 'block' : 'none';
    }
    
    // Update order review on step 3
    if (currentStep === 3) {
        renderOrderReview();
    }
}

// Update order summary sidebar
function updateOrderSummary() {
    const orderSummary = document.getElementById('orderSummary');
    if (!orderSummary) return;
    
    const cart = getCart();
    const subtotal = getCartTotal();
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    let summaryHTML = '<div class="summary-items">';
    
    cart.forEach(item => {
        summaryHTML += `
            <div class="summary-item">
                <div>
                    <strong>${item.name}</strong>
                    <div style="font-size: 0.85rem; color: var(--text-light);">
                        Qty: ${item.quantity} × ${formatPrice(item.price)}
                    </div>
                </div>
                <div>${formatPrice(item.price * item.quantity)}</div>
            </div>
        `;
    });
    
    summaryHTML += '</div>';
    summaryHTML += `
        <div class="summary-item">
            <span>Subtotal:</span>
            <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="summary-item">
            <span>Tax:</span>
            <span>${formatPrice(tax)}</span>
        </div>
        <div class="summary-total">
            <span>Total:</span>
            <span>${formatPrice(total)}</span>
        </div>
    `;
    
    orderSummary.innerHTML = summaryHTML;
}

// Render order review
function renderOrderReview() {
    const orderReview = document.getElementById('orderReview');
    if (!orderReview) return;
    
    const cart = getCart();
    const formData = getFormData();
    const subtotal = getCartTotal();
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    let reviewHTML = `
        <div class="review-section">
            <h3>Shipping Information</h3>
            <p><strong>${formData.firstName} ${formData.lastName}</strong></p>
            <p>${formData.address}</p>
            <p>${formData.city}, ${formData.state} ${formData.zipCode}</p>
            <p>${formData.country}</p>
            <p>Email: ${formData.email}</p>
            <p>Phone: ${formData.phone}</p>
        </div>
        
        <div class="review-section" style="margin-top: 2rem;">
            <h3>Payment Method</h3>
            <p><strong>${formatPaymentMethod(formData.paymentMethod)}</strong></p>
            ${formData.paymentMethod === 'creditCard' ? `
                <p>Card ending in: ${formData.cardNumber.slice(-4)}</p>
                <p>Expires: ${formData.expiryDate}</p>
            ` : ''}
        </div>
        
        <div class="review-section" style="margin-top: 2rem;">
            <h3>Order Items</h3>
            ${cart.map(item => `
                <div class="review-item-summary">
                    <div>
                        <strong>${item.name}</strong>
                        <div style="font-size: 0.85rem; color: var(--text-light);">
                            Qty: ${item.quantity} × ${formatPrice(item.price)}
                        </div>
                    </div>
                    <div>${formatPrice(item.price * item.quantity)}</div>
                </div>
            `).join('')}
        </div>
        
        <div class="review-section" style="margin-top: 2rem; padding-top: 1rem; border-top: 2px solid var(--border-color);">
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>${formatPrice(subtotal)}</span>
            </div>
            <div class="summary-row">
                <span>Tax:</span>
                <span>${formatPrice(tax)}</span>
            </div>
            <div class="summary-row total">
                <span>Total:</span>
                <span>${formatPrice(total)}</span>
            </div>
        </div>
    `;
    
    orderReview.innerHTML = reviewHTML;
}

// Get form data
function getFormData() {
    return {
        firstName: document.getElementById('firstName')?.value || '',
        lastName: document.getElementById('lastName')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        address: document.getElementById('address')?.value || '',
        city: document.getElementById('city')?.value || '',
        state: document.getElementById('state')?.value || '',
        zipCode: document.getElementById('zipCode')?.value || '',
        country: document.getElementById('country')?.value || '',
        paymentMethod: document.querySelector('input[name="paymentMethod"]:checked')?.value || '',
        cardNumber: document.getElementById('cardNumber')?.value || '',
        expiryDate: document.getElementById('expiryDate')?.value || '',
        cvv: document.getElementById('cvv')?.value || '',
        cardName: document.getElementById('cardName')?.value || ''
    };
}

// Format payment method
function formatPaymentMethod(method) {
    const methods = {
        'creditCard': 'Credit/Debit Card',
        'paypal': 'PayPal',
        'bankTransfer': 'Bank Transfer'
    };
    return methods[method] || method;
}

// Submit order
function submitOrder() {
    const formData = getFormData();
    const cart = getCart();
    
    // Create order object
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: cart,
        shipping: {
            name: `${formData.firstName} ${formData.lastName}`,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
            country: formData.country,
            email: formData.email,
            phone: formData.phone
        },
        payment: {
            method: formData.paymentMethod,
            cardNumber: formData.paymentMethod === 'creditCard' ? formData.cardNumber.slice(-4) : null
        },
        total: getCartTotal() * 1.1
    };
    
    // Save order to localStorage (in real app, this would go to backend)
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    clearCart();
    
    // Show success message and redirect
    showToast('Order placed successfully!', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('checkoutForm')) {
        initCheckout();
    }
});

