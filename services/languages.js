// TASK 3: FETCH REPOSITORY LANGUAGES

function buildHeaders() {
  const headers = {};
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function fetchRepoLanguages(repo) {
  return fetch(
    `https://api.github.com/repos/${repo.owner.login}/${repo.name}/languages`,
    { headers: buildHeaders() },
  )
    .then((response) => {
      if (response.status === 403) {
        throw new Error("Rate limit reached -- try again in 1 hour");
      }
      if (!response.ok) {
        throw new Error(`Failed to fetch languages for ${repo.name}`);
      }
      return response.json();
    })
    .catch((error) => {
      // Task 3/5: swallow the error here so one failed repo never cancels
      // the rest of a Promise.all() batch -- resolve with {} instead.
      console.log(
        `Notice: Could not get languages for ${repo.name}. Using empty fallback. (${error.message})`,
      );
      return {};
    });
}

module.exports = { fetchRepoLanguages };

// INTERNAL TEST: Runs ONLY when executing this file directly
if (require.main === module) {
  console.log("--- Running Internal Test for Task 3 ---");

  const mockRepo = {
    name: "boysenberry-repo-1",
    owner: { login: "octocat" },
  };

  fetchRepoLanguages(mockRepo).then((languages) => {
    console.log("Task 3 Test Result:", languages);
  });
}
