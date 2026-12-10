
// Main Javascript for ATRICK Website

document.addEventListener('DOMContentLoaded', () => {
    loadNavbar();
    loadFooter();
    handlePricingPlan();
    handleContactForm();
});

function loadNavbar() {
    const navbarHTML = `
    <nav class="fixed w-full z-50 transition-all duration-300 bg-white/90 backdrop-blur-md border-b border-gray-100" id="navbar">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-20">
                <!-- Logo -->
                <div class="flex-shrink-0 flex items-center">
                    <a href="index.html" class="flex items-center gap-2 group">
                        <div class="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:bg-indigo-700 transition-colors">
                            A
                        </div>
                        <span class="font-outfit font-bold text-2xl text-gray-900 tracking-tight">ATRICK</span>
                    </a>
                </div>

                <!-- Desktop Menu -->
                <div class="hidden md:flex space-x-8 items-center">
                    <a href="index.html" class="font-medium text-gray-600 hover:text-indigo-600 transition-colors">Home</a>
                    <a href="program.html" class="font-medium text-gray-600 hover:text-indigo-600 transition-colors">Program</a>
                    <a href="classes.html" class="font-medium text-gray-600 hover:text-indigo-600 transition-colors">Classes</a>
                    <a href="projects.html" class="font-medium text-gray-600 hover:text-indigo-600 transition-colors">Projects</a>
                    <a href="about.html" class="font-medium text-gray-600 hover:text-indigo-600 transition-colors">About</a>
                    <a href="contact.html" class="px-5 py-2.5 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                        Register Interest
                    </a>
                </div>

                <!-- Mobile Menu Button -->
                <div class="md:hidden flex items-center">
                    <button id="mobile-menu-btn" class="text-gray-600 hover:text-gray-900 focus:outline-none">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-xl">
            <div class="px-4 pt-2 pb-6 space-y-1">
                <a href="index.html" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Home</a>
                <a href="program.html" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Program</a>
                <a href="classes.html" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Classes</a>
                <a href="projects.html" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Projects</a>
                <a href="about.html" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">About</a>
                <a href="contact.html" class="block mt-4 text-center w-full px-5 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700">
                    Register Interest
                </a>
            </div>
        </div>
    </nav>
    <div class="h-20"></div> <!-- Spacer for fixed navbar -->
    `;

    document.getElementById('navbar-container').innerHTML = navbarHTML;
    
    // Logic for mobile menu
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if(btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }
}

function loadFooter() {
    const footerHTML = `
    <footer class="bg-gray-900 text-white pt-16 pb-8">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div class="col-span-1 md:col-span-1">
                    <div class="flex items-center gap-2 mb-4">
                        <div class="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center text-white font-bold">A</div>
                        <span class="font-outfit font-bold text-xl">ATRICK</span>
                    </div>
                    <p class="text-gray-400 text-sm leading-relaxed">
                        Empowering the next generation with practical coding skills and digital literacy.
                    </p>
                </div>
                
                <div>
                    <h4 class="font-bold text-lg mb-4 text-indigo-400">Program</h4>
                    <ul class="space-y-2 text-gray-400 text-sm">
                        <li><a href="program.html" class="hover:text-white transition-colors">Curriculum</a></li>
                        <li><a href="classes.html" class="hover:text-white transition-colors">Saturday Classes</a></li>
                        <li><a href="contact.html" class="hover:text-white transition-colors">Online Learning</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="font-bold text-lg mb-4 text-indigo-400">Company</h4>
                    <ul class="space-y-2 text-gray-400 text-sm">
                        <li><a href="about.html" class="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="projects.html" class="hover:text-white transition-colors">Student Projects</a></li>
                        <li><a href="contact.html" class="hover:text-white transition-colors">Contact</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="font-bold text-lg mb-4 text-indigo-400">Connect</h4>
                    <ul class="space-y-2 text-gray-400 text-sm">
                        <li class="flex items-center gap-2">
                             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                             <span>Ondo State, Nigeria</span>
                        </li>
                        <li class="flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                            <span>contact@atrick.com</span>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p class="text-gray-500 text-sm">© 2025 Atrick Technology Services. All rights reserved.</p>
                <div class="flex space-x-6">
                    <a href="#" class="text-gray-500 hover:text-white transition-colors"><span class="sr-only">Facebook</span>FB</a>
                    <a href="#" class="text-gray-500 hover:text-white transition-colors"><span class="sr-only">Twitter</span>TW</a>
                    <a href="#" class="text-gray-500 hover:text-white transition-colors"><span class="sr-only">Instagram</span>IG</a>
                </div>
            </div>
        </div>
    </footer>
    `;
    document.getElementById('footer-container').innerHTML = footerHTML;
}

// Function to handle pricing plan pre-filling on contact page
function handlePricingPlan() {
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan');
    const planInput = document.getElementById('selected-plan');
    
    if (plan && planInput) {
        planInput.value = decodeURIComponent(plan);
        planInput.classList.add('bg-indigo-50', 'border-indigo-200', 'font-semibold');
    }
}

// Function to handle contact form submission with EmailJS and Google Form Redirect
function handleContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            // button loading state
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Sending...';
            btn.disabled = true;

            // Template parameters for EmailJS
            const formData = new FormData(form);
            const templateParams = {
                first_name: formData.get('first_name'),
                last_name: formData.get('last_name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                user_type: formData.get('user_type'),
                title: formData.get('user_type'), // Specific request: {title} should be the user type
                plan: formData.get('plan'),
                message: formData.get('message')
            };

            const serviceID = 'service_qii4nop'; 
            const templateID = 'template_j87228j'; 

            emailjs.send(serviceID, templateID, templateParams)
                .then(() => {
                    btn.innerText = 'Redirecting...';
                    
                    // Construct Google Form Pre-filled URL
                    const googleFormBase = "https://docs.google.com/forms/d/e/1FAIpQLScAuKMESnp1e2Jj-_-rN8VTUI8GnO7_gfnwCfeYVKDNj1pMng/viewform";
                    const params = new URLSearchParams({
                        "usp": "pp_url",
                        "entry.1673561791": templateParams.first_name,
                        "entry.54139870": templateParams.last_name,
                        "entry.826230597": templateParams.email,
                        "entry.528831729": templateParams.phone,
                        "entry.1051974063": templateParams.user_type,
                        "entry.1897685235": templateParams.plan,
                        "entry.285730290": templateParams.message
                    });

                    const redirectUrl = `${googleFormBase}?${params.toString()}`;
                    
                    form.reset();
                    alert('Thank you! Your information has been recorded. Redirecting you to complete your registration...');
                    
                    // Redirect to Google Form
                    window.location.href = redirectUrl;

                }, (err) => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    console.error('EmailJS Error:', err);
                    alert('Oops! Something went wrong. Please try again or contact us directly at praisepatrick112@gmail.com');
                });
        });
    }
}

// Ensure handlePricingPlan runs when URL hash or query changes (for same-page selection)
window.addEventListener('popstate', handlePricingPlan);
// Also override the handlePricingPlan to handle internal links better
const originalHandlePricingPlan = handlePricingPlan;
handlePricingPlan = function() {
    originalHandlePricingPlan();
    // Scroll to form if plan is selected from the top section
    if (window.location.search.includes('plan=')) {
        const formElement = document.getElementById('contact-form');
        if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
};
