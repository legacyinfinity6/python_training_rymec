gender=input("Enter gender:")
age = int(input("Enter age:"))
weight = int(input("Enter weight:"))
height = int(input("Enter height:"))

if (gender=="male" or gender=="female") and (age>=20 and age<=80 and height >= 160 and height<=220 and weight>=40:
       print("You are allowed")
else:
    print("You are not allowed")