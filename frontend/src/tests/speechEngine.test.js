import { describe, it, expect } from 'vitest';
import { calculateSimilarity, validateChildSpeech } from '../utils/speechEngine';
import { ALL_TAMIL_LETTERS, UYIR_LETTERS, MEI_LETTERS } from '../data/tamilLettersData';

describe('Tamil Speech Engine & Smart Validation', () => {
  it('should calculate accurate string similarity', () => {
    expect(calculateSimilarity('அம்மா', 'அம்மா')).toBe(1.0);
    // Transliteration child phonetic match
    expect(calculateSimilarity('amma', 'amma')).toBe(1.0);
    expect(calculateSimilarity('amma', 'ammu')).toBeGreaterThanOrEqual(0.75);
    expect(calculateSimilarity('அம்மா', 'யானை')).toBeLessThan(0.4);
  });

  it('should correctly validate pronunciation for Uyir letter அ', () => {
    const uyir1 = ALL_TAMIL_LETTERS[0]; // அ
    
    // Spoke exact letter
    const res1 = validateChildSpeech(uyir1, 'அ', []);
    expect(res1.isCorrect).toBe(true);

    // Spoke transliteration
    const res2 = validateChildSpeech(uyir1, 'a', []);
    expect(res2.isCorrect).toBe(true);

    // Spoke example word
    const res3 = validateChildSpeech(uyir1, 'அம்மா', []);
    expect(res3.isCorrect).toBe(true);

    // Recognizer provided alternative
    const res4 = validateChildSpeech(uyir1, 'unknown_noise', ['amma', 'ah']);
    expect(res4.isCorrect).toBe(true);

    // Totally unrelated word
    const res5 = validateChildSpeech(uyir1, 'குதிரை', []);
    expect(res5.isCorrect).toBe(false);
  });

  it('should verify total letter count is exactly 247', () => {
    expect(ALL_TAMIL_LETTERS.length).toBe(247);
    
    const uyir = ALL_TAMIL_LETTERS.filter((l) => l.category === 'uyir');
    const mei = ALL_TAMIL_LETTERS.filter((l) => l.category === 'mei');
    const uyirMei = ALL_TAMIL_LETTERS.filter((l) => l.category === 'uyir_mei');
    const aayutham = ALL_TAMIL_LETTERS.filter((l) => l.category === 'aayutham');

    expect(uyir.length).toBe(12);
    expect(mei.length).toBe(18);
    expect(uyirMei.length).toBe(216);
    expect(aayutham.length).toBe(1);
  });
});
