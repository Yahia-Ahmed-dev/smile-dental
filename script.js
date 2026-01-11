// Floating WhatsApp Button
const whatsappBtn = document.createElement("a");
whatsappBtn.href = "https://api.whatsapp.com/send?phone=201055842654";
whatsappBtn.className = "floating-whatsapp";
whatsappBtn.target = "_blank";
whatsappBtn.setAttribute("aria-label", "تواصل معنا عبر واتساب");

// إضافة أيقونة الواتساب (SVG) داخل الزر
whatsappBtn.innerHTML = `
<svg viewBox="0 0 448 512" width="30" height="30" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.2-3.2-5.6-.3-8.6 2.4-11.3 2.5-2.4 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.6 5.5-9.2 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
</svg>`;

document.body.appendChild(whatsappBtn);

// Mobile Menu Toggle
document
  .getElementById("mobileMenuButton")
  .addEventListener("click", function () {
    const mobileMenu = document.getElementById("mobileMenu");
    mobileMenu.classList.toggle("hidden");
    mobileMenu.classList.toggle("show");
  });

// Navbar scroll effect
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Add fade-in animations on scroll
  animateOnScroll();
});

// Booking Form Validation and WhatsApp Integration
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Reset errors
  document.querySelectorAll(".form-input").forEach((el) => {
    el.classList.remove("error");
    el.style.borderColor = "#cbd5e1";
  });

  document.querySelectorAll(".error-message").forEach((el) => {
    el.style.display = "none";
  });

  // Get form values
  const patientName = document.getElementById("patientName").value.trim();
  const patientAge = document.getElementById("patientAge").value.trim();
  const patientPhone = document.getElementById("patientPhone").value.trim();
  const service = document.getElementById("service").value;
  const appointmentDate = document.getElementById("appointmentDate").value;

  let isValid = true;

  // Validate name
  if (!patientName) {
    document.getElementById("patientName").classList.add("error");
    document.getElementById("patientName").style.borderColor = "#ef4444";
    document.getElementById("nameError").style.display = "block";
    isValid = false;
  }

  // Validate age
  if (!patientAge || parseInt(patientAge) < 1 || parseInt(patientAge) > 120) {
    document.getElementById("patientAge").classList.add("error");
    document.getElementById("patientAge").style.borderColor = "#ef4444";
    document.getElementById("ageError").style.display = "block";
    isValid = false;
  }

  // Validate phone (Egyptian phone number pattern)
  const phoneRegex = /^01[0125][0-9]{8}$/;
  if (!patientPhone || !phoneRegex.test(patientPhone)) {
    document.getElementById("patientPhone").classList.add("error");
    document.getElementById("patientPhone").style.borderColor = "#ef4444";
    document.getElementById("phoneError").style.display = "block";
    isValid = false;
  }

  // Validate service
  if (!service) {
    document.getElementById("service").classList.add("error");
    document.getElementById("service").style.borderColor = "#ef4444";
    document.getElementById("serviceError").style.display = "block";
    isValid = false;
  }

  // Validate date
  if (!appointmentDate) {
    document.getElementById("appointmentDate").classList.add("error");
    document.getElementById("appointmentDate").style.borderColor = "#ef4444";
    document.getElementById("dateError").style.display = "block";
    isValid = false;
  }

  // If form is valid, send WhatsApp message
  if (isValid) {
    const bookingCode = "SMILE-" + Math.floor(1000 + Math.random() * 9000);
    const submitBtn = document.querySelector(".submit-btn"); // تحديد الزرار

    // تعطيل الزرار مؤقتاً لمنع التكرار
    submitBtn.disabled = true;

    const formattedDate = new Date(appointmentDate).toLocaleDateString(
      "ar-EG",
      {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );

    const message = `*طلب حجز جديد*
* اسم المريض:* ${patientName}
* العمر:* ${patientAge} سنة
* رقم الهاتف:* ${patientPhone}
* الخدمة:* ${service}
* الموعد المطلوب:* ${formattedDate}
*🔖 كود الحجز:* ${bookingCode}
---
_تم الإرسال عبر نظام عيادة سمايل الذكي_`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=201055842654&text=${encodedMessage}`;

    const isMobile = /iPhone|Android/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = whatsappUrl;
    } else {
      window.open(whatsappUrl, "_blank");
    }

    // إعادة ضبط النموذج ورسالة النجاح
    document.getElementById("bookingForm").reset();
    showSuccessMessage();

    // إعادة تفعيل الزرار بعد 3 ثواني
    setTimeout(() => {
      submitBtn.disabled = false;
    }, 3000);
  }
});

// Book Now buttons
document.getElementById("bookNowNav").addEventListener("click", function () {
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("bookNowHero").addEventListener("click", function () {
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      // Close mobile menu if open
      const mobileMenu = document.getElementById("mobileMenu");
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("show");

      // Scroll to target
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Set minimum date for appointment (tomorrow)
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const formattedMinDate = tomorrow.toISOString().split("T")[0];
document
  .getElementById("appointmentDate")
  .setAttribute("min", formattedMinDate);

// Initialize navbar with scrolled class if scrolled
if (window.scrollY > 50) {
  document.getElementById("navbar").classList.add("scrolled");
}

// Add animation classes to hero elements on load
window.addEventListener("load", function () {
  const heroElements = document.querySelectorAll(
    ".health-badge, .certified-text, .hero-title, .hero-subtitle, .cta-section, .stats-grid"
  );

  heroElements.forEach((el, index) => {
    el.classList.add("fade-in-up");
    if (index > 0) {
      el.style.animationDelay = `${index * 0.2}s`;
    }
  });
});

// Scroll animation function
function animateOnScroll() {
  const elements = document.querySelectorAll(
    ".feature-card, .service-card, .testimonial-card"
  );

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("fade-in-up");
    }
  });
}

// Initialize animations
animateOnScroll();

// Service buttons functionality
document.querySelectorAll(".service-btn").forEach((button) => {
  button.addEventListener("click", function () {
    const serviceName =
      this.closest(".service-card").querySelector("h3").textContent;
    document.getElementById("service").value = serviceName;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
});
