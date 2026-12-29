// The best fox of generation 115. Number 18596, born in generation 114, 91 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < 0.2) {
    if (foodSide < -0.12) {
      if (otherFar > friendFar) {
        if (otherSide > -0.65) {
          if (friendFar > 29) {
            if (otherSide < 0.8) {
              return rest;
            } else {
              return run;
            }
          } else {
            return left;
          }
        } else {
          return walk;
        }
      } else {
        return left;
      }
    } else {
      if (foodFar > otherFar || otherSide > 0.85) {
        if (friendFar > foodFar) {
          return run;
        } else {
          return left;
        }
      } else {
        return run;
      }
    }
  } else {
    if (friendSide > -0.39 || luck > 0) {
      return right;
    } else {
      if (friendSide > -0.63) {
        if (luck > otherSide) {
          return run;
        } else {
          return right;
        }
      } else {
        return run;
      }
    }
  }
}
