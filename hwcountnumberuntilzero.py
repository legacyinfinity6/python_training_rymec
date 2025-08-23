def sum_until_zero():
    total = 0
    while True:
        n = int(input("Enter a number (0 to stop): "))
        if n == 0:
            break
        total += n
    print("Sum of entered numbers is:", total)

# Run the function
sum_until_zero()
