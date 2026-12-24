const navLinks = document.querySelectorAll(".sidebar .nav-link[data-nav]");
const statusElement = document.getElementById("dashboard-status");
const openDialogBtn = document.getElementById("openAddDialog");
const closeDialogBtn = document.getElementById("closeAddDialog");
const cancelDialogBtn = document.getElementById("cancelAddDialog");
const dialog = document.getElementById("addAssignmentDialog");
const form = document.getElementById("addAssignmentForm");
const assignmentInput = document.getElementById("assignmentName");
const chapterSelect = document.getElementById("assignmentChapter");

const setActiveNav = (activeLink) => {
  navLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle("active", isActive);
    link.classList.toggle("bg-primary", isActive);
    link.classList.toggle("rounded", isActive);
    link.classList.toggle("fg-opacity-50", !isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (statusElement) {
    statusElement.textContent = `Đang xem mục ${activeLink.textContent.trim()}.`;
  }
};

const closeDialog = () => {
  if (dialog && dialog.open) {
    dialog.close();
  }
};

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setActiveNav(link);
  });
});

if (openDialogBtn && dialog) {
  openDialogBtn.addEventListener("click", () => {
    dialog.showModal();
    if (assignmentInput) {
      assignmentInput.focus();
    }
  });
}

if (closeDialogBtn) {
  closeDialogBtn.addEventListener("click", closeDialog);
}

if (cancelDialogBtn) {
  cancelDialogBtn.addEventListener("click", closeDialog);
}

if (dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeDialog();
    }
  });
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = assignmentInput ? assignmentInput.value.trim() : "";
    const chapter = chapterSelect ? chapterSelect.value : "";

    if (!title) return;

    if (statusElement) {
      statusElement.textContent = `Đã thêm "${title}" vào ${chapter}.`;
    }
    form.reset();
    closeDialog();
  });
}
