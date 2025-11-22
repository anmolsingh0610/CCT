"""Simple interactive Caesar cipher tool."""

from __future__ import annotations


def caesar_shift(text: str, shift: int) -> str:
    """Shift alphabetic characters by ``shift`` places, preserving case."""
    result: list[str] = []
    normalized_shift = shift % 26

    for char in text:
        if char.isalpha():
            base = ord("A") if char.isupper() else ord("a")
            offset = (ord(char) - base + normalized_shift) % 26
            result.append(chr(base + offset))
        else:
            result.append(char)

    return "".join(result)


def encrypt_message(message: str, shift: int) -> str:
    return caesar_shift(message, shift)


def decrypt_message(message: str, shift: int) -> str:
    return caesar_shift(message, -shift)


def prompt_operation() -> str:
    """Prompt user for encrypt/decrypt operation."""
    while True:
        choice = input("Choose operation - (E)ncrypt or (D)ecrypt: ").strip().lower()
        if choice in {"e", "encrypt"}:
            return "encrypt"
        if choice in {"d", "decrypt"}:
            return "decrypt"
        print("Invalid choice. Please type E for encrypt or D for decrypt.")


def prompt_shift() -> int:
    """Prompt user for shift value and validate input."""
    while True:
        value = input("Enter shift amount (integer): ").strip()
        try:
            return int(value)
        except ValueError:
            print("Shift must be an integer. Try again.")


def main() -> None:
    print("=== Caesar Cipher Tool ===")
    operation = prompt_operation()
    message = input("Enter your message: ")
    shift = prompt_shift()

    if operation == "encrypt":
        result = encrypt_message(message, shift)
        print(f"Encrypted message: {result}")
    else:
        result = decrypt_message(message, shift)
        print(f"Decrypted message: {result}")


if __name__ == "__main__":
    main()

