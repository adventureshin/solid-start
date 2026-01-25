import { Title } from "@solidjs/meta";
import { createResource, Suspense, For } from "solid-js";
import { apiConfig, fetchApi } from "~/config/api";
import LoginButton from "~/components/LoginButton";

interface Chef {
  id: number;
  name: string;
  season: number;
  source: "White" | "Black";
  short_info: string | null;
  description: string | null;
  profile_key: string | null;
  created_at: string;
}

interface ChefListResponse {
  items: Chef[];
  offset: number;
  total: number | null;
}

const fetchChefs = async (): Promise<Chef[]> => {
  const data = await fetchApi<ChefListResponse>(apiConfig.endpoints.chefs);
  return data.items;
};

function ChefGrid(props: { chefs: Chef[]; season: number; source: "White" | "Black" }) {
  const filteredChefs = () =>
    props.chefs.filter(
      (chef) => chef.season === props.season && chef.source === props.source
    );

  const label = () => (props.source === "White" ? "백수저" : "흑수저");
  const bgColor = () =>
    props.source === "White" ? "bg-gray-100" : "bg-gray-800 text-white";

  return (
    <div class="mb-8">
      <h3
        class={`text-lg font-bold mb-3 p-2 rounded ${props.source === "White" ? "bg-white text-gray-800 border border-gray-300" : "bg-black text-white"}`}
      >
        {label()} ({filteredChefs().length}명)
      </h3>
      <div class="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-1">
        <For each={filteredChefs()}>
          {(chef) => (
            <div
              class={`p-2 text-center text-sm border rounded ${bgColor()}`}
            >
              {chef.name}
            </div>
          )}
        </For>
      </div>
    </div>
  );
}

function SeasonSection(props: { chefs: Chef[]; season: number }) {
  return (
    <div class="mb-12">
      <h2 class="text-2xl font-bold mb-6 border-b-2 border-gray-400 pb-2">
        시즌 {props.season}
      </h2>
      <ChefGrid chefs={props.chefs} season={props.season} source="White" />
      <ChefGrid chefs={props.chefs} season={props.season} source="Black" />
    </div>
  );
}

function ChefTable() {
  const [chefs] = createResource(fetchChefs);

  return (
    <Suspense fallback={<div class="text-center py-10">로딩 중...</div>}>
      <div>
        <SeasonSection chefs={chefs() ?? []} season={1} />
        <SeasonSection chefs={chefs() ?? []} season={2} />
      </div>
    </Suspense>
  );
}

export default function Home() {
  return (
    <main class="relative min-h-screen bg-white p-8">
      <Title>흑백요리사 출연진</Title>
      <LoginButton />
      <h1 class="text-4xl font-bold text-center mb-10 text-gray-800">
        흑백요리사: 요리 계급 전쟁
      </h1>
      <div class="max-w-7xl mx-auto">
        <ChefTable />
      </div>
    </main>
  );
}
