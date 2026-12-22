/**
 * Bounded typo tolerance for catalog search.
 * Query tokens shorter than 5 stay exact so short aliases like wc stay sharp.
 */

const MIN_FUZZY_QUERY_LENGTH = 5;
const MIN_FUZZY_WORD_LENGTH = 4;

export function withinEditDistance1(left: string, right: string): boolean {
  if (left === right) return true;
  const leftLen = left.length;
  const rightLen = right.length;
  if (Math.abs(leftLen - rightLen) > 1) return false;

  if (leftLen === rightLen) {
    let firstDiff = -1;
    for (let index = 0; index < leftLen; index += 1) {
      if (left[index] === right[index]) continue;
      if (firstDiff === -1) {
        firstDiff = index;
        continue;
      }
      return (
        firstDiff === index - 1 &&
        left[firstDiff] === right[index] &&
        left[index] === right[firstDiff] &&
        left.slice(index + 1) === right.slice(index + 1)
      );
    }
    return firstDiff !== -1;
  }

  const shorter = leftLen < rightLen ? left : right;
  const longer = leftLen < rightLen ? right : left;
  let shortIndex = 0;
  let longIndex = 0;
  let skipped = false;
  while (shortIndex < shorter.length && longIndex < longer.length) {
    if (shorter[shortIndex] === longer[longIndex]) {
      shortIndex += 1;
      longIndex += 1;
      continue;
    }
    if (skipped) return false;
    skipped = true;
    longIndex += 1;
  }
  return true;
}

export function tokensLooselyEqual(queryToken: string, word: string): boolean {
  if (queryToken === word) return true;
  if (
    queryToken.length < MIN_FUZZY_QUERY_LENGTH ||
    word.length < MIN_FUZZY_WORD_LENGTH
  ) {
    return false;
  }
  return withinEditDistance1(queryToken, word);
}

export function haystackHasToken(hay: string, token: string): boolean {
  if (hay.includes(token)) return true;
  return hay.split(' ').some((word) => {
    if (word.startsWith(token)) return true;
    return tokensLooselyEqual(token, word);
  });
}
