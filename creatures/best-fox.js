// The best fox of generation 120. Number 19428, born in generation 119, 94 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < 0.2) {
    return run;
  } else {
    if (foodSide < 0.06) {
      if (foodSide < -0.16) {
        if (foodSide < -0.23) {
          return left;
        } else {
          if (friendSide > -0.23 || luck > 0) {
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
      } else {
        return run;
      }
    } else {
      return right;
    }
  }
}
