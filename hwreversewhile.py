def reverse_number(n):
    rev = 0
    while n > 0:
        digit = n % 10         # get last digit
        rev = rev * 10 + digit # add it to reversed number
        n = n // 10            # remove last digit
    return rev

# Example usage
num = 12345
print(f"Reversed number of {num} is {reverse_number(num)}")
