// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  })
);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar Background on Scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.98)";
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
    navbar.style.boxShadow = "none";
  }
});

// Music Player Functionality
document.querySelectorAll(".play-btn").forEach((button) => {
  button.addEventListener("click", function () {
    const icon = this.querySelector("i");
    const isPlaying = icon.classList.contains("fa-pause");

    // Reset all other buttons
    document.querySelectorAll(".play-btn i").forEach((i) => {
      i.classList.remove("fa-pause");
      i.classList.add("fa-play");
    });

    // Toggle current button
    if (isPlaying) {
      icon.classList.remove("fa-pause");
      icon.classList.add("fa-play");
    } else {
      icon.classList.remove("fa-play");
      icon.classList.add("fa-pause");
    }

    // Here you would integrate with actual audio player
    console.log("Playing/Pausing track...");
  });
});

// Photo Gallery Lightbox Effect
document.querySelectorAll(".photo-item").forEach((item) => {
  item.addEventListener("click", function () {
    // Create lightbox overlay
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox-overlay";
    lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <div class="lightbox-image">
                    <i class="fas fa-camera"></i>
                    <p>Full-size image would display here</p>
                </div>
            </div>
        `;

    // Add lightbox styles
    lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

    const content = lightbox.querySelector(".lightbox-content");
    content.style.cssText = `
            position: relative;
            max-width: 90%;
            max-height: 90%;
            background: white;
            border-radius: 10px;
            padding: 20px;
            text-align: center;
        `;

    const closeBtn = lightbox.querySelector(".lightbox-close");
    closeBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 20px;
            font-size: 30px;
            color: #999;
            cursor: pointer;
            line-height: 1;
        `;

    const imageDiv = lightbox.querySelector(".lightbox-image");
    imageDiv.style.cssText = `
            padding: 40px;
            color: #666;
        `;

    document.body.appendChild(lightbox);

    // Animate in
    requestAnimationFrame(() => {
      lightbox.style.opacity = "1";
    });

    // Close functionality
    const closeLightbox = () => {
      lightbox.style.opacity = "0";
      setTimeout(() => {
        document.body.removeChild(lightbox);
      }, 300);
    };

    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Close with escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeLightbox();
      }
    });
  });
});

// Video Player Functionality
document.querySelectorAll(".video-item").forEach((item) => {
  item.addEventListener("click", function () {
    const title = this.querySelector("h4").textContent;

    // Create video modal
    const modal = document.createElement("div");
    modal.className = "video-modal";
    modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <div class="video-container">
                    <div class="video-placeholder-large">
                        <i class="fas fa-play-circle"></i>
                        <h3>${title}</h3>
                        <p>Video player would be embedded here</p>
                        <p class="video-note">Connect your YouTube, Vimeo, or other video hosting service</p>
                    </div>
                </div>
            </div>
        `;

    // Add modal styles
    modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

    const content = modal.querySelector(".modal-content");
    content.style.cssText = `
            position: relative;
            width: 90%;
            max-width: 800px;
            background: white;
            border-radius: 15px;
            overflow: hidden;
        `;

    const closeBtn = modal.querySelector(".modal-close");
    closeBtn.style.cssText = `
            position: absolute;
            top: 15px;
            right: 20px;
            font-size: 25px;
            color: white;
            cursor: pointer;
            z-index: 10;
            background: rgba(0, 0, 0, 0.5);
            width: 35px;
            height: 35px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

    const videoContainer = modal.querySelector(".video-container");
    videoContainer.style.cssText = `
            aspect-ratio: 16/9;
            background: linear-gradient(135deg, #2c5f2d, #97bc62);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            color: white;
            text-align: center;
            padding: 40px;
        `;

    const placeholderLarge = modal.querySelector(".video-placeholder-large");
    placeholderLarge.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 15px;
        `;

    const icon = modal.querySelector("i");
    icon.style.fontSize = "4rem";

    const note = modal.querySelector(".video-note");
    note.style.cssText = `
            font-size: 0.9rem;
            opacity: 0.8;
            margin-top: 10px;
        `;

    document.body.appendChild(modal);

    // Animate in
    requestAnimationFrame(() => {
      modal.style.opacity = "1";
    });

    // Close functionality
    const closeModal = () => {
      modal.style.opacity = "0";
      setTimeout(() => {
        document.body.removeChild(modal);
      }, 300);
    };

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    // Close with escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal();
      }
    });
  });
});

// Contact Form Handling
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get form data
  const formData = new FormData(this);
  const name = formData.get("name");
  const email = formData.get("email");
  const eventType = formData.get("event-type");
  const date = formData.get("date");
  const message = formData.get("message");

  // Basic validation
  if (!name || !email || !message) {
    showNotification("Please fill in all required fields.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showNotification("Please enter a valid email address.", "error");
    return;
  }

  // Show loading state
  const submitBtn = this.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;

  // Simulate form submission (replace with actual form handling)
  setTimeout(() => {
    showNotification(
      "Thank you for your message! I'll get back to you soon.",
      "success"
    );
    this.reset();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 2000);
});

// Email validation helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;

  // Set background color based on type
  switch (type) {
    case "success":
      notification.style.background = "#28a745";
      break;
    case "error":
      notification.style.background = "#dc3545";
      break;
    default:
      notification.style.background = "#007bff";
  }

  document.body.appendChild(notification);

  // Animate in
  requestAnimationFrame(() => {
    notification.style.transform = "translateX(0)";
  });

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 5000);
}

// Scroll animations for sections
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all sections for scroll animations
document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(section);
});

// Platform links interaction
document.querySelectorAll(".platform-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const platform = this.querySelector("span").textContent;
    showNotification(
      `Opening ${platform}... (Connect your actual profile link)`,
      "info"
    );
  });
});

// Social media links
document.querySelectorAll(".social-icon").forEach((icon) => {
  icon.addEventListener("click", function (e) {
    e.preventDefault();
    const platform = this.querySelector("i")
      .className.split(" ")[1]
      .replace("fa-", "");
    showNotification(
      `Opening ${platform}... (Connect your social media profiles)`,
      "info"
    );
  });
});

// Preloader (optional)
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Performance optimization: Lazy load images when implemented
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// Initialize lazy loading when images are added
lazyLoadImages();

console.log("Website initialized successfully! 🎵");
