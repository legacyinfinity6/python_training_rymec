def count_vowels(text):
    vowels = "aeiouAEIOU"
    count = 0
    for char in text:

        if char in vowels:
            count += 1
    return count


string = "Hello World"
print(f"Number of vowels in '{string}':", count_vowels(string))
