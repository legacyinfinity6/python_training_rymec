class student:
    def __init__(self,name,reg_no,m1,m2,m3):
        self.name=name
        self.regno=reg_no
        self.m1=m1
        self.m2=m2
        self.m3=m3

    def average(self):
        return (self.m1+self.m2+self.m3)/3

dharani=student("Dharani",1211,60,60,60)
gowtham=student("Gowtham",1212,60,60,60)

print(dharani.average())
print(gowtham.average())

#what is self ,why it is used ?
#what are the objects in this program?