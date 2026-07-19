export const hasRole = (user, role) => {
    if(!user?.roles) return false
    return Array.isArray(user.roles)
    ? user.roles.includes(role) : user.roles === role
}