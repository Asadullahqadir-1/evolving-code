// The best hare of generation 120. Number 19381, born in generation 119, 99 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < -0.24) {
    if (otherSide < 0.25) {
      return right;
    } else {
      if (energy < 56 || otherFar < 27) {
        return run;
      } else {
        if (otherSide < -0.4) {
          return walk;
        } else {
          if (friendSide > -0.54) {
            return left;
          } else {
            if (energy < 49 || otherFar < 27) {
              return run;
            } else {
              return walk;
            }
          }
        }
      }
    }
  } else {
    if (foodSide < 0.11) {
      return run;
    } else {
      if (otherSide < 0.25) {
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
