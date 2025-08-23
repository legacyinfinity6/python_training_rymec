def is_anagram(str1, str2):
    # Normalize strings: lowercase and remove spaces
    str1 = str1.replace(" ", "").lower()
    str2 = str2.replace(" ", "").lower()

    # Compare sorted characters
    return sorted(str1) == sorted(str2)


# Example usage
print(is_anagram("listen", "silent"))   # True
print(is_anagram("triangle", "integral")) # True
print(is_anagram("hello", "world"))     # False
