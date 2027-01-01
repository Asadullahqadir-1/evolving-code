// The best hare of generation 130. Number 20987, born in generation 129, 109 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < -0.24) {
    if (otherSide < 0.25) {
      return right;
    } else {
      if (energy > 4 || otherFar < 27) {
        return run;
      } else {
        if (friendSide > 0.74) {
          if (otherSide < -0.4) {
            return run;
          } else {
            if (friendSide > -0.46) {
              return left;
            } else {
              return rest;
            }
          }
        } else {
          if (foodSide < 0.11) {
            return walk;
          } else {
            return left;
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
        if (energy < 60 || otherFar < 31) {
          return run;
        } else {
          return right;
        }
      }
    }
  }
}
