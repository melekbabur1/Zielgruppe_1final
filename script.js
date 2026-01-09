function initSliders() {
  const wrappers = document.querySelectorAll(".bs-wrapper");

  wrappers.forEach((wrapper) => {
    const container = wrapper.closest(".slider-container");
    if (!container) return;

    const leftBtn = container.querySelector(".left-arrow");
    const rightBtn = container.querySelector(".right-arrow");
    if (!leftBtn || !rightBtn) return;

    function shiftRight() {
      const first = wrapper.firstElementChild;
      if (!first) return;

      const clone = first.cloneNode(true);
      wrapper.removeChild(first);
      wrapper.appendChild(clone);
    }

    function shiftLeft() {
      const last = wrapper.lastElementChild;
      if (!last) return;

      const clone = last.cloneNode(true);
      wrapper.removeChild(last);
      wrapper.insertBefore(clone, wrapper.firstElementChild);
    }

    if (!wrapper.dataset.sliderBound) {
      rightBtn.addEventListener("click", shiftRight);
      leftBtn.addEventListener("click", shiftLeft);
      wrapper.dataset.sliderBound = "true";
    }
  });
}

function enableMobileInfiniteScroll() {
  if (window.innerWidth >= 768) return;

  const wrappers = document.querySelectorAll(".bs-wrapper");

  wrappers.forEach((wrapper) => {
    if (wrapper.dataset.mobileInfinite === "true") return;

    const originalItems = Array.from(wrapper.children);
    if (originalItems.length === 0) return;

    originalItems.forEach((item) => {
      wrapper.appendChild(item.cloneNode(true));
    });

    requestAnimationFrame(() => {
      wrapper.scrollLeft = 2;
    });

    wrapper.addEventListener("scroll", () => {
      const halfWidth = wrapper.scrollWidth / 2;
      if (wrapper.scrollLeft >= halfWidth) {
        wrapper.scrollLeft = 2;
      }
    });

    wrapper.dataset.mobileInfinite = "true";
  });
}

initSliders();
enableMobileInfiniteScroll();

window.addEventListener("resize", () => {
  enableMobileInfiniteScroll();
});
