output.utils = output.utils || {};

output.utils.formatVignetteNumber = function (vignetteNumber) {
  const escaped = String(vignetteNumber).replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
  
  return escaped.replace(/(\d)(?=.)/g, '$1,? ?');
};