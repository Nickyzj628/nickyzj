import { nanoquery } from "@nanostores/query";
import { fetcher } from "@nickyzj2023/utils";
import { BACKEND_URL } from "@/utils/constants";

const api = fetcher(BACKEND_URL);

export const [createFetcherStore, createMutatorStore] = nanoquery({
	fetcher: (...keys) => api.get(keys.join("")),
	dedupeTime: Infinity,
	revalidateOnFocus: true,
	revalidateOnReconnect: true,
});
