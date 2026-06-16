
exports.countLetters = (str) => {
  const persianRegex = /[\u0600-\u06FF]/g;
  const englishRegex = /[a-zA-Z]/g;
  const persianCount = (str.match(persianRegex) || []).length;
  const englishCount = (str.match(englishRegex) || []).length;
  if (persianCount > englishCount)
    return { from: "fa", to: "en" }
  else
    return { from: "en", to: "fa" }

}
