const fs = require("node:fs");

fs.mkdir("./cave", { recursive: true }, (err) => {
  if (err) throw err;

  fs.writeFile(
    "./cave/map.txt",
    "Xaritani o‘rganing va yo‘lingizni toping!",
    (err) => {
      if (err) throw err;
    },
  );
});

fs.mkdir("./forest", { recursive: true }, (err) => {
  if (err) throw err;

  fs.writeFile(
    "./forest/clue1.txt",
    "Siz to‘g‘ri yo‘ldasiz! Lekin quyosh botadigan tomonni unutmang!",
    (err) => {
      if (err) throw err;
    },
  );
});

fs.mkdir("./desert", { recursive: true }, (err) => {
  if (err) throw err;

  fs.writeFile(
    "./desert/clue2.txt",
    "Jangchi yuragiga ega bo‘ling! Xazina yaqin!",
    (err) => {
      if (err) throw err;
    },
  );
});

fs.mkdir("./hidden_temple", { recursive: true }, (err) => {
  if (err) throw err;

  fs.writeFile(
    "./hidden_temple/treasure.txt",
    "Tabriklaymiz! Siz xazinani topdingiz!",
    (err) => {
      if (err) throw err;
    },
  );
});
