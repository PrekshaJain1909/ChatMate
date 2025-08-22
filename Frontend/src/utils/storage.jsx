// frontend/utils/storage.js

// Save data
export const storeData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Error storing data:", error);
  }
};

// Get data
export const getData = (key) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error("Error retrieving data:", error);
    return null;
  }
};

// Remove data
export const removeData = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error("Error removing data:", error);
  }
};

// Clear all data
export const clearStorage = () => {
  try {
    localStorage.clear();
  } catch (error) {
    console.error("Error clearing storage:", error);
  }
};
