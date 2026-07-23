const DEMO_USER = {
  username: "admin",
  password: "password123",
  name: "Admin",
};

const STORAGE_KEY = "ai-assistant-user";

const AuthService = {
  login(username, password, rememberMe = false) {
    if (
      username === DEMO_USER.username &&
      password === DEMO_USER.password
    ) {
      const user = {
        username: DEMO_USER.username,
        name: DEMO_USER.name,
      };

      if (rememberMe) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      }

      return {
        success: true,
        user,
      };
    }

    return {
      success: false,
      message: "Invalid username or password",
    };
  },

  logout() {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
  },

  getCurrentUser() {
    const localUser = localStorage.getItem(STORAGE_KEY);
    const sessionUser = sessionStorage.getItem(STORAGE_KEY);

    return (
      (localUser && JSON.parse(localUser)) ||
      (sessionUser && JSON.parse(sessionUser)) ||
      null
    );
  },

  isAuthenticated() {
    return !!this.getCurrentUser();
  },
};

export default AuthService;