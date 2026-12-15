import { TEST_KNOWLEDGE_BASE } from '../data/testKnowledgeBase.js';

// Build sorted alias lookup (longest alias first so specific tests match before generic ones)
const ALIAS_ENTRIES = TEST_KNOWLEDGE_BASE.flatMap((entry) =>
  entry.aliases.map((alias) => ({
    alias: alias.toLowerCase(),
    entry,
  }))
).sort((a, b) => b.alias.length - a.alias.length);

// Ordered longest-first so compound units match completely
const UNIT_PATTERNS = [
  'cells\\/cumm',
  'cells\\/cu\\.mm',
  'cells\\/mm3',
  'cells\\/mm³',
  'cells\\/µl',
  'cells\\/ul',
  'millions\\/cumm',
  'million\\/cumm',
  'mill\\/cumm',
  'mill\\/µl',
  'lakhs\\/cumm',
  'lakh\\/cumm',
  'x\\s*10\\^12\\/l',
  'x\\s*10\\^9\\/l',
  'x\\s*10\\^3\\/µl',
  'x\\s*10\\^3\\/ul',
  'x\\s*10\\^6\\/µl',
  'x\\s*10\\^6\\/ul',
  '10\\^12\\/l',
  '10\\^9\\/l',
  '10\\*12\\/l',
  '10\\*9\\/l',
  '10\\^3\\/µl',
  '10\\^3\\/ul',
  '10\\^6\\/µl',
  '10\\^6\\/ul',
  '10\\*3\\/µl',
  '10\\*6\\/µl',
  'meq\\/l',
  'miu\\/l',
  'µiu\\/ml',
  'uiu\\/ml',
  'iu\\/ml',
  'iu\\/l',
  'u\\/l',
  'µg\\/dl',
  'ug\\/dl',
  'mg\\/dl',
  'gm\\/dl',
  'g\\/dl',
  'g\\/l',
  'mmol\\/l',
  'µmol\\/l',
  'umol\\/l',
  'ng\\/ml',
  'ng\\/dl',
  'pg\\/ml',
  'k\\/µl',
  'k\\/ul',
  'm\\/µl',
  'm\\/ul',
  'mm\\/hr',
  'mm\\/1st hr',
  '\\/cumm',
  '\\/cu\\.mm',
  '\\/mm3',
  '\\/mm³',
  '\\/µl',
  '\\/ul',
  'gm%',
  'mg%',
  'fl',
  'pg',
  'sec',
  '%',
];

const UNIT_REGEX = new RegExp(`(${UNIT_PATTERNS.join('|')})(?=$|[\\s,;()\\[\\]])`, 'i');

const NOISE_LINE_REGEX =
  /^(patient\s*name|name\s*:|age\s*[\/:]|gender\s*:|sex\s*:|referred\s*by|ref\.\s*by|sample\s*collected|collection\s*date|report\s*date|reported\s*on|printed\s*on|lab\s*(?:id|no)|uhid|mrn|page\s*\d+\s*of\s*\d+|end\s*of\s*report|dr\.|phone|email|address|method\s*:|specimen\s*:|sample\s*type)/i;

const DATE_PATTERN = /\b\d{1,2}[-/]\d{1,2}[-/]\d{2,4}\b/g;

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function normalizeUnit(unitStr) {
  if (!unitStr) return '';
  return unitStr
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/ul\b/gi, 'µL')
    .replace(/uL\b/g, 'µL')
    .replace(/uiu\/ml/gi, 'µIU/mL')
    .replace(/µiu\/ml/gi, 'µIU/mL')
    .replace(/umol\/l/gi, 'µmol/L')
    .replace(/mg\/dl/gi, 'mg/dL')
    .replace(/g\/dl/gi, 'g/dL')
    .replace(/ng\/ml/gi, 'ng/mL')
    .replace(/ng\/dl/gi, 'ng/dL')
    .replace(/pg\/ml/gi, 'pg/mL')
    .replace(/miu\/l/gi, 'mIU/L')
    .replace(/meq\/l/gi, 'mEq/L')
    .replace(/mmol\/l/gi, 'mmol/L')
    .replace(/iu\/l/gi, 'IU/L')
    .replace(/u\/l/gi, 'U/L')
    .replace(/fl\b/gi, 'fL');
}

