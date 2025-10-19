export const isEmpty = (value) => {
  return !value || !value.trim();
};

export const validateFields = (data) => {
  return Object.entries(data).filter(([_, value]) => isEmpty(value));
};
