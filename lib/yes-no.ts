const refusalWords = new Set([
  "కాదు", "కాదండి", "వద్దు", "వద్దండి", "లేదు", "ఆగు", "ఆపు", "ఆపండి", "రద్దు", "మార్చు", "మార్చండి",
  "ఒద్దు", "చేయొద్దు", "చేయద్దు", "చెయ్యొద్దు", "చెయ్యద్దు", "చేయవద్దు", "చెయ్యవద్దు",
  "చేయకు", "చెయ్యకు", "చేయకండి", "చెయ్యకండి", "చేయకూడదు",
  "నహీ", "नहीं", "नही", "ना", "मत", "रुको", "रुकिए", "गलत", "ग़लत", "रद्द", "बदलो", "बदलें", "बदलिए",
  "no", "nope", "not", "dont", "never", "cancel", "stop", "wrong", "change", "wait",
  "nahi", "nahin", "mat", "galat", "vaddu", "kaadu", "ledu", "cheyoddu", "cheyyoddu", "cheyaku",
]);

// A balance can change only on a whole, recognized reply. A keyword embedded
// in a longer or uncertain transcript is insufficient confirmation.
const affirmativeReplies = new Set([
  "అవును", "అవునండి", "ఔను", "సరే", "సరి", "హా", "ఓకే", "కరెక్ట్", "చేయి", "సేవ్",
  "సేవ్ చేయి", "సేవ్ చెయ్యి", "సేవ్ చేయండి", "సేవ్ చెయ్యండి", "సరే సేవ్ చేయి", "అవును సేవ్ చేయి",
  "సరే సేవ్ చేయండి", "అవును సేవ్ చేయండి",
  "हाँ", "हां", "हा", "जी", "जी हाँ", "जी हां", "हाँ जी", "हां जी", "ठीक", "ठीक है", "सही", "सही है",
  "बिल्कुल", "बिलकुल", "सेव", "सेव करो", "सेव करें", "हाँ सेव करो", "हां सेव करो",
  "yes", "yeah", "yep", "ok", "okay", "save", "correct", "right", "save it", "please save", "please save it",
  "yes please", "yes save", "yes save it", "yes please save it", "okay save it", "ok save it",
  "haan", "ha", "han", "haan ji", "theek", "thik", "theek hai", "thik hai", "haan theek hai",
  "avunu", "aunu", "sare", "sari",
]);

export function heardYesNo(text: string): "yes" | "no" | undefined {
  const reply = text.normalize("NFC").toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[\s.,!?"“”‘…।॥，！？]+/g, " ")
    .trim();
  if (reply.split(" ").some((word) => refusalWords.has(word))) return "no";
  if (!/[?？]/.test(text) && affirmativeReplies.has(reply)) return "yes";
  return undefined;
}