function canonicalizeUnitForComparison(unitStr) {
  if (!unitStr) return '';
  return normalizeUnit(unitStr).toLowerCase().replace(/\s+/g, '');
}

/**
 * Parse a numeric string preserving exact formatting while detecting OCR ambiguities.
 * Returns { raw, numericValue, hasOcrAmbiguity, reason }
 */
export function parseNumericToken(token) {
  if (!token) {
    return { raw: '', numericValue: NaN, hasOcrAmbiguity: true, reason: 'Missing numeric value' };
  }

  const trimmed = token.trim();

  // Check for OCR character confusion (e.g. O for 0, l/I for 1, double dots, ?, ~)
  const hasLetterConfusion = /[OoIl?~]/.test(trimmed);
  const hasDoubleDot = /\.\./.test(trimmed);
  const hasSpacedDecimal = /\d\s+\.\s*\d|\d\s*\.\s+\d/.test(trimmed);

  if (hasLetterConfusion || hasDoubleDot || hasSpacedDecimal) {
    return {
      raw: trimmed,
      numericValue: NaN,
      hasOcrAmbiguity: true,
      reason: `Ambiguous OCR reading "${trimmed}" — please confirm the exact number from your report`,
    };
  }

  // Strip commas (including Indian grouping like 2,45,000) and leading comparators
  const cleaned = trimmed.replace(/^[<>]=?\s*/, '').replace(/,/g, '');
  if (!/^-?\d+(\.\d+)?$/.test(cleaned) && !/^-?\.\d+$/.test(cleaned)) {
    return {
      raw: trimmed,
      numericValue: NaN,
      hasOcrAmbiguity: true,
      reason: `Unrecognized numeric format "${trimmed}"`,
    };
  }

  const numericValue = Number(cleaned);
  if (!Number.isFinite(numericValue)) {
    return {
      raw: trimmed,
      numericValue: NaN,
      hasOcrAmbiguity: true,
      reason: `Invalid number "${trimmed}"`,
    };
  }

  return {
    raw: trimmed.replace(/^[<>]=?\s*/, ''),
    numericValue,
    hasOcrAmbiguity: false,
    reason: null,
  };
}

/**
 * Parse a reference range string into structured bounds.
 * Supports:
 *  - "12.0 - 15.5", "70–99", "4.0 to 11.0", "150,000 - 450,000 /µL"
 *  - "< 200", "<= 150", "Below 200", "Up to 40", "Desirable < 200"
 *  - "> 40", ">= 60", "Above 40"
 */
