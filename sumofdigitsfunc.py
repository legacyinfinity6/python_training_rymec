def sum_of_digits(n):
    n = abs(n)  # handle negative numbers
    total = 0
    while n > 0:
        total += n % 10   # add last digit
        n //= 10          # remove last digit
    return total

# Example usage
print("Sum of digits of 123:", sum_of_digits(123))
print("Sum of digits of -987:", sum_of_digits(-987))
