def is_armstrong(n):
    original = n
    digits = 0
    temp = n

    # count number of digits
    while temp > 0:
        digits += 1
        temp //= 10

    total = 0
    temp = n

    # calculate sum of powers of digits
    while temp > 0:
        digit = temp % 10
        total += digit ** digits
        temp //= 10

    return total == original


# Example usage
num = 153
if is_armstrong(num):
    print(num, "is an Armstrong number")
else:
    print(num, "is not an Armstrong number")
