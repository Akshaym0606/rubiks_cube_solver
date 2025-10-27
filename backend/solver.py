# backend/solver.py
import sys
import kociemba

if __name__ == "__main__":
    try:
        cube_state = sys.argv[1]
        print(kociemba.solve(cube_state))
    except Exception as e:
        print("Error:", e)
