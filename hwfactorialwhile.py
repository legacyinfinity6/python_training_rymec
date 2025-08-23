def factorial(n):
    fact = 1
    i = 1
    while i <= n:
        fact *= i
        i += 1
    return fact

# Example usage
num = 5
print(f"Factorial of {num} is {factorial(num)}")
