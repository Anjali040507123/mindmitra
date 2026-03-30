export function dashboardPathForRole(role) {
  switch (role) {
    case "admin":
      return "/dashboard/admin";
    case "specialist":
      return "/dashboard/specialist";
    case "ngo":
      return "/dashboard/ngo";
    case "user":
    default:
      return "/dashboard/user";
  }
}

