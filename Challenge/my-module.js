

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) {
    return [];
  }

  
  const sortedRanges = ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = [...sortedRanges[0]]; 

  
  for (let i = 1; i < sortedRanges.length; i++) {
    const [nextStart, nextEnd] = sortedRanges[i];

    
    if (nextStart <= current[1] + threshold) {
      current[1] = Math.max(current[1], nextEnd);
    } else {
      
      merged.push(current);
      current = [nextStart, nextEnd];
    }
  }

  
  merged.push(current);

  return merged;
};

module.exports = {
  mergeTimeRanges
};
