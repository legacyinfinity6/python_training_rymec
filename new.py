import streamlit as st

st.title("HEllo World")
num1=st.number_input("Enter Number 1")
num2=st.number_input("Enter Number 2")

if st.button("Add"):
   st.title(num1+num2)