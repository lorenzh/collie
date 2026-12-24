from labels import render

assert render("Test") == "TEST"
assert render("Test", uppercase=True) == "TEST"
assert render("Test", uppercase=False) == "Test"
