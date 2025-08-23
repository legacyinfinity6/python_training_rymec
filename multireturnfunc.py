def calc(a,b):
    return a+b,a-b,a*b,a/b

add,sub,multi,div=calc(10,20)
print(add,sub,multi,div)


#or:

def calc(a,b):
    val1=a+b
    val2=a-b
    return val1,val2,a*b,a/b

add,sub,multi,div=calc(10,20)
print(add,sub,multi,div)


