const BONUS_RESULT = "BONUS";
const ORDER_RESULT = "ORDER";

const looksLikeBonus = (data = {}) =>
  data.orderNum !== undefined ||
  data.animationDuration !== undefined ||
  data.displayDuration !== undefined ||
  data.distributionType !== undefined;

export const parseCreateOrderResponse = (
  response,
  normalizeOrder = (value) => value,
) => {
  const data = response?.data ?? response ?? {};
  const explicitType = String(response?.resultType ?? "").toUpperCase();
  const resultType = [ORDER_RESULT, BONUS_RESULT].includes(explicitType)
    ? explicitType
    : looksLikeBonus(data)
      ? BONUS_RESULT
      : ORDER_RESULT;

  return {
    resultType,
    data: resultType === ORDER_RESULT ? normalizeOrder(data) : { ...data },
  };
};

