import fs from "node:fs";
import { env } from "node:process";

import { Octokit } from "@octokit/rest";
// eslint-disable-next-line import/no-extraneous-dependencies
import { loadEnv } from "vite";

Object.assign(process.env, loadEnv("", process.cwd()));

const octokit = new Octokit({
    auth: env.VITE_GITHUB_AUTH_TOKEN,
});

// eslint-disable-next-line no-console
console.log("Downloading resume.json");

try {
    // Compare: https://docs.github.com/rest/reference/gists#get-a-gist
    const { data } = await octokit.rest.gists.get({ gist_id: env.VITE_GITHUB_RESUME_GIST_ID ?? "" });
    const files = Object.entries(data.files ?? {});

    for (const [key, file] of files) {
        if (file?.content === undefined) {
            throw new Error(`The gist file "${key}" has no content.`);
        }

        fs.writeFileSync(key, file.content, "utf8");
        // eslint-disable-next-line no-console
        console.log(`Wrote "${key}" to disk.`);
    }

    // eslint-disable-next-line no-console
    console.log("Done");
    // eslint-disable-next-line unicorn/no-process-exit
    process.exit(0);
} catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    // eslint-disable-next-line unicorn/no-process-exit
    process.exit(1);
}
