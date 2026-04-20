function fearNotLetter(str) {
  const letters = "abcdefghijklmnopqrstuvwxyz";

  const start = letters.indexOf(str[0]);
  const end = letters.indexOf(str[str.length - 1]);

  for (let i = start; i < end; i++) {
    if (!str.includes(letters[i])) {
      return letters[i];
    }
  }

  return undefined;
}

console.log(fearNotLetter("abce"));
console.log(fearNotLetter("abcdefghjklmno"));
console.log(fearNotLetter("abcdefghijklmnopqrstuvwxyz"));