//для генерации пароля приложение
import { shuffle } from "../util/shuffle.utf.js";

export const generatePassword = (option) => {
  let charset = "abcdefghijklmnopqrstuvwxyz";
  if (option.uppercase) {
    charset += "ABCDEFGHIJKLMNOPRSTUVWXYZ";
  }

  if (option.number) {
    charset += "1234567890";
  }

  if (option.special) {
    charset += "!@#$%^&*()_+";
  }

  const arr = shuffle(charset.split(""));

  arr.length = option.length;
  const password = arr.join("");
  return password;
};
