// The lowest supported major comes from `engines.node`; `.nvmrc` only names the preferred runtime.
const requiredMajor = Number(/\d+/.exec(require("./package.json").engines.node)[0]);

// eslint-disable-next-line dot-notation
if (process.env["SKIP_CHECK"] !== undefined) {
    // eslint-disable-next-line unicorn/no-process-exit
    process.exit(0);
}

if (Number(process.versions.node.split(".")[0]) < requiredMajor) {
    // eslint-disable-next-line no-console
    console.error(`[!] This project requires Node.js ${requiredMajor} or newer, current version is ${process.version}`);

    // eslint-disable-next-line unicorn/no-process-exit
    process.exit(1);
}
