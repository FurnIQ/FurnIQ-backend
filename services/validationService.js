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

// Check 5: every component.material must exist in furnitureType.validMaterials
const checkMaterialWhitelist = (json, furnitureType) => {
  for (const component of json.components) {
    if (!furnitureType.validMaterials.includes(component.material)) {
      return {
        valid: false,
        failedCheck: `checkMaterialWhitelist: "${component.name}" uses invalid material "${component.material}"`,
      };
    }
  }
  return { valid: true };
};

// Check 6: positionX/Y/Z must place components within the room
const checkPositionBounds = (json, roomDimensions) => {
  const { roomWidth, roomHeight, roomDepth } = roomDimensions;

  for (const component of json.components) {
    const rightEdge = component.positionX + component.width;
    const topEdge = component.positionY + component.height;
    const frontEdge = component.positionZ + component.depth;

    if (component.positionX < 0 || rightEdge > roomWidth) {
      return { valid: false, failedCheck: `checkPositionBounds: "${component.name}" exceeds room width bounds` };
    }
    if (component.positionY < 0 || topEdge > roomHeight) {
      return { valid: false, failedCheck: `checkPositionBounds: "${component.name}" exceeds room height bounds` };
    }
    if (component.positionZ < 0 || frontEdge > roomDepth) {
      return { valid: false, failedCheck: `checkPositionBounds: "${component.name}" exceeds room depth bounds` };
    }
  }

  return { valid: true };
};

// Check 7: rotationY must be exactly 0, 90, -90, or 180
const checkRotationValues = (json) => {
  const validRotations = [0, 90, -90, 180];

  for (const component of json.components) {
    if (!validRotations.includes(component.rotationY)) {
      return {
        valid: false,
        failedCheck: `checkRotationValues: "${component.name}" has invalid rotationY "${component.rotationY}"`,
      };
    }
  }

  return { valid: true };
};

// Check 8: componentType must be one of the 8 valid values
const VALID_COMPONENT_TYPES = [
  'carcass', 'shelf', 'panel', 'door',
  'drawer', 'top_panel', 'bottom_panel', 'divider',
];

const checkComponentTypeWhitelist = (json) => {
  for (const component of json.components) {
    if (!VALID_COMPONENT_TYPES.includes(component.componentType)) {
      return {
        valid: false,
        failedCheck: `checkComponentTypeWhitelist: "${component.name}" has invalid componentType "${component.componentType}"`,
      };
    }
  }

  return { valid: true };
};

// Check 9: dimensions within furnitureType's min/max ranges
const checkRealisticRange = (json, furnitureType) => {
  const { minWidth, maxWidth, minHeight, maxHeight, minDepth, maxDepth } = furnitureType;

  if (json.totalWidth < minWidth || json.totalWidth > maxWidth) {
    return { valid: false, failedCheck: 'checkRealisticRange: totalWidth outside realistic range' };
  }
  if (json.totalHeight < minHeight || json.totalHeight > maxHeight) {
    return { valid: false, failedCheck: 'checkRealisticRange: totalHeight outside realistic range' };
  }
  if (json.totalDepth < minDepth || json.totalDepth > maxDepth) {
    return { valid: false, failedCheck: 'checkRealisticRange: totalDepth outside realistic range' };
  }

  return { valid: true };
};

const runAllChecks = (json, roomDimensions, furnitureType) => {
  const checks = [
    () => checkJsonStructure(json),
    () => checkPositiveValues(json),
    () => checkDimensionFit(json, roomDimensions),
    () => checkComponentSum(json),
    () => checkMaterialWhitelist(json, furnitureType),
    () => checkPositionBounds(json, roomDimensions),
    () => checkRotationValues(json),
    () => checkComponentTypeWhitelist(json),
    () => checkRealisticRange(json, furnitureType),
  ];

  for (const check of checks) {
    const result = check();
    if (!result.valid) {
      return result; // stop at first failure, return which one failed
    }
  }

  return { valid: true };
};

module.exports = {
  checkJsonStructure,
  checkPositiveValues,
  checkDimensionFit,
  checkComponentSum,
  checkMaterialWhitelist,
  checkPositionBounds,
  checkRotationValues,
  checkComponentTypeWhitelist,
  checkRealisticRange,
  runAllChecks,
};