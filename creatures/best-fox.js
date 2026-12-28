// The best fox of generation 110. Number 17814, born in generation 109, 87 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < 0.2) {
    if (foodSide < -0.43) {
      return left;
    } else {
      if (foodFar < 23) {
        return run;
      } else {
        if (energy < 97 || otherSide > 0.34) {
          if (foodFar < friendFar) {
            return walk;
          } else {
            return run;
          }
        } else {
          if (foodFar > 1) {
            return run;
          } else {
            return walk;
          }
        }
      }
    }
  } else {
    if (foodSide < -0.08) {
      return left;
    } else {
      return right;
    }
  }
}
