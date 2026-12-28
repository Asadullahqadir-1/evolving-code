// The best hare of generation 110. Number 17769, born in generation 109, 92 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < -0.24) {
    if (otherSide < 0.25) {
      return right;
    } else {
      if (energy < 42 || otherFar < 27) {
        return run;
      } else {
        if (friendSide > 0.74) {
          if (otherSide < -0.4) {
            return walk;
          } else {
            if (friendSide > -0.54) {
              return left;
            } else {
              return rest;
            }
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
              if (friendFar > foodFar) {
                return run;
              } else {
                return right;
              }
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
