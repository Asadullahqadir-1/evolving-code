// The best fox of generation 130. Number 21070, born in generation 129, 104 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < 0.2) {
    if (foodSide < 0.01) {
      if (otherFar > friendFar) {
        if (otherSide > -1) {
          return left;
        } else {
          if (luck < 0.25) {
            if (foodFar > 24) {
              return rest;
            } else {
              return left;
            }
          } else {
            return left;
          }
        }
      } else {
        if (otherSide < -0.46) {
          if (foodSide > otherSide) {
            return walk;
          } else {
            return run;
          }
        } else {
          return left;
        }
      }
    } else {
      if (foodFar > otherFar || otherSide > 0.85) {
        if (luck > 0.08) {
          return run;
        } else {
          return left;
        }
      } else {
        return run;
      }
    }
  } else {
    return right;
  }
}
