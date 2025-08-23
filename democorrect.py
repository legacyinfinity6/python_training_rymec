class Banking:
    def __init__(self):
        self.total_money=0

    def credit(self,credit_money):
        self.total_money=self.total_money+credit_money

    def debit(self,debit_money):
        self.total_money=self.total_money-debit_money

    def balance(self):
        print(f"Balance is:{self.total_money}")

A01=Banking()
A01.credit(1000)
A01.debit(100)
A01.balance()






