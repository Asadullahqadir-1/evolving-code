// The best hare of generation 115. Number 18579, born in generation 114, 94 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < -0.24) {
    if (otherSide < 0.25) {
      return right;
    } else {
      if (foodFar < 20 || otherFar < 27) {
        return run;
      } else {
        if (foodFar < 19) {
          if (otherSide < -0.4) {
            return rest;
          } else {
            return rest;
          }
        } else {
          if (foodSide < 0.11) {
            if (luck < 0.33) {
              return walk;
            } else {
              return run;
            }
          } else {
            if (foodSide < 0.11) {
              return left;
            } else {
              return right;
            }
          }
        }
      }
    }
  } else {
    if (foodSide < 0.11) {
      return run;
    } else {
      if (otherSide < 0.07) {
        return right;
      } else {
        if (energy < 60 || otherFar < 25) {
          return run;
        } else {
          return right;
        }
      }
    }
  }
}
