import sys
from labels import preview

options = {"on": {"uppercase": True}, "off": {"uppercase": False}}
print(preview("Test", **(options[sys.argv[1]] if len(sys.argv) > 1 else {})))
