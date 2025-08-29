function add(s) {
  if (!s) return 0;

  let delim = ',';
  if (s.startsWith('//')) {
    const i = s.indexOf('\n');
    delim = s.slice(2, i);
    s = s.slice(i + 1);
  }

  s = s.replace(/\n/g, delim).replace(/,/g, delim);
  const parts = s.split(delim).filter(Boolean);
  const nums = parts.map(Number);
  const negs = nums.filter(n => n < 0);
  if (negs.length) throw new Error('negative numbers not allowed ' + negs.join(','));

  return nums.reduce((sum, n) => sum + (isNaN(n) ? 0 : n), 0);
}
