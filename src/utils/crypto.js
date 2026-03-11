import CryptoJS from 'crypto-js';

// Grab the key from the .env file
const SECRET_KEY = process.env.REACT_APP_SECRET_KEY || 'fallback_key_just_in_case';

export const encryptData = (data) => {
  try {
    // CryptoJS needs a string, so we convert your JavaScript array/object to a JSON string first
    const stringifiedData = JSON.stringify(data);
    // Encrypt it using AES
    const ciphertext = CryptoJS.AES.encrypt(stringifiedData, SECRET_KEY).toString();
    return ciphertext;
  } catch (error) {
    console.error("Encryption failed:", error);
    return null;
  }
};

export const decryptData = (ciphertext) => {
  try {
    // Decrypt the string
    const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
    // Convert the decrypted bytes back into a readable string
    const decryptedString = bytes.toString(CryptoJS.enc.Utf8);
    // Parse the JSON string back into a usable JavaScript array/object
    return JSON.parse(decryptedString);
  } catch (error) {
    console.error("Decryption failed:", error);
    return null;
  }
};