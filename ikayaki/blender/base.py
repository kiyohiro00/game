"""動かない物だけを組む。  python base.py 出力.blend"""
import sys
from kit import *
import stall, env, food
reset(); stall.build(); env.build(); food.build(); bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(sys.argv[1]))