export function parseReferenceRange(rangeText) {
  if (!rangeText || !rangeText.trim()) {
    return {
      display: 'Not found in report',
      parsedRange: null,
      rangeUnit: '',
      isUncertain: true,
      reason: 'Reference range not found in report',
    };
  }

  const cleanedText = rangeText.trim();
  const unitMatch = cleanedText.match(UNIT_REGEX);
  const rangeUnit = unitMatch ? normalizeUnit(unitMatch[1]) : '';

  // Two-sided range: e.g. 12.0 - 15.5 or 12.0 to 15.5
  const betweenMatch = cleanedText.match(
    /(\d[\d,]*\.?\d*|\.\d+)\s*(?:-|–|—|\bto\b)\s*(\d[\d,]*\.?\d*|\.\d+)/i
  );
  if (betweenMatch) {
    const minParsed = parseNumericToken(betweenMatch[1]);
    const maxParsed = parseNumericToken(betweenMatch[2]);
    if (
      !minParsed.hasOcrAmbiguity &&
      !maxParsed.hasOcrAmbiguity &&
      minParsed.numericValue <= maxParsed.numericValue
    ) {
      return {
        display: rangeUnit
          ? `${minParsed.raw} - ${maxParsed.raw} ${rangeUnit}`
          : `${minParsed.raw} - ${maxParsed.raw}`,
        parsedRange: {
          type: 'between',
          min: minParsed.numericValue,
          max: maxParsed.numericValue,
          minRaw: minParsed.raw,
          maxRaw: maxParsed.raw,
        },
        rangeUnit,
        isUncertain: false,
        reason: null,
      };
    }
  }

  // Upper bound: < 200, <= 150, Below 200, Up to 40
  const upperMatch = cleanedText.match(
    /(?:(<=?)|(?:below|under|up\s*to|less\s*than|desirable\s*<?))\s*(\d[\d,]*\.?\d*|\.\d+)/i
  );
  if (upperMatch) {
    const maxParsed = parseNumericToken(upperMatch[2]);
    if (!maxParsed.hasOcrAmbiguity) {
      const isInclusive = upperMatch[1] === '<=' || /up\s*to/i.test(upperMatch[0]);
      const op = isInclusive ? 'lte' : 'lt';
      const symbol = isInclusive ? '<=' : '<';
      return {
        display: rangeUnit
          ? `${symbol} ${maxParsed.raw} ${rangeUnit}`
          : `${symbol} ${maxParsed.raw}`,
        parsedRange: {
          type: op,
          max: maxParsed.numericValue,
          maxRaw: maxParsed.raw,
        },
        rangeUnit,
        isUncertain: false,
        reason: null,
      };
    }
  }

  // Lower bound: > 40, >= 60, Above 40
  const lowerMatch = cleanedText.match(
    /(?:(>=?)|(?:above|over|greater\s*than|more\s*than))\s*(\d[\d,]*\.?\d*|\.\d+)/i
  );
  if (lowerMatch) {
    const minParsed = parseNumericToken(lowerMatch[2]);
    if (!minParsed.hasOcrAmbiguity) {
      const isInclusive = lowerMatch[1] === '>=';
      const op = isInclusive ? 'gte' : 'gt';
      const symbol = isInclusive ? '>=' : '>';
      return {
        display: rangeUnit
          ? `${symbol} ${minParsed.raw} ${rangeUnit}`
          : `${symbol} ${minParsed.raw}`,
        parsedRange: {
          type: op,
          min: minParsed.numericValue,
          minRaw: minParsed.raw,
        },
        rangeUnit,
        isUncertain: false,
        reason: null,
      };
    }
  }

  return {
    display: cleanedText,
    parsedRange: null,
    rangeUnit,
    isUncertain: true,
    reason: `Could not reliably parse reference range "${cleanedText}"`,
  };
}

/**
 * Strictly classify numeric value against report's parsed reference range.
 */
export function classifyValueAgainstRange(numericValue, parsedRange, options = {}) {
  const { isUncertain = false, valueUnit = '', rangeUnit = '' } = options;

  if (isUncertain || !Number.isFinite(numericValue) || !parsedRange) {
    return 'Needs Confirmation';
  }

  // Check for explicit unit mismatch when both units are known
  if (valueUnit && rangeUnit) {
    const normValUnit = canonicalizeUnitForComparison(valueUnit);
    const normRangeUnit = canonicalizeUnitForComparison(rangeUnit);
    if (normValUnit && normRangeUnit && normValUnit !== normRangeUnit) {
      return 'Needs Confirmation';
    }
  }

  switch (parsedRange.type) {
    case 'between':
      if (numericValue < parsedRange.min) return 'Low';
      if (numericValue > parsedRange.max) return 'High';
      return 'Within Range';
    case 'lt':
      return numericValue >= parsedRange.max ? 'High' : 'Within Range';
    case 'lte':
      return numericValue > parsedRange.max ? 'High' : 'Within Range';
    case 'gt':
      return numericValue <= parsedRange.min ? 'Low' : 'Within Range';
    case 'gte':
      return numericValue < parsedRange.min ? 'Low' : 'Within Range';
    default:
      return 'Needs Confirmation';
  }
}

/**
 * Match a medical test name from a line using boundary-aware longest-alias matching.
 */
function matchKnownTest(lineText) {
  const normalized = lineText.toLowerCase();
  for (const { alias, entry } of ALIAS_ENTRIES) {
    const regex = new RegExp(`(^|[\\s:(/\\-])${escapeRegExp(alias)}(?=$|[\\s:),/\\-])`, 'i');
    const match = normalized.match(regex);
    if (match) {
      const matchStart = match.index + match[1].length;
      const matchEnd = matchStart + alias.length;
      return {
        entry,
        matchedStart: matchStart,
        matchedEnd: matchEnd,
        matchedText: lineText.slice(matchStart, matchEnd),
      };
    }
  }
  return null;
}

