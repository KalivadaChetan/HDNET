const menuBtn = document.getElementById("menu__btn");
const menu = document.getElementById("menu__container");
const menuIcon = document.querySelector("#menu__img");
const menuArrow = document.querySelectorAll("#menu button");
const solutionMenu = document.getElementById("solution__container");
const smcontent = document.getElementById("solution__menu");
const subMenuBackbtn = document.querySelector("#solution__menu .back__btn");
const menu_li = document.querySelectorAll(".menu li");
const nav__action = document.querySelectorAll(".nav__actions button");

const tabSummaries = document.querySelectorAll(
  ".tab__accordion--tablet .tab__summary, .tab__accordion--mobile .tab__summary"
);
const tabDetails = document.querySelectorAll(
  ".tab__accordion--mobile .tab__details"
);

const form = document.querySelector(".footer__newsletter form");

/*********** BLOG TEASER ***********/

let blogFlickity = null;

function setupBlogCarousel() {
  const blogCarousel = document.querySelector(".blog-teaser__container");
  if (!blogCarousel) return;

  const slider = blogCarousel.querySelector(".flickity-slider");
  const totalBlogs = slider
    ? slider.children.length
    : blogCarousel.children.length;

  const screenWidth = window.innerWidth;

  const shouldNotApply =
    totalBlogs === 0 ||
    totalBlogs === 1 ||
    (totalBlogs === 2 && screenWidth >= 768) ||
    (totalBlogs === 3 && screenWidth >= 1400);

  if (shouldNotApply) {
    if (blogFlickity) {
      blogFlickity.destroy();
      blogFlickity = null;
    }
  } else {
    if (!blogFlickity) {
      blogFlickity = new Flickity(blogCarousel, {
        cellAlign: "center",
        wrapAround: true,
        groupCells: true,
        adaptiveHeight: true,
      });
    }
  }
}

setupBlogCarousel();
window.addEventListener("resize", setupBlogCarousel, { passive: true });

/********** NAV ACTIONS **********/

if (nav__action.length >= 2) {
  nav__action[0].addEventListener("click", () => {
    nav__action[0].classList.toggle("is-active");
  });

  nav__action[1].addEventListener("click", () => {
    nav__action[1].classList.toggle("is-active");
  });
}

/********** MENU **********/

if (menuBtn && menu && menuIcon) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("is-open");
    menu.scrollTop = 0;
    const is_menu_open = menu.classList.contains("is-open");

    if (is_menu_open) {
      menuIcon.src = "./pictures/close-fill.svg";
      menuBtn.style.backgroundColor = "var(--secondary-color)";
    } else {
      menuIcon.src = "./pictures/menu-3-line.svg";
      menuBtn.style.backgroundColor = "";

      if (solutionMenu && solutionMenu.classList.contains("is-active")) {
        solutionMenu.classList.remove("is-active");
      }
    }
  });
}

if (menuArrow.length && solutionMenu && smcontent) {
  menuArrow.forEach((arrow) => {
    arrow.addEventListener("click", (e) => {
      e.stopPropagation();
      solutionMenu.classList.add("is-active");
      smcontent.scrollTop = 0;
    });
  });
}

if (menu_li.length && solutionMenu) {
  menu_li.forEach((li) => {
    li.addEventListener("click", (e) => {
      if (e.target.closest("a")) e.preventDefault();

      const alreadyActive = li.classList.contains("is-active");

      menu_li.forEach((x) => x.classList.remove("is-active"));

      if (alreadyActive) {
        solutionMenu.classList.remove("is-active");
      } else {
        li.classList.add("is-active");
        solutionMenu.classList.add("is-active");
        solutionMenu.scrollTop = 0;
      }
    });
  });
}

if (subMenuBackbtn && solutionMenu && menu) {
  subMenuBackbtn.addEventListener("click", () => {
    solutionMenu.classList.remove("is-active");
    solutionMenu.scrollTop = 0;
    menu.scrollTop = 0;
  });
}

