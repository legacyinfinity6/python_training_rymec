def print_primes():
    num = 2  # start from 2 (smallest prime)
    while num <= 50:
        is_prime = True
        i = 2
        while i <= num // 2:  # check divisors
            if num % i == 0:
                is_prime = False
                break
            i += 1
        if is_prime:
            print(num, end=" ")
        num += 1

# Run the function
print_primes()
