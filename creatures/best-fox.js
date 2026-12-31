// The best fox of generation 125. Number 20088, born in generation 123, 99 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < 0.2) {
    if (foodSide < -0.12) {
      if (otherFar > friendFar) {
        if (otherSide > -1) {
          return left;
        } else {
          return walk;
        }
      } else {
        return left;
      }
    } else {
      if (energy > 29) {
        return run;
      } else {
        if (friendFar < 33) {
          return run;
        } else {
          return walk;
        }
      }
    }
  } else {
    if (friendSide > -0.65 || luck > 0) {
      return right;
    } else {
      if (friendSide > -0.59) {
        if (luck > otherSide) {
          return run;
        } else {
          if (foodSide > luck) {
            if (luck < 0.72) {
              return run;
            } else {
              return run;
            }
          } else {
            return right;
          }
        }
      } else {
        return left;
      }
    }
  }
}
