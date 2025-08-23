numbers = [10,20,30,40,50]
print("Original list:", numbers)

numbers.append(60)
print("Original list:", numbers)

numbers.insert(2,25)
print("After insert(2,25)",numbers)

numbers.extend([70,80])
print("After extend(70,80)",numbers)

numbers.remove(70)
print("After remove(70):",numbers)

popped = numbers.pop()
print("After pop():",numbers,"|popped element:",popped)

print("index of 25:",numbers.index(25))

print("count of 20:",numbers.count(20))

numbers.sort()
print("After sort()",numbers)