def divide_count(n):
    count = 0
    while n >= 1:
        n = n / 2
        count += 1
    return count

# Example usage
num = 100
print(f"Number of times {num} was divided by 2 until it became less than 1: {divide_count(num)}")
