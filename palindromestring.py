def palindrome(s):
    # Convert to lowercase and remove spaces for fairness
    s = s.lower().replace(" ", "")
    return s == s[::-1]

# Example usage
print(palindrome("madam"))   # True
print(palindrome("hello"))   # False
print(palindrome("Racecar")) # True
