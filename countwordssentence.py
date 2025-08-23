def count_words(sentence):
    # Split by whitespace and filter out empty strings
    words = sentence.split()
    return len(words)

# Example usage
print(count_words("Hello world"))                # 2
print(count_words("This is a simple sentence"))  # 5
print(count_words("   Multiple   spaces here ")) # 3