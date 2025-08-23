s = {1, 2, 3}
s.remove(3)     # Removes element
print(s)        # {1, 3}

# discard() doesn't throw error if not found but it does the same function ie removing the mentioned element
s.discard(5)
print(s)        # {1, 3}
