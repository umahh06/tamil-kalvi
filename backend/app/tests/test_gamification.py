import pytest
from app.services.gamification_service import GamificationService
from app.services.letter_service import LetterService, levenshtein_similarity, normalize_text

def test_star_calculations():
    # 10 out of 10 -> 100% -> 3 stars
    stars, tokens = GamificationService.calculate_stars_and_tokens(10, 10, hints_used=0)
    assert stars == 3
    assert tokens >= 50  # 20 base + 30 stars + 15 perfect bonus

    # 8 out of 10 -> 80% -> 2 stars
    stars, tokens = GamificationService.calculate_stars_and_tokens(8, 10, hints_used=0)
    assert stars == 2
    assert tokens == 40  # 20 base + 20 stars

    # 6 out of 10 -> 60% -> 1 star
    stars, tokens = GamificationService.calculate_stars_and_tokens(6, 10, hints_used=0)
    assert stars == 1
    assert tokens == 30  # 20 base + 10 stars

    # 3 out of 10 -> 30% -> 0 stars
    stars, tokens = GamificationService.calculate_stars_and_tokens(3, 10, hints_used=0)
    assert stars == 0

def test_phonetic_normalization():
    assert normalize_text("  அம்மா ! ") == "அம்மா"
    assert normalize_text("Aadu...") == "aadu"

def test_similarity_computation():
    # Exact matches
    assert levenshtein_similarity("amma", "amma") == 1.0
    # Close child pronunciation
    assert levenshtein_similarity("amma", "ammu") >= 0.75
    # Completely different
    assert levenshtein_similarity("amma", "elephant") < 0.40

def test_letter_pronunciation_validation():
    # Validating letter 'uyir_1' (அ)
    is_correct, score, matched = LetterService.validate_pronunciation("uyir_1", "அம்மா", ["amma", "a"])
    assert is_correct is True
    assert score >= 0.90

    # Validating with child saying example word 'ஆடு' for letter 'uyir_2' (ஆ)
    is_correct, score, matched = LetterService.validate_pronunciation("uyir_2", "aadu", [])
    assert is_correct is True
