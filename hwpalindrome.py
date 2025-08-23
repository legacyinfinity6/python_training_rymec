def is_palindrome(n):
    original = n
    rev = 0

    # handle negative numbers
    if n < 0:
        return False

    while n > 0:
        digit = n % 10         # last digit
        rev = rev * 10 + digit # build reverse
        n = n // 10            # remove last digit

    return original == rev

# Example usage
num = 12321
if is_palindrome(num):
    print(num, "is a palindrome")
else:
    print(num, "is not a palindrome")
