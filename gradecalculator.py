def grade_calculator(marks):
    if not marks:  # handle empty list
        return "No marks provided"

    average = sum(marks) / len(marks)
    if average >= 40:
        return "Pass"
    else:
        return "Fail"


# Example usage
print(grade_calculator([50, 60, 70]))  # Pass
print(grade_calculator([20, 30, 35]))  # Fail
print(grade_calculator([]))  # No marks provided
