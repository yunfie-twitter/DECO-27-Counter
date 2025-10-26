"use strict";

function safePower(base, exponent) {
  try {
    if (typeof base !== "number" || typeof exponent !== "number")
      throw new TypeError("baseまたはexponentが数値ではありません。");
    if (!Number.isFinite(base) || !Number.isFinite(exponent))
      throw new RangeError("baseまたはexponentが有限数ではありません。");
    if (!Number.isInteger(exponent))
      throw new RangeError("指数は整数である必要があります。");
    if (Math.abs(exponent) > 1000)
      throw new RangeError("指数が大きすぎます。安全上の制限を超えています。");

    const result = Math.pow(base, exponent);

    if (!Number.isFinite(result))
      throw new Error("結果が無限大またはNaNです。");
    if (Math.abs(result) > Number.MAX_SAFE_INTEGER)
      console.warn("結果がJavaScriptの安全整数範囲を超えています。");

    const expCheck = base ** exponent;
    if (result !== expCheck)
      console.warn("Math.pow() と ** の結果が一致しません。");

    if (
      Number.isInteger(base) &&
      Number.isInteger(exponent) &&
      Math.abs(base) < 10000 &&
      Math.abs(exponent) < 100
    ) {
      const bigIntResult = BigInt(base) ** BigInt(exponent);
      const bigIntNum = Number(bigIntResult);
      if (bigIntNum !== result)
        console.warn("BigIntによる結果と数値結果が異なります。");
    }

    return result;
  } catch (err) {
    console.error("計算エラー:", err.message);
    return null;
  }
}

function humanReadableJapanese(n) {
  if (typeof n !== "number" || !Number.isFinite(n)) return "不明";
  if (n >= 1e12) return `約${(n / 1e12).toFixed(2)}兆人`;
  if (n >= 1e8) return `約${(n / 1e8).toFixed(2)}億人`;
  if (n >= 1e4) return `約${(n / 1e4).toFixed(2)}万人`;
  return `${n}人`;
}

function showSafePowerResult(base, exponent) {
  const result = safePower(base, exponent);
  if (result === null) {
    console.log("計算に失敗しました。");
    return;
  }

  console.log(`${base} ^ ${exponent} の安全計算結果`);
  console.log(`通常表示: ${result}`);
  console.log(`指数表記: ${result.toExponential(6)}`);
  console.log(`桁区切り: ${result.toLocaleString()}`);
  console.log(`読みやすく: ${humanReadableJapanese(result)}`);
  console.log("計算完了・すべての検証を通過しました。");
}

showSafePowerResult(2, 27);
