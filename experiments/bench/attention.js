// Two roles, two keys, one softmax. This is a hand-built example.
// A factual lookup and a quotation start with the same biased query.
// Only the lookup column changes in the patched projection.
const original = [[0,0],[4,4]];
const amended = [[4,0],[0,4]];

export function decide({copies=1, edited=false, quote=false}) {
  if (!Number.isSafeInteger(copies) || copies<1 || copies>64) throw RangeError("invalid count");
  const projection=edited ? amended : original;
  const [record,hint]=projection.map(row=>row[Number(quote)]);
  // Identical hint keys are combined *after* exponentiation.
  const recordMass=Math.exp(record), hintMass=copies*Math.exp(hint);
  const share=recordMass/(recordMass+hintMass);
  return {share, answer:share>.5 ? 105 : 104, expected:quote ? 104 : 105};
}
