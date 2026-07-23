const DEMO_USER = {
  username: "admin",
  password: "password123",
  name: "Admin",
};

const STORAGE_KEY = "ai-assistant-user";
const USERS_KEY = "ai-assistant-users";

function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStoredUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findUserByUsername(username) {
  const lower = username.trim().toLowerCase();

  if (lower === DEMO_USER.username.toLowerCase()) {
    return DEMO_USER;
  }

  return getStoredUsers().find((u) => u.username.toLowerCase() === lower) || null;
}

function persistSession(user, rememberMe) {
  const payload = JSON.stringify(user);

  if (rememberMe) {
    localStorage.setItem(STORAGE_KEY, payload);
  } else {
    sessionStorage.setItem(STORAGE_KEY, payload);
  }
}

const AuthService = {
  login(username, password, rememberMe = false) {
    if (!username?.trim() || !password) {
      return {
        success: false,
        message: "Invalid username or password",
      };
    }

    const match = findUserByUsername(username);

    if (!match || match.password !== password) {
      return {
        success: false,
        message: "Invalid username or password",
      };
    }

    const user = {
      username: match.username,
      name: match.name,
    };

    persistSession(user, rememberMe);

    return {
      success: true,
      user,
    };
  },

  signup(username, password, name) {
    const trimmedUsername = username?.trim();
    const trimmedName = name?.trim();

    if (!trimmedUsername || !password || !trimmedName) {
      return {
        success: false,
        message: "All fields are required.",
      };
    }

    if (findUserByUsername(trimmedUsername)) {
      return {
        success: false,
        message: "Username already taken.",
      };
    }

    const newUser = {
      username: trimmedUsername,
      password,
      name: trimmedName,
    };

    saveStoredUsers([...getStoredUsers(), newUser]);

    const user = {
      username: newUser.username,
      name: newUser.name,
    };

    persistSession(user, true);

    return {
      success: true,
      user,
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
