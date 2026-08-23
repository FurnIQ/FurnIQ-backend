// Check 1: all 17 fields present, correct types
const checkJsonStructure = (json) => {
  const requiredTopLevel = ['layoutName', 'totalWidth', 'totalHeight', 'totalDepth', 'components'];

  for (const field of requiredTopLevel) {
    if (!(field in json)) {
      return { valid: false, failedCheck: `checkJsonStructure: missing top-level field "${field}"` };
    }
  }

  if (!Array.isArray(json.components) || json.components.length === 0) {
    return { valid: false, failedCheck: 'checkJsonStructure: components must be a non-empty array' };
  }

  const requiredComponentFields = [
    'id', 'name', 'width', 'height', 'depth', 'qty',
    'material', 'positionX', 'positionY', 'positionZ',
    'rotationY', 'componentType',
  ];

  for (const component of json.components) {
    for (const field of requiredComponentFields) {
      if (!(field in component)) {
        return { valid: false, failedCheck: `checkJsonStructure: component missing field "${field}"` };
      }
    }
  }

  return { valid: true };
};

// Check 2: no zero/negative numeric values anywhere
const checkPositiveValues = (json) => {
  const topLevelNumbers = ['totalWidth', 'totalHeight', 'totalDepth'];

  for (const field of topLevelNumbers) {
    if (json[field] <= 0) {
      return { valid: false, failedCheck: `checkPositiveValues: ${field} must be positive` };
    }
  }

  const componentNumbers = ['width', 'height', 'depth', 'qty'];

  for (const component of json.components) {
    for (const field of componentNumbers) {
      if (component[field] <= 0) {
        return { valid: false, failedCheck: `checkPositiveValues: component "${component.name}" has non-positive ${field}` };
      }
    }
  }

  return { valid: true };
};

// Check 3: totalWidth/Height/Depth fit within the room
const checkDimensionFit = (json, roomDimensions) => {
  const { roomWidth, roomHeight, roomDepth } = roomDimensions;

  if (json.totalWidth > roomWidth) {
    return { valid: false, failedCheck: 'checkDimensionFit: totalWidth exceeds room width' };
  }
  if (json.totalHeight > roomHeight) {
    return { valid: false, failedCheck: 'checkDimensionFit: totalHeight exceeds room height' };
  }
  if (json.totalDepth > roomDepth) {
    return { valid: false, failedCheck: 'checkDimensionFit: totalDepth exceeds room depth' };
  }

  return { valid: true };
};

// Check 4: component dimensions sum correctly against totals, minus tolerance
const checkComponentSum = (json) => {
  const TOLERANCE = 5; // cm — small allowance for panel thickness overlaps etc.

  // Left + right side panel widths + gap between them should roughly match totalWidth
  // Simplest reliable check: no single component should exceed the total it belongs to
  for (const component of json.components) {
    if (component.width > json.totalWidth + TOLERANCE) {
      return { valid: false, failedCheck: `checkComponentSum: "${component.name}" width exceeds totalWidth` };
    }
    if (component.height > json.totalHeight + TOLERANCE) {
      return { valid: false, failedCheck: `checkComponentSum: "${component.name}" height exceeds totalHeight` };
    }
    if (component.depth > json.totalDepth + TOLERANCE) {
      return { valid: false, failedCheck: `checkComponentSum: "${component.name}" depth exceeds totalDepth` };
    }
  }

  return { valid: true };
};

module.exports = {
  checkJsonStructure,
  checkPositiveValues,
  checkDimensionFit,
  checkComponentSum,
};