/**
 * Extract result value, unit, and reference range from the remainder of a line after test name.
 */
function parseMeasurementsFromRemainder(remainderText, rawConfidence = 100) {
  // Remove dates and leading parenthetical test qualifiers like (25-OH), (Hb), (FBS), (Method)
  const withoutDates = remainderText.replace(DATE_PATTERN, ' ');
  const cleaned = withoutDates
    .replace(/^\s*[:\-–|]+\s*/, '')
    .replace(/^\([^)]*[A-Za-z][^)]*\)\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) {
    return {
      value: '',
      numericValue: NaN,
      unit: '',
      referenceRange: 'Not found in report',
      parsedRange: null,
      rangeUnit: '',
      isUncertain: true,
      uncertaintyReasons: ['No numerical value found for this test line'],
    };
  }

  const uncertaintyReasons = [];
  if (rawConfidence < 75) {
    uncertaintyReasons.push(`Low OCR confidence (${Math.round(rawConfidence)}%) — please verify`);
  }

  // Look for explicit "Reference Range:" / "Ref. Range:" / "Normal:" label first
  let mainPart = cleaned;
  let explicitRangePart = '';
  const refLabelMatch = cleaned.match(
    /(?:ref(?:erence)?\.?\s*range|normal\s*range|biological\s*ref\.?|bio\.?\s*ref\.?|normal\s*values?)\s*[:\-]?\s*(.+)$/i
  );
  if (refLabelMatch) {
    mainPart = cleaned.slice(0, refLabelMatch.index).trim();
    explicitRangePart = refLabelMatch[1].trim();
  }

  // Extract first candidate value token (allowing OCR-ambiguous characters to catch uncertainty)
  // Avoid matching exponent '3' in '10^3' or ordinals like '1st'
  const sanitizedForValue = mainPart
    .replace(/\b10[\^*x×]\d+/gi, 'EXPUNIT')
    .replace(/\b\d+(?:st|nd|rd|th)\b/gi, 'ORDINAL');
  const valueMatch = sanitizedForValue.match(
    /([<>]=?\s*)?([0-9OoIl]+(?:[.,][0-9OoIl]+)*(?:\s*\.\s*[0-9OoIl]+)?[?~]?|\.[0-9OoIl]+)/
  );

  if (!valueMatch) {
    return {
      value: '',
      numericValue: NaN,
      unit: '',
      referenceRange: explicitRangePart || 'Not found in report',
      parsedRange: explicitRangePart ? parseReferenceRange(explicitRangePart).parsedRange : null,
      rangeUnit: '',
      isUncertain: true,
      uncertaintyReasons: [...uncertaintyReasons, 'Could not extract a numeric test value'],
    };
  }

  const rawValueToken = valueMatch[2].trim();
  const valueParsed = parseNumericToken(rawValueToken);
  if (valueParsed.hasOcrAmbiguity) {
    uncertaintyReasons.push(valueParsed.reason);
  }

  // Locate the matched token in original mainPart to avoid index drift from sanitization
  const rawTokenIndex = mainPart.indexOf(rawValueToken);
  const valueEndIndex =
    rawTokenIndex >= 0 ? rawTokenIndex + rawValueToken.length : valueMatch.index + valueMatch[0].length;
  let afterValue = mainPart.slice(valueEndIndex).trim();
  // Strip common abnormal flags immediately after number: *, H, L, High, Low, (H), (L)
  afterValue = afterValue
    .replace(/^(?:\*+|\((?:H|L|High|Low)\)|(?:\b(?:H|L|High|Low)\b))\s*/i, '')
    .trim();

  // Extract unit ONLY if it appears immediately after the value (start of afterValue)
  let unit = '';
  let rangeCandidate = explicitRangePart;

  const leadingUnitRegex = new RegExp(`^(${UNIT_PATTERNS.join('|')})(?=$|[\\s,;()\\[\\]])`, 'i');
  const unitMatch = afterValue.match(leadingUnitRegex);
  if (unitMatch) {
    unit = normalizeUnit(unitMatch[1]);
    const restAfterUnit = afterValue.slice(unitMatch[0].length).trim();
    if (!rangeCandidate) {
      rangeCandidate = restAfterUnit;
    }
  } else if (!rangeCandidate) {
    rangeCandidate = afterValue;
  }

  // Strip wrapping parentheses/brackets around reference range e.g. "(12.0 - 15.5)"
  rangeCandidate = rangeCandidate.replace(/^[(\[]\s*/, '').replace(/\s*[)\]]$/, '').trim();
  // Strip trailing comments/flags from rangeCandidate
  rangeCandidate = rangeCandidate.replace(/^(?:ref\.?|normal)\s*[:\-]?\s*/i, '').trim();

  const rangeInfo = parseReferenceRange(rangeCandidate);
  if (rangeInfo.isUncertain) {
    uncertaintyReasons.push(rangeInfo.reason);
  }

  // If unit wasn't found next to value, inherit rangeUnit ONLY if range explicitly gave one?
  // Wait: better NOT to invent unit if value unit was missing, unless unit is directly on range?
  // Actually, keeping extracted unit separate and checking mismatch is safer:
  const effectiveRangeUnit = rangeInfo.rangeUnit || '';
  if (unit && effectiveRangeUnit) {
    const u1 = canonicalizeUnitForComparison(unit);
    const u2 = canonicalizeUnitForComparison(effectiveRangeUnit);
    if (u1 && u2 && u1 !== u2) {
      uncertaintyReasons.push(
        `Unit mismatch between value (${unit}) and reference range (${effectiveRangeUnit})`
      );
    }
  }

  const isUncertain = uncertaintyReasons.length > 0;

  return {
    value: valueParsed.hasOcrAmbiguity ? rawValueToken : valueParsed.raw,
    numericValue: valueParsed.numericValue,
    unit: unit || effectiveRangeUnit || '',
    unitInferredFromRange: !unit && Boolean(effectiveRangeUnit),
    referenceRange: rangeInfo.display,
    parsedRange: rangeInfo.parsedRange,
    rangeUnit: effectiveRangeUnit,
    isUncertain,
    uncertaintyReasons,
  };
}

