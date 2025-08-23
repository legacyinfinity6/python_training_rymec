t = (1, 2, 3)
#t[0] = 100  ❌  # This will cause an error: TypeError because mutability is not possible in tuple

lst = [1, 2, 3]
lst[0] = 100
print(lst)  # [100, 2, 3]
