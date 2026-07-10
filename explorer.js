// GITHUB EXPLORER -- MAIN ASSEMBLY LINE
// Chains Task 1 -> Task 2 -> Task 4 (which uses Task 3 internally),
// with Task 5 error handling at every level and a Task 6 .finally() cleanup.

const { fetchGitHubUser } = require("./services/user");
const { fetchRepos } = require("./services/repos");
const { fetchLanguagesForRepos } = require("./services/aggregate");

const USERNAME = "octocat";

fetchGitHubUser(USERNAME)
  .then((user) => {
    console.log("Task 1 Success! Found profile for:", user.login);
    return fetchRepos(user);
  })
  .then((repos) => {
    console.log(`Task 2 Success! Found ${repos.length} repositories.`);
    return fetchLanguagesForRepos(repos, 5);
  })
  .then((results) => {
    console.log("Task 3 & 4 Success! Languages for first 5 repos:");
    console.log(results);
  })
  .catch((error) => {
    // Task 5: top-level catch -- only reached if Task 1 or Task 2 rejects,
    // since Task 3/4 never reject (each repo's languages call has its own
    // internal .catch() that falls back to {}).
    console.log("An error occurred:", error.message);
  })
  .finally(() => {
    // Task 6: always runs last, success or failure.
    console.log("GitHub Explorer operation complete");
  });
