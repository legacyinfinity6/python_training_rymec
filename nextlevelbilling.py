class Billing:
    def __init__(self):
        self.total=0
        self.product=[]
        self.quantity=[]
        self.price=[]
        self.count=0
        self.total=0

    def add_product(self,product,quantity,price):
        self.product.append(product)
        self.quantity.append(quantity)
        self.price.append(price)
        self.count=self.count+1

    def add_product(self,product,quantity,price):
            self.product.append(product)
            self.quantity.append(quantity)
            self.price.append(price)
            self.count = self.count+1

    def price_total(self):
        for i in range(self.count):
            self.total=self.total+self.quantity[i]*self.price[i]
            print(f"{self.product[i]}:{self.quantity[i]}/{self.price[i]}={self.quantity[i]*self.price[i]}")
            print(f"Total price: {self.total}")

A01=Billing()
A01.add_product("biscuit",1,50)
A01.add_product("bread",2,30)
A01.price_total()