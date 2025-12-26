let ism = prompt("Ismingizni kiriting").trim()
let familiya = prompt("Familiyangizni kiriting").trim()
let yosh = +prompt("Yoshingizni kiriting")
let telefon = prompt("Telefon raqamingizni kiriting").trim()

let user = {
  ism: ism,
  familiya: familiya,
  yosh: yosh,
  telefon: telefon,
  voyagaYetganmi: yosh >= 18
}

console.log(user)
