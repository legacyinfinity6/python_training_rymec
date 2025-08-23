def count_digits(n):
    count = 0
    if n == 0:   # special case
        return 1
    if n < 0:    # handle negative numbers
        n = -n
    while n > 0:
        n = n // 10   # remove last digit
        count += 1
    return count

# Example usage
num = 12345
print(f"Number of digits in {num} is {count_digits(num)}")
