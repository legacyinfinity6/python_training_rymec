def is_prime(n):
    if n <= 1:
        return False   # 0 and 1 are not prime numbers
    i = 2
    while i * i <= n:  # check up to sqrt(n)
        if n % i == 0:
            return False
        i += 1
    return True

# Example usage
for num in [1, 2, 3, 4, 17, 20]:
    print(f"{num} is prime? {is_prime(num)}")
