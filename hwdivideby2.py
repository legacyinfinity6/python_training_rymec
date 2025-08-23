def divide_until_one(n):
    count = 0
    while n > 1:
        n = n // 2   # integer division
        count += 1
    return count

# Example usage
num = 64
print(f"{num} can be divided by 2, {divide_until_one(num)} times until it becomes 1.")
