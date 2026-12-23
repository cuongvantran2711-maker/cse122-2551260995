const form = document.querySelector("#register-form");
const statusMessage = document.querySelector("#form-status");

const fields = {
  fullName: {
    input: document.querySelector("#full-name"),
    error: document.querySelector("#full-name-error")
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error")
  },
  phone: {
    input: document.querySelector("#phone"),
    error: document.querySelector("#phone-error")
  },
  password: {
    input: document.querySelector("#password"),
    error: document.querySelector("#password-error")
  },
  confirmPassword: {
    input: document.querySelector("#confirm-password"),
    error: document.querySelector("#confirm-password-error")
  },
  terms: {
    input: document.querySelector("#terms"),
    error: document.querySelector("#terms-error")
  }
};

function validateField(name) {
  const field = fields[name];
  const value = field.input.type === "checkbox"
    ? field.input.checked
    : (name === "password" || name === "confirmPassword"
        ? field.input.value
        : field.input.value.trim());
  let message = "";

  switch (name) {
    case "fullName":
      if (!value) {
        message = "Vui lòng nhập họ và tên.";
      } else if (value.length < 2) {
        message = "Họ và tên phải có ít nhất 2 ký tự.";
      } else if (/\d/.test(value)) {
        message = "Họ và tên không được chứa chữ số.";
      }
      break;

    case "email": {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!value) {
        message = "Vui lòng nhập địa chỉ email.";
      } else if (!emailPattern.test(value)) {
        message = "Địa chỉ email chưa đúng định dạng.";
      }
      break;
    }

    case "phone": {
      const digits = String(value).replace(/[\s.-]/g, "");
      if (!digits) {
        message = "Vui lòng nhập số điện thoại.";
      } else if (!/^0\d{9,10}$/.test(digits)) {
        message = "Số điện thoại phải bắt đầu bằng 0 và có 10 hoặc 11 chữ số.";
      }
      break;
    }

    case "password":
      if (!value) {
        message = "Vui lòng nhập mật khẩu.";
      } else if (value.length < 8) {
        message = "Mật khẩu phải có ít nhất 8 ký tự.";
      } else if (!/[A-Z]/.test(value) || !/[a-z]/.test(value) || !/\d/.test(value)) {
        message = "Mật khẩu cần có chữ hoa, chữ thường và chữ số.";
      }
      break;

    case "confirmPassword":
      if (!value) {
        message = "Vui lòng xác nhận mật khẩu.";
      } else if (value !== fields.password.input.value) {
        message = "Mật khẩu xác nhận không khớp.";
      }
      break;

    case "terms":
      if (!value) {
        message = "Bạn cần đồng ý với các điều khoản.";
      }
      break;

    default:
      break;
  }

  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

function validateForm() {
  const results = Object.keys(fields).map(validateField);
  return results.every(Boolean);
}

Object.entries(fields).forEach(([name, field]) => {
  const eventName = field.input.type === "checkbox" ? "change" : "blur";
  field.input.addEventListener(eventName, () => {
    validateField(name);
    statusMessage.textContent = "";
    statusMessage.className = "form-status";
  });

  if (name === "password") {
    field.input.addEventListener("input", () => {
      if (fields.confirmPassword.input.value) {
        validateField("confirmPassword");
      }
    });
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusMessage.textContent = "";
  statusMessage.className = "form-status";

  if (!validateForm()) {
    statusMessage.textContent = "Vui lòng kiểm tra và sửa các thông tin được đánh dấu.";
    statusMessage.classList.add("is-error");
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  statusMessage.textContent = "Thông tin hợp lệ! Biểu mẫu đã được kiểm tra thành công.";
  statusMessage.classList.add("is-success");
  form.reset();

  Object.values(fields).forEach((field) => {
    field.error.textContent = "";
    field.input.setAttribute("aria-invalid", "false");
  });
});
