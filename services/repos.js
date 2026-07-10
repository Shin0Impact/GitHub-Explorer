// TASK 2: FETCH REPOSITORIES

function buildHeaders() {
  const headers = {};
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function fetchRepos(user) {
  return fetch(`https://api.github.com/users/${user.login}/repos`, {
    headers: buildHeaders(),
  }).then((response) => {
    if (response.status === 403) {
      throw new Error("Rate limit reached -- try again in 1 hour");
    }
    if (!response.ok) {
      throw new Error("Failed to fetch repos");
    }
    return response.json();
  });
}

module.exports = { fetchRepos };

// INTERNAL TEST: Runs ONLY when executing this file directly
if (require.main === module) {
  console.log("--- Running Internal Test for Task 2 ---");

  const mockUser = { login: "octocat" };

  fetchRepos(mockUser)
    .then((repos) => {
      console.log(`Task 2 Test Result: found ${repos.length} repos`);
      console.log("First repo:", repos[0] && repos[0].name);
    })
    .catch((error) => {
      console.log("Task 2 Test Error:", error.message);
    });
}
