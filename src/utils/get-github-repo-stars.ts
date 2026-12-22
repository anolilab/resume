import { env } from "node:process";

import { Octokit } from "@octokit/rest";

const octokit = new Octokit({
    auth: env.VITE_GITHUB_AUTH_TOKEN,
});

const githubStarsCache = new Map<string, number>();

export default async function getGithubRepoStars(url: string): Promise<number | undefined> {
    const ownerAndRepo = url.replace("https://github.com/", "");
    const cachedStars = githubStarsCache.get(ownerAndRepo);

    if (cachedStars !== undefined) {
        return cachedStars;
    }

    const [owner = "", repo = ""] = ownerAndRepo.split("/", 2);

    try {
        // Compare: https://docs.github.com/en/rest/reference/repos/#get-a-repository
        const { data } = await octokit.rest.repos.get({ owner, repo });

        githubStarsCache.set(ownerAndRepo, data.stargazers_count);

        return data.stargazers_count;
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error(error);

        return NaN;
    }
}
