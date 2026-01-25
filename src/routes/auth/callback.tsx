import { onMount } from "solid-js";
import { useNavigate, useSearchParams } from "@solidjs/router";
import { apiConfig, fetchApi } from "~/config/api";
import { saveTokens, AuthTokens } from "~/lib/auth";

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  onMount(async () => {
    const code = searchParams.code;
    if (!code) {
      navigate("/", { replace: true });
      return;
    }

    try {
      const tokens = await fetchApi<AuthTokens>(
        `${apiConfig.endpoints.auth.googleCallback}?code=${code}`
      );
      saveTokens(tokens);
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Auth callback failed:", error);
      navigate("/", { replace: true });
    }
  });

  return (
    <div class="min-h-screen bg-white flex items-center justify-center">
      <div class="text-center">
        <div class="text-xl">로그인 처리 중...</div>
      </div>
    </div>
  );
}