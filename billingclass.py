class Billing:
    def __init__(self):
        self.total=0

    def add_price(self, price):
            self.total = self.total+price

    def price_total(self):
        print(f"total is: {self.total}")

A01=Billing()
A01.add_price(100)
A01.price_total()