/**
 * Fallback generic row parser for tests not in TEST_KNOWLEDGE_BASE.
 * Matches structured rows like: "Serum Phosphorus    3.8   mg/dL   2.5 - 4.5"
 */
function parseGenericStructuredLine(lineText, lineConfidence) {
  const match = lineText.match(
    /^([A-Za-z][A-Za-z0-9\s(),/.\-+]{2,45}?)\s{2,}([0-9]+(?:[.,][0-9]+)?)\s*(?:\*|\b[HL]\b)?\s*([A-Za-zµ/%^0-9*]+(?:\/[A-Za-zµ0-9.]+)?)?\s+((?:[<>]=?\s*\d[\d,]*\.?\d*)|(?:\d[\d,]*\.?\d*\s*(?:-|–|—|\bto\b)\s*\d[\d,]*\.?\d*).*)$/i
  );
  if (!match) return null;

  const rawName = match[1].trim().replace(/[:\-]+$/, '').trim();
  if (NOISE_LINE_REGEX.test(rawName) || rawName.length < 2) return null;

  const remainder = lineText.slice(match[1].length).trim();
  const parsed = parseMeasurementsFromRemainder(remainder, lineConfidence);
  const status = classifyValueAgainstRange(parsed.numericValue, parsed.parsedRange, {
    isUncertain: parsed.isUncertain,
    valueUnit: parsed.unit,
    rangeUnit: parsed.rangeUnit,
  });

  return {
    id: `custom-${rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    knowledgeId: null,
    name: rawName,
    category: 'Extracted Lab Test',
    value: parsed.value,
    numericValue: parsed.numericValue,
    unit: parsed.unit,
    referenceRange: parsed.referenceRange,
    parsedRange: parsed.parsedRange,
    rangeUnit: parsed.rangeUnit,
    status,
    isUncertain: parsed.isUncertain || status === 'Needs Confirmation',
    uncertaintyReasons: parsed.uncertaintyReasons,
    rawLine: lineText,
    confidence: lineConfidence,
    confirmedByUser: false,
  };
}

/**
 * Parse extracted report text (or OCR line objects) into structured test results.
 * Input can be:
 *  - raw string (e.g. from digital PDF or pasted report)
 *  - array of { text, confidence } objects (e.g. from Tesseract OCR)
 */
export function parseMedicalReport(input) {
  const lineEntries = Array.isArray(input)
    ? input
        .map((item) => ({
          text: String(item.text || '').replace(/\u00a0/g, ' ').trim(),
          confidence: typeof item.confidence === 'number' ? item.confidence : 100,
        }))
        .filter((item) => item.text.length > 0)
    : String(input || '')
        .split(/\r?\n/)
        .map((line) => ({
          text: line.replace(/\u00a0/g, ' ').trim(),
          confidence: 100,
        }))
        .filter((item) => item.text.length > 0);

  const tests = [];
  const seenIds = new Set();

  for (let i = 0; i < lineEntries.length; i++) {
    const current = lineEntries[i];
    if (NOISE_LINE_REGEX.test(current.text)) continue;

    const knownMatch = matchKnownTest(current.text);
    if (knownMatch) {
      let remainder = current.text.slice(knownMatch.matchedEnd).trim();
      let combinedConfidence = current.confidence;
      let rawLine = current.text;

      // Multi-line lookahead: if current line only had the test name (no digit after test name),
      // inspect the next 1-2 lines for value/unit/range.
      if (!/\d/.test(remainder) && i + 1 < lineEntries.length) {
        const nextLine = lineEntries[i + 1];
        if (!matchKnownTest(nextLine.text) && !NOISE_LINE_REGEX.test(nextLine.text)) {
          remainder = `${remainder} ${nextLine.text}`.trim();
          rawLine = `${rawLine} | ${nextLine.text}`;
          combinedConfidence = Math.min(combinedConfidence, nextLine.confidence);
          i += 1;
        }
      }

      // If next line starts with "Reference Range:" or "Normal:", append it!
      if (
        i + 1 < lineEntries.length &&
        /^(?:ref(?:erence)?\.?\s*range|normal\s*range|biological\s*ref)/i.test(
          lineEntries[i + 1].text
        )
      ) {
        const refLine = lineEntries[i + 1];
        remainder = `${remainder} ${refLine.text}`.trim();
        rawLine = `${rawLine} | ${refLine.text}`;
        combinedConfidence = Math.min(combinedConfidence, refLine.confidence);
        i += 1;
      }

      const parsed = parseMeasurementsFromRemainder(remainder, combinedConfidence);
      const status = classifyValueAgainstRange(parsed.numericValue, parsed.parsedRange, {
        isUncertain: parsed.isUncertain,
        valueUnit: parsed.unit,
        rangeUnit: parsed.rangeUnit,
      });

      // Avoid duplicates if the same test appears in a footnote; keep first valid or higher-detail row
      const uniqueKey = knownMatch.entry.id;
      if (seenIds.has(uniqueKey)) continue;
      seenIds.add(uniqueKey);

      tests.push({
        id: uniqueKey,
        knowledgeId: uniqueKey,
        name: knownMatch.entry.canonicalName,
        printedName: knownMatch.matchedText,
        category: knownMatch.entry.category,
        value: parsed.value,
        numericValue: parsed.numericValue,
        unit: parsed.unit,
        referenceRange: parsed.referenceRange,
        parsedRange: parsed.parsedRange,
        rangeUnit: parsed.rangeUnit,
        status,
        isUncertain: parsed.isUncertain || status === 'Needs Confirmation',
        uncertaintyReasons: parsed.uncertaintyReasons,
        rawLine,
        confidence: combinedConfidence,
        confirmedByUser: false,
      });
      continue;
    }

    // Fallback: structured unknown test row
    const genericTest = parseGenericStructuredLine(current.text, current.confidence);
    if (genericTest && !seenIds.has(genericTest.id)) {
      seenIds.add(genericTest.id);
      tests.push(genericTest);
    }
  }

  return {
    tests,
    lineCount: lineEntries.length,
    uncertainCount: tests.filter((t) => t.isUncertain).length,
    confirmedCount: tests.filter((t) => !t.isUncertain).length,
  };
}
