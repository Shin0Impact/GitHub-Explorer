// TASK 4: AGGREGATE RESULTS (parallel language fetch via Promise.all)
const { fetchRepoLanguages } = require("./languages");

// Takes the full repos array, fetches languages for the first `limit` repos
// in parallel, and resolves with [{ name, languages }, ...].
// Because fetchRepoLanguages() already catches its own errors and falls
// back to {}, a single failed repo can never cancel the whole batch.
function fetchLanguagesForRepos(repos, limit = 5) {
  const reposToFetch = repos.slice(0, limit);

  return Promise.all(
    reposToFetch.map((repo) =>
      fetchRepoLanguages(repo).then((languages) => ({
        name: repo.name,
        languages,
      })),
    ),
  );
}

module.exports = { fetchLanguagesForRepos };

// INTERNAL TEST: Runs ONLY when executing this file directly
if (require.main === module) {
  console.log("--- Running Internal Test for Task 4 ---");

  const mockRepos = [
    { name: "Hello-World", owner: { login: "octocat" } },
    { name: "Spoon-Knife", owner: { login: "octocat" } },
    { name: "boysenberry-repo-1", owner: { login: "octocat" } },
  ];

  fetchLanguagesForRepos(mockRepos, 5).then((results) => {
    console.log("Task 4 Test Result:", results);
  });
}
