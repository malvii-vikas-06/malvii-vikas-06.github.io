// code for turning pages when clicked on next or prev buttons
const pageTurnBtn = document.querySelectorAll('.nextprev-btn');

pageTurnBtn.forEach((e1, index) => {
    e1.onclick = () => {
        const pageTurnId = e1.getAttribute('data-page');
        const pageTurn = document.getElementById(pageTurnId);

        if (pageTurn.classList.contains('turn')) {
            pageTurn.classList.remove('turn');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 - index;
            }, 500);
        } else {
            pageTurn.classList.add('turn');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 + index;
            }, 500);
        }
    };
});

// Contact Me Button
const pages = document.querySelectorAll('.book-page.page-right');
const contactMeBtn = document.querySelector('.btn.contact-me');

contactMeBtn.onclick = () => {
    pages.forEach((page, index) => {
        setTimeout(() => {
            page.classList.add('turn');

            setTimeout(() => {
                page.style.zIndex = 20 + index;
            }, 500);

        }, (index + 1) * 200 + 100);
    });
};

// creating reverse index function 
let totalPages = pages.length;
let pageNumber = 0;

function reverseIndex() {
    pageNumber--;
    if (pageNumber < 0) {
        pageNumber = totalPages - 1;
    }
}

// Back Profile Button When Clicked
const backProfileBtn = document.querySelector('.back-profile');

backProfileBtn.onclick = () => {
    pages.forEach((_, index) => {
        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].classList.remove('turn');

            setTimeout(() => {
                reverseIndex();
                pages[pageNumber].style.zIndex = 10 + index;
            }, 500);

        }, (index + 1) * 200 + 100);
    });
};


//opening animation
const coverRight = document.querySelector('.cover.cover-right');
const pageLeft = document.querySelector('.book-page.page-left');

//opening animation (cover right aniamtion)
setTimeout(() => {
    coverRight.classList.add('turn');
}, 2100)

setTimeout(() => {
    pageLeft.style.zIndex = 20;
}, 3200)

//opening animation (page left or profile page aniamtion)
setTimeout(() => {
    coverRight.style.zIndex = -1;
}, 2800)


//opening animation (all page right aniamtion)
pages.forEach((_, index) => {
        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].classList.remove('turn');

            setTimeout(() => {
                reverseIndex();
                pages[pageNumber].style.zIndex = 10 + index;
            }, 500);

        }, (index + 1) * 200 + 2100);
    });


// Add to your existing script.js
document.addEventListener('DOMContentLoaded', function() {
  // Handle contact button click for mobile
  const contactBtn = document.querySelector('.btn.contact-me');
  if (contactBtn) {
    contactBtn.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        document.getElementById('turn-3').scrollIntoView({
          behavior: 'smooth'
        });
      }
      // Desktop behavior remains unchanged
    });
  }
});

// Add this to your existing script.js
document.addEventListener('DOMContentLoaded', function() {
  // Animate elements when they come into view
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.skills-content');
    
    elements.forEach((element, index) => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      
      if(elementPosition < screenPosition) {
        element.style.animation = `cardEntrance 0.6s ease-out ${index * 0.1}s forwards`;
      }
    });
  };

  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Run once on load

  // Floating action button functionality
  const fab = document.createElement('div');
  fab.className = 'mobile-fab';
  fab.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(fab);

  // Hide/show FAB on scroll
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll <= 0) {
      fab.style.transform = 'translateY(0)';
      return;
    }
    if (currentScroll > lastScroll) {
      // Scrolling down
      fab.style.transform = 'translateY(100px)';
    } else {
      // Scrolling up
      fab.style.transform = 'translateY(0)';
    }
    lastScroll = currentScroll;
  });
});