#!/usr/bin/env node

import process from "node:process";
import { generatePassword } from "./service/generatePassword.sevice.js";
import { argsParse } from "./util/argsParse.js";
import { getPasswordOptions } from "./service/getPasswordOptions.service.js";
import { saveSetting, getSetting } from "./service/setting.service.js";

const app = async () => {
  const args = argsParse(process.argv, ["ask", "setting"]);

  const options = {
    length: 8,
    uppercase: false,
    number: false,
    special: false,
  };

  if (!args.setting) {
    const setting = await getSetting();
    Object.assign(options, setting);
  }

  //TODO с помощью readline
  if (args.a || args.ask) {
    console.log("Ответь на вопросы:");
    const options = await getPasswordOptions();
    const password = generatePassword(options);
    process.stdout.write(`Пароль: '${password}'\n`);
    process.exit();
  }

  if (args.h || args.help) {
    console.log(`
      -h --help      | список команд
      -l --length    | длина пароля
      -u --uppercase | заглавные буквы
      -n --number    | включить числа
      -s --special   | включить спецсимволы
      ask -a         | провести опрос (игнорировать)
      setting        | сохраняет настройки из параметров -l -u -n -s
      `);

    process.exit();
  }

  if (args.l || args.length) {
    console.log(`Длина: ${args.l || args.length}`);
    options.length = +(args.l || args.length);
  }

  if (args.u || args.uppercase) {
    console.log("Строчные буквы");
    options.uppercase = args.u || args.uppercase;
  }

  if (args.n || args.number) {
    console.log("Цифры");
    options.number = args.n || args.number;
  }

  if (args.s || args.special) {
    console.log("Спецсимволы");
    options.special = args.s || args.special;
  }

  if (args.setting) {
    await saveSetting(options);
    process.exit();
  }

  const password = generatePassword(options);
  process.stdout.write(`Пароль: '${password}'\n`);
  process.exit();
};

app();
