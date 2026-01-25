import { Show } from "solid-js";
import { apiConfig } from "~/config/api";
import { isLoggedIn, clearTokens } from "~/lib/auth";

export default function LoginButton() {
  const handleLogin = () => {
    window.location.href = apiConfig.endpoints.auth.googleLogin;
  };

  const handleLogout = () => {
    clearTokens();
  };

  return (
    <div class="absolute top-4 right-4">
      <Show
        when={isLoggedIn()}
        fallback={
          <button
            onClick={handleLogin}
            class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            로그인
          </button>
        }
      >
        <button
          onClick={handleLogout}
          class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
        >
          로그아웃
        </button>
      </Show>
    </div>
  );
}