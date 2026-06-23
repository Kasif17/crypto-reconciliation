export const getTimeDifferenceSeconds = (
  firstDate,
  secondDate
) => {
  const diff =
    Math.abs(
      new Date(firstDate).getTime() -
        new Date(secondDate).getTime()
    ) / 1000;

  return diff;
};