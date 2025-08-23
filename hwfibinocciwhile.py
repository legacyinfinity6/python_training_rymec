def fibonacci(n):
    a, b = 0, 1   # first two terms
    count = 0
    while count < n:
        print(a, end=" ")
        a, b = b, a + b  # update terms
        count += 1

# Example usage
num = 10
print(f"Fibonacci series of {num} terms:")
fibonacci(num)
