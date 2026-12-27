// The best fox of generation 100. Number 16042, born in generation 98, 79 mothers before it.
// Nobody wrote this code. It evolved.
function think() {
  if (foodSide < 0.2) {
    if (foodSide < 0.05) {
      return left;
    } else {
      return run;
    }
  } else {
    if (foodSide < 1) {
      if (foodSide < 0.73) {
        if (foodSide < -0.51) {
          return left;
        } else {
          if (friendSide < -0.85 || luck > 0.07) {
            return right;
          } else {
            return run;
          }
        }
      } else {
        return walk;
      }
    } else {
      return walk;
    }
  }
}