/********** TAB ACCORDION **********/

if (tabSummaries.length && tabDetails.length) {
  tabSummaries.forEach((summary) => {
    summary.addEventListener("click", () => {
      const target = summary.dataset.tabTarget;
      if (!target) return;

      const match = document.querySelector(
        `.tab__accordion--mobile .tab__details[data-tab="${target}"] .tab__details-content`
      );

      const wasOpen = match && match.classList.contains("open");

      if (window.innerWidth >= 768 && wasOpen) {
        const openTabs = document.querySelectorAll(
          ".tab__accordion--mobile .tab__details-content.open"
        );
        if (openTabs.length === 1) {
          return;
        }
      }

      tabDetails.forEach((detail) => {
        const content = detail.querySelector(".tab__details-content");
        if (content) content.classList.remove("open");
      });

      tabSummaries.forEach((btn) => btn.classList.remove("open"));

      if (!wasOpen && match) {
        match.classList.add("open");
        tabSummaries.forEach((btn) => {
          if (btn.dataset.tabTarget === target) {
            btn.classList.add("open");
          }
        });
      }
    });
  });

  function ensureOneOpen() {
    if (window.innerWidth >= 768) {
      const openContent = document.querySelector(
        ".tab__accordion--mobile .tab__details-content.open"
      );

      if (!openContent && tabSummaries.length > 0) {
        const firstSummary = tabSummaries[0];
        const firstTarget = firstSummary.dataset.tabTarget;

        const firstMatch = document.querySelector(
          `.tab__accordion--mobile .tab__details[data-tab="${firstTarget}"] .tab__details-content`
        );

        if (firstMatch) {
          firstMatch.classList.add("open");
          tabSummaries.forEach((btn) => {
            if (btn.dataset.tabTarget === firstTarget) {
              btn.classList.add("open");
            }
          });
        }
      }
    }
  }

  ensureOneOpen();
  window.addEventListener("resize", ensureOneOpen);
}

/********** POPUP MODAL **********/

const modal = document.getElementById("collageModal");

if (modal) {
  const modalImg = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalProficiency = document.getElementById("modalProficiency");
  const modalCustomText = document.getElementById("modalCustomText");
  const modalClose = modal.querySelector(".modal-close");

  function openModal(item) {
    if (!item) return;

    const img = item.querySelector("img");
    const title = item.querySelector(".collage-teaser__header h4");
    const proficiency = item.querySelector(".collage-teaser__proficiency");
    const customText =
      item.querySelector(".collage-teaser__custom-text")?.textContent || "";

    if (modalImg && img) {
      modalImg.src = img.src;
      modalImg.alt = img.alt;
    }

    if (modalTitle && title) modalTitle.textContent = title.textContent;
    if (modalProficiency && proficiency)
      modalProficiency.textContent = proficiency.textContent;
    if (modalCustomText) modalCustomText.textContent = customText;

    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
  }

  document.querySelectorAll(".collage-teaser__item").forEach((item) => {
    const btn = item.querySelector(".collage-teaser__button");
    const readMore = item.querySelector(".collage-teaser__read-more");

    if (btn) {
      btn.addEventListener("click", () => openModal(item));
    }
    if (readMore) {
      readMore.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(item);
      });
    }
  });

  if (modalClose) {
    modalClose.addEventListener("click", () => {
      modal.classList.add("hidden");
      modal.setAttribute("aria-hidden", "true");
    });
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      modal.setAttribute("aria-hidden", "true");
    }
  });
}

/**********valid email chack****/

if (form) {
  const emailInput = form.querySelector(".footer__input");
  const checkbox = document.getElementById("privacy");

  if (emailInput && checkbox) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        alert("Enter valid email");
        emailInput.focus();
        return;
      }

      if (!checkbox.checked) {
        alert("Please accept the privacy & policy");
        checkbox.focus();
        return;
      }

      window.location.href = "#";
    });
  }
}
