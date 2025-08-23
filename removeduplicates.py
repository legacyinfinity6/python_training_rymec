def remove_duplicates(lst):
    unique = []
    for item in lst:
        if item not in unique:  # only add if not already in list
            unique.append(item)
    return unique

# Example usage
numbers = [1, 2, 3, 2, 4, 1, 5, 3, 6]
print("Original list:", numbers)
print("Without duplicates:", remove_duplicates(numbers))
