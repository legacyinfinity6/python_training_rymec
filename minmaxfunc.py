def find_min_max(lst):
    if not lst:  # handle empty list
        return None, None

    minimum = maximum = lst[0]  # start with first element

    for num in lst:
        if num < minimum:
            minimum = num
        elif num > maximum:
            maximum = num

    return minimum, maximum

# Example usage
numbers = [3, 7, 2, 9, 5, 1, 8]
min_val, max_val = find_min_max(numbers)
print("Minimum:", min_val)
print("Maximum:", max_val)
