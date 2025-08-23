def areaoftriangle(a,b):
    triangle_area=1/2*a*b
    return triangle_area

def areaofsquare(a):
    square_area=a*a
    return square_area

triangle_area=areaoftriangle(5,5)
square_area=areaofsquare(5)
result=triangle_area+square_area
print(result)