def guess_number():
    secret = 27  # secret number
    guess = None

    while guess != secret:
        guess = int(input("Guess the secret number: "))
        if guess < secret:
            print("Too low! Try again.")
        elif guess > secret:
            print("Too high! Try again.")
        else:
            print("🎉 Correct! You guessed the secret number.")

# Run the function
guess_number()
