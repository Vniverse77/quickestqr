import readline from "node:readline";
import { hashPassword } from "./auth.js";

const argPassword = process.argv[2];

if (argPassword) {
  console.log(hashPassword(argPassword));
  process.exit(0);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Yeni admin parolasini girin: ", (answer) => {
  rl.close();
  if (!answer || answer.length < 8) {
    console.error("Hata: Parola en az 8 karakter olmalidir.");
    process.exit(1);
  }
  console.log("\n.env dosyaniza su satiri ekleyin:\n");
  console.log(`ADMIN_PASSWORD_HASH=${hashPassword(answer)}`);
});
