export const validateEmail = (email) => {
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2 && name.trim().length <= 50;
};

export const validateLoginForm = (values) => {
  const errors = {};
  
  if (!values.email) {
    errors.email = 'Email is required';
  } else if (!validateEmail(values.email)) {
    errors.email = 'Please enter a valid email';
  }
  
  if (!values.password) {
    errors.password = 'Password is required';
  }
  
  return errors;
};

export const validateRegisterForm = (values) => {
  const errors = {};
  
  if (!values.name) {
    errors.name = 'Name is required';
  } else if (!validateName(values.name)) {
    errors.name = 'Name must be between 2 and 50 characters';
  }
  
  if (!values.email) {
    errors.email = 'Email is required';
  } else if (!validateEmail(values.email)) {
    errors.email = 'Please enter a valid email';
  }
  
  if (!values.password) {
    errors.password = 'Password is required';
  } else if (!validatePassword(values.password)) {
    errors.password = 'Password must be at least 6 characters';
  }
  
  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }
  
  return errors;
};

export const validateTaskForm = (values) => {
  const errors = {};
  
  if (!values.title) {
    errors.title = 'Title is required';
  } else if (values.title.length > 100) {
    errors.title = 'Title cannot exceed 100 characters';
  }
  
  if (values.description && values.description.length > 500) {
    errors.description = 'Description cannot exceed 500 characters';
  }
  
  return errors;
};