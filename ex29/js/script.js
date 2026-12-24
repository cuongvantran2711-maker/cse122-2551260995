const TOTAL_PAGES = 3;
let currentPage = 1;

const paginationList = document.querySelector(".pagination");
const statusElement = document.getElementById("pagination-status");

const setControlState = (link, isDisabled) => {
  const item = link.closest(".page-item");
  if (!item) return;

  item.classList.toggle("disabled", isDisabled);
  if (isDisabled) {
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
  } else {
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
  }
};

const updatePagination = (nextPage) => {
  currentPage = Math.min(Math.max(nextPage, 1), TOTAL_PAGES);

  const pageLinks = paginationList.querySelectorAll("a.page-link[data-page]");
  pageLinks.forEach((link) => {
    const target = link.dataset.page;
    if (target === "prev") {
      setControlState(link, currentPage === 1);
      return;
    }
    if (target === "next") {
      setControlState(link, currentPage === TOTAL_PAGES);
      return;
    }

    const pageNumber = Number(target);
    const isActive = pageNumber === currentPage;
    const item = link.closest(".page-item");
    if (item) {
      item.classList.toggle("active", isActive);
    }
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (statusElement) {
    statusElement.textContent = `Đang hiển thị trang ${currentPage} trên ${TOTAL_PAGES}.`;
  }
};

const handlePaginationClick = (event) => {
  const link = event.target.closest("a.page-link[data-page]");
  if (!link) return;

  event.preventDefault();
  const target = link.dataset.page;

  if (target === "prev" && currentPage > 1) {
    updatePagination(currentPage - 1);
  } else if (target === "next" && currentPage < TOTAL_PAGES) {
    updatePagination(currentPage + 1);
  } else {
    const parsedPage = Number(target);
    if (Number.isInteger(parsedPage) && parsedPage >= 1 && parsedPage <= TOTAL_PAGES) {
      updatePagination(parsedPage);
    }
  }
};

if (paginationList) {
  paginationList.addEventListener("click", handlePaginationClick);
  updatePagination(currentPage);
}
