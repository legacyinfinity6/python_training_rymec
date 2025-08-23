import math

def calculate_area():
    # 1) Big square
    big_square = 10 ** 2

    # 1.1) 4 right-angled triangles
    tri_area = 0.5 * 5 * 5
    four_triangles = 4 * tri_area

    # 1.2) isosceles triangle with sides (10,5,5) -> degenerate, area = 0
    s = (10 + 5 + 5) / 2
    iso_triangle = math.sqrt(s * (s-10) * (s-5) * (s-5))

    # 1.3) small square
    small_square = 5 ** 2

    total_inside = four_triangles + iso_triangle + small_square

    print("Big Square Area:", big_square)
    print("4 Triangles Area:", four_triangles)
    print("Isosceles Triangle Area:", iso_triangle)
    print("Small Square Area:", small_square)
    print("Total Inside Shapes Area:", total_inside)

calculate_area()
