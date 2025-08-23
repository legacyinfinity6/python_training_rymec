class Banking:
    def __init__(self):
        self.total_money=0

    def credit(self,credit_money,total_money):
        self.total_money=total_money+credit_money

    def debit(self,debit_money,total_money):
        self.total_money=total_money-debit_money

    def balance(self):
        print(f"Balance is:{self.total_money}")

A01=Banking()
A01.credit(1000,0)
A01.debit(100,0)
A01.balance